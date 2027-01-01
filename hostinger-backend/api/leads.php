<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/remember.php';
require_once __DIR__ . '/push.php';

handleCors();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

function ensureLeadsColumns(PDO $pdo): void {
    static $checked = false;
    if ($checked) {
        return;
    }
    $checked = true;

    $migrations = [
        'deleted_at' => 'ALTER TABLE leads ADD COLUMN deleted_at TIMESTAMP NULL DEFAULT NULL, ADD INDEX idx_leads_deleted (deleted_at)',
        'user_location' => "ALTER TABLE leads ADD COLUMN user_location VARCHAR(180) NOT NULL DEFAULT ''",
        'user_lat' => "ALTER TABLE leads ADD COLUMN user_lat VARCHAR(30) NOT NULL DEFAULT ''",
        'user_lng' => "ALTER TABLE leads ADD COLUMN user_lng VARCHAR(30) NOT NULL DEFAULT ''",
        'chat_session_id' => "ALTER TABLE leads ADD COLUMN chat_session_id VARCHAR(64) NOT NULL DEFAULT ''",
    ];

    foreach ($migrations as $col => $ddl) {
        $exists = $pdo->query("SHOW COLUMNS FROM leads LIKE '{$col}'")->fetch();
        if (!$exists) {
            $pdo->exec($ddl);
        }
    }

    $statusCol = $pdo->query("SHOW COLUMNS FROM leads LIKE 'status'")->fetch();
    if ($statusCol && isset($statusCol['Type']) && !str_contains((string)$statusCol['Type'], 'No Message')) {
        $pdo->exec("ALTER TABLE leads MODIFY COLUMN status ENUM('New', 'Contacted', 'Booked', 'Completed', 'No Message', 'Cancelled') NOT NULL DEFAULT 'New'");
    }

    $sourceCol = $pdo->query("SHOW COLUMNS FROM leads LIKE 'lead_source'")->fetch();
    if ($sourceCol && isset($sourceCol['Type']) && !str_contains((string)$sourceCol['Type'], 'AI Chat')) {
        $pdo->exec("ALTER TABLE leads MODIFY COLUMN lead_source ENUM('Form', 'WhatsApp', 'Call', 'AI Chat') NOT NULL DEFAULT 'Form'");
    }
}

function getRealClientIp(): string {
    $candidates = [];
    if (!empty($_SERVER['HTTP_CF_CONNECTING_IP'])) {
        $candidates[] = trim((string)$_SERVER['HTTP_CF_CONNECTING_IP']);
    }
    if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        foreach (explode(',', (string)$_SERVER['HTTP_X_FORWARDED_FOR']) as $part) {
            $candidates[] = trim($part);
        }
    }
    if (!empty($_SERVER['HTTP_X_REAL_IP'])) {
        $candidates[] = trim((string)$_SERVER['HTTP_X_REAL_IP']);
    }
    if (!empty($_SERVER['REMOTE_ADDR'])) {
        $candidates[] = trim((string)$_SERVER['REMOTE_ADDR']);
    }
    foreach ($candidates as $ip) {
        if (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
            return $ip;
        }
    }
    foreach ($candidates as $ip) {
        if (filter_var($ip, FILTER_VALIDATE_IP)) {
            return $ip;
        }
    }
    return '';
}

function fetchJsonShortTimeout(string $url, int $timeoutSec = 2): ?array {
    try {
        if (function_exists('curl_init')) {
            $ch = curl_init($url);
            curl_setopt_array($ch, [
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_TIMEOUT => $timeoutSec,
                CURLOPT_CONNECTTIMEOUT => 1,
                CURLOPT_USERAGENT => 'RajveeCab/1.0 (https://rajveecab.in)',
            ]);
            $raw = curl_exec($ch);
            $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
            curl_close($ch);
            if ($code >= 200 && $code < 300 && is_string($raw) && $raw !== '') {
                $decoded = json_decode($raw, true);
                return is_array($decoded) ? $decoded : null;
            }
            return null;
        }

        $ctx = stream_context_create([
            'http' => [
                'method' => 'GET',
                'header' => "User-Agent: RajveeCab/1.0 (https://rajveecab.in)\r\n",
                'timeout' => $timeoutSec,
            ],
        ]);
        $raw = @file_get_contents($url, false, $ctx);
        if (is_string($raw) && $raw !== '') {
            $decoded = json_decode($raw, true);
            return is_array($decoded) ? $decoded : null;
        }
    } catch (Throwable $e) {}
    return null;
}

function resolveUserLocationLabel(string $clientLocation, string $lat, string $lng, string $ip): string {
    $cleanLat = is_numeric($lat) ? number_format((float)$lat, 5, '.', '') : '';
    $cleanLng = is_numeric($lng) ? number_format((float)$lng, 5, '.', '') : '';

    if ($cleanLat !== '' && $cleanLng !== '') {
        if ($clientLocation !== '') {
            return mb_substr($clientLocation, 0, 165) . ' (GPS)';
        }
        $rev = fetchJsonShortTimeout(
            "https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat={$cleanLat}&lon={$cleanLng}&zoom=12&accept-language=en",
            2
        );
        if (is_array($rev) && !empty($rev['address']) && is_array($rev['address'])) {
            $addr = $rev['address'];
            $city = $addr['city'] ?? $addr['town'] ?? $addr['village'] ?? $addr['suburb'] ?? $addr['county'] ?? '';
            $state = $addr['state'] ?? '';
            $parts = array_values(array_filter([$city, $state], fn($v) => is_string($v) && trim($v) !== ''));
            if ($parts) {
                return mb_substr(implode(', ', $parts) . ' (GPS)', 0, 180);
            }
        }
        return "GPS Pin ({$cleanLat}, {$cleanLng})";
    }

    if ($clientLocation !== '') {
        return mb_substr($clientLocation, 0, 180);
    }

    if ($ip !== '' && filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
        $geo = fetchJsonShortTimeout(
            'http://ip-api.com/json/' . rawurlencode($ip) . '?fields=status,city,regionName,country',
            2
        );
        if (is_array($geo) && ($geo['status'] ?? '') === 'success') {
            $city = trim((string)($geo['city'] ?? ''));
            $region = trim((string)($geo['regionName'] ?? ''));
            $country = trim((string)($geo['country'] ?? ''));
            $parts = array_values(array_filter([$city, $region ?: $country], fn($v) => $v !== ''));
            if ($parts) {
                return mb_substr(implode(', ', $parts) . ' (IP)', 0, 180);
            }
        }
    }

    return '';
}

try {
    $pdo = getDb();
    ensureLeadsColumns($pdo);

    // PUBLIC: Capture incoming booking form, WhatsApp click, or Call click
    if ($method === 'POST') {
        $in = readJsonInput();
        if (empty($in)) {
            sendJson(['ok' => false, 'error' => 'Invalid payload'], 400);
        }

        $clientIp = getRealClientIp();

        // Per-IP spam flood protection (max 25 lead records per 10 minutes)
        $ipKey = hash('sha256', $clientIp !== '' ? $clientIp : (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
        $floodFile = sys_get_temp_dir() . '/rajvee_lead_' . $ipKey . '.json';
        $now = time();
        $hits = [];
        if (is_file($floodFile)) {
            $rawHits = json_decode((string)@file_get_contents($floodFile), true);
            if (is_array($rawHits)) {
                $hits = array_values(array_filter($rawHits, fn($ts) => is_int($ts) && ($now - $ts) < 600));
            }
        }
        if (count($hits) >= 25) {
            sendJson(['ok' => false, 'error' => 'Rate limit exceeded.'], 429);
        }
        $hits[] = $now;
        @file_put_contents($floodFile, json_encode($hits));

        $allowedSources = ['Form', 'WhatsApp', 'Call', 'AI Chat'];
        $source = in_array($in['leadSource'] ?? '', $allowedSources, true) ? $in['leadSource'] : 'Form';

        $rawLat = trim((string)($in['userLat'] ?? ''));
        $rawLng = trim((string)($in['userLng'] ?? ''));
        $cleanLat = is_numeric($rawLat) ? mb_substr(number_format((float)$rawLat, 5, '.', ''), 0, 30) : '';
        $cleanLng = is_numeric($rawLng) ? mb_substr(number_format((float)$rawLng, 5, '.', ''), 0, 30) : '';
        $clientLoc = trim((string)($in['userLocation'] ?? ''));
        $resolvedLoc = resolveUserLocationLabel($clientLoc, $cleanLat, $cleanLng, $clientIp);
        $chatSessionId = mb_substr(preg_replace('/[^a-zA-Z0-9_-]/', '', (string)($in['chatSessionId'] ?? '')), 0, 64);

        $lead = [
            'lead_source' => $source,
            'trip_type' => mb_substr(trim((string)($in['tripType'] ?? 'One Way')), 0, 100),
            'car_type' => mb_substr(trim((string)($in['carType'] ?? 'Swift Dzire (Sedan)')), 0, 100),
            'pickup' => mb_substr(trim((string)($in['pickup'] ?? 'Rajkot')), 0, 180),
            'drop_location' => mb_substr(trim((string)($in['drop'] ?? 'Ahmedabad')), 0, 180),
            'travel_date' => mb_substr(trim((string)($in['date'] ?? 'Immediate / Today')), 0, 80),
            'contact_no' => mb_substr(trim((string)($in['contactNo'] ?? 'WhatsApp Lead')), 0, 60),
            'page_url' => mb_substr(trim((string)($in['pageUrl'] ?? '')), 0, 400),
            'utm_source' => mb_substr(trim((string)($in['utmSource'] ?? 'direct')), 0, 120),
            'client_timestamp' => mb_substr(trim((string)($in['timestamp'] ?? '')), 0, 80),
            'user_location' => $resolvedLoc,
            'user_lat' => $cleanLat,
            'user_lng' => $cleanLng,
            'chat_session_id' => $chatSessionId,
            'notes' => mb_substr(trim((string)($in['notes'] ?? '')), 0, 500),
            'ip_hash' => $ipKey,
        ];

        // Update existing AI Chat session lead in-place when customer later shares phone/details
        if ($source === 'AI Chat' && $chatSessionId !== '') {
            $findStmt = $pdo->prepare('SELECT id, contact_no, notes FROM leads WHERE chat_session_id = ? AND deleted_at IS NULL LIMIT 1');
            $findStmt->execute([$chatSessionId]);
            $existing = $findStmt->fetch();
            if ($existing) {
                $existingId = (int)$existing['id'];
                $newPhone = $lead['contact_no'];
                $hasValidNewPhone = !in_array($newPhone, ['', 'AI Chat Inquiry', 'WhatsApp Lead'], true);
                $hadNoPhone = in_array((string)($existing['contact_no'] ?? ''), ['', 'AI Chat Inquiry', 'WhatsApp Lead'], true);
                $finalPhone = $hasValidNewPhone ? $newPhone : (string)($existing['contact_no'] ?? 'AI Chat Inquiry');
                $finalNotes = $lead['notes'] !== '' ? $lead['notes'] : (string)($existing['notes'] ?? '');

                $updStmt = $pdo->prepare(
                    'UPDATE leads SET
                        trip_type = ?,
                        car_type = ?,
                        pickup = ?,
                        drop_location = ?,
                        travel_date = ?,
                        contact_no = ?,
                        notes = ?
                     WHERE id = ?'
                );
                $updStmt->execute([
                    $lead['trip_type'],
                    $lead['car_type'],
                    $lead['pickup'],
                    $lead['drop_location'],
                    $lead['travel_date'],
                    $finalPhone,
                    $finalNotes,
                    $existingId,
                ]);
                if ($hadNoPhone && $hasValidNewPhone) {
                    sendLeadWebPushNotification($pdo, $lead, $existingId);
                    notifyNewLead($lead);
                }
                sendJson(['ok' => true, 'id' => $existingId, 'updated' => true, 'userLocation' => $lead['user_location']], 200);
            }
        }

        $stmt = $pdo->prepare(
            'INSERT INTO leads (
                lead_source, trip_type, car_type, pickup, drop_location,
                travel_date, contact_no, notes, page_url, utm_source, client_timestamp,
                user_location, user_lat, user_lng, chat_session_id, ip_hash
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $lead['lead_source'],
            $lead['trip_type'],
            $lead['car_type'],
            $lead['pickup'],
            $lead['drop_location'],
            $lead['travel_date'],
            $lead['contact_no'],
            $lead['notes'],
            $lead['page_url'],
            $lead['utm_source'],
            $lead['client_timestamp'],
            $lead['user_location'],
            $lead['user_lat'],
            $lead['user_lng'],
            $lead['chat_session_id'],
            $lead['ip_hash'],
        ]);

        $leadId = (int)$pdo->lastInsertId();
        sendLeadWebPushNotification($pdo, $lead, $leadId);
        notifyNewLead($lead);
        sendJson(['ok' => true, 'id' => $leadId, 'userLocation' => $lead['user_location']], 201);
    }

    // ADMIN ONLY: List leads & dashboard KPIs
    if ($method === 'GET') {
        requirePersistentAdminAuth($pdo);

        $sinceId = (int)($_GET['since_id'] ?? 0);
        if ($sinceId > 0) {
            $newStmt = $pdo->prepare('SELECT * FROM leads WHERE deleted_at IS NULL AND id > ? ORDER BY id DESC LIMIT 20');
            $newStmt->execute([$sinceId]);
            $newRows = $newStmt->fetchAll();
            $maxId = (int)$pdo->query('SELECT COALESCE(MAX(id), 0) FROM leads WHERE deleted_at IS NULL')->fetchColumn();
            sendJson(['ok' => true, 'newLeads' => $newRows, 'latestId' => $maxId]);
        }

        $status = trim((string)($_GET['status'] ?? ''));
        $source = trim((string)($_GET['source'] ?? ''));
        $search = trim((string)($_GET['search'] ?? ''));
        $showDeleted = (($_GET['deleted'] ?? '') === '1') || $status === 'Deleted';
        $limit = max(10, min(500, (int)($_GET['limit'] ?? 200)));

        $where = [$showDeleted ? 'deleted_at IS NOT NULL' : 'deleted_at IS NULL'];
        $params = [];
        if ($status !== '' && $status !== 'All' && $status !== 'Deleted') {
            $where[] = 'status = ?';
            $params[] = $status;
        }
        if ($source !== '' && $source !== 'All') {
            $where[] = 'lead_source = ?';
            $params[] = $source;
        }
        if ($search !== '') {
            $where[] = '(pickup LIKE ? OR drop_location LIKE ? OR travel_date LIKE ? OR contact_no LIKE ? OR driver_name LIKE ? OR page_url LIKE ? OR user_location LIKE ?)';
            $like = '%' . $search . '%';
            array_push($params, $like, $like, $like, $like, $like, $like, $like);
        }

        $sql = 'SELECT * FROM leads WHERE ' . implode(' AND ', $where) . ' ORDER BY id DESC LIMIT ' . $limit;

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $rows = $stmt->fetchAll();

        $stats = $pdo->query(
            "SELECT
                SUM(deleted_at IS NULL) AS total,
                SUM(deleted_at IS NULL AND DATE(created_at) = CURDATE()) AS today_count,
                SUM(deleted_at IS NULL AND status = 'New') AS new_count,
                SUM(deleted_at IS NULL AND status = 'Booked') AS booked_count,
                SUM(deleted_at IS NULL AND status = 'Completed') AS completed_count,
                SUM(deleted_at IS NULL AND lead_source = 'Form') AS form_count,
                SUM(deleted_at IS NULL AND lead_source = 'WhatsApp') AS whatsapp_count,
                SUM(deleted_at IS NULL AND lead_source = 'Call') AS call_count,
                SUM(deleted_at IS NULL AND lead_source = 'AI Chat') AS ai_chat_count,
                SUM(deleted_at IS NOT NULL) AS deleted_count,
                COALESCE(MAX(CASE WHEN deleted_at IS NULL THEN id ELSE 0 END), 0) AS latest_id
             FROM leads"
        )->fetch();

        sendJson(['ok' => true, 'leads' => $rows, 'stats' => $stats]);
    }

    // ADMIN ONLY: Update lead route, travel date, status, driver, fare quote, notes, or restore soft-deleted lead
    if ($method === 'PATCH') {
        requirePersistentAdminAuth($pdo);
        $in = readJsonInput();
        $id = (int)($in['id'] ?? 0);
        if ($id <= 0) {
            sendJson(['ok' => false, 'error' => 'Invalid lead ID'], 400);
        }

        if (!empty($in['restore'])) {
            $stmt = $pdo->prepare('UPDATE leads SET deleted_at = NULL WHERE id = ?');
            $stmt->execute([$id]);
            sendJson(['ok' => true, 'restored' => true]);
        }

        $allowedStatuses = ['New', 'Contacted', 'Booked', 'Completed', 'No Message', 'Cancelled'];
        $fields = [];
        $values = [];

        if (array_key_exists('status', $in)) {
            $status = in_array($in['status'], $allowedStatuses, true) ? $in['status'] : 'New';
            $fields[] = 'status = ?';
            $values[] = $status;
        }
        if (array_key_exists('quotedFare', $in)) {
            $fields[] = 'quoted_fare = ?';
            $values[] = mb_substr(trim((string)$in['quotedFare']), 0, 40);
        }
        if (array_key_exists('driverName', $in)) {
            $fields[] = 'driver_name = ?';
            $values[] = mb_substr(trim((string)$in['driverName']), 0, 100);
        }
        if (array_key_exists('driverPhone', $in)) {
            $fields[] = 'driver_phone = ?';
            $values[] = mb_substr(trim((string)$in['driverPhone']), 0, 25);
        }
        if (array_key_exists('notes', $in)) {
            $fields[] = 'notes = ?';
            $values[] = trim((string)$in['notes']);
        }
        if (array_key_exists('pickup', $in)) {
            $fields[] = 'pickup = ?';
            $values[] = mb_substr(trim((string)$in['pickup']), 0, 180);
        }
        if (array_key_exists('drop', $in)) {
            $fields[] = 'drop_location = ?';
            $values[] = mb_substr(trim((string)$in['drop']), 0, 180);
        }
        if (array_key_exists('contactNo', $in)) {
            $fields[] = 'contact_no = ?';
            $values[] = mb_substr(trim((string)$in['contactNo']), 0, 60);
        }
        if (array_key_exists('carType', $in)) {
            $fields[] = 'car_type = ?';
            $values[] = mb_substr(trim((string)$in['carType']), 0, 100);
        }
        if (array_key_exists('travelDate', $in)) {
            $fields[] = 'travel_date = ?';
            $values[] = mb_substr(trim((string)$in['travelDate']), 0, 80);
        }

        if (empty($fields)) {
            sendJson(['ok' => false, 'error' => 'No fields to update'], 400);
        }

        $values[] = $id;
        $stmt = $pdo->prepare('UPDATE leads SET ' . implode(', ', $fields) . ' WHERE id = ?');
        $stmt->execute($values);
        sendJson(['ok' => true]);
    }

    // ADMIN ONLY: Soft-delete lead (keeps row preserved in MySQL with deleted_at timestamp)
    if ($method === 'DELETE') {
        requirePersistentAdminAuth($pdo);
        $id = (int)($_GET['id'] ?? (readJsonInput()['id'] ?? 0));
        if ($id <= 0) {
            sendJson(['ok' => false, 'error' => 'Invalid lead ID'], 400);
        }
        $stmt = $pdo->prepare('UPDATE leads SET deleted_at = COALESCE(deleted_at, NOW()) WHERE id = ?');
        $stmt->execute([$id]);
        sendJson(['ok' => true, 'softDeleted' => true]);
    }

    sendJson(['ok' => false, 'error' => 'Method not allowed'], 405);
} catch (Throwable $e) {
    sendJson(['ok' => false, 'error' => 'Unable to process leads request.'], 500);
}
