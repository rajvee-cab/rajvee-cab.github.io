<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';

handleCors();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

function ensureSoftDeleteColumn(PDO $pdo): void {
    static $checked = false;
    if ($checked) {
        return;
    }
    $checked = true;
    $col = $pdo->query("SHOW COLUMNS FROM leads LIKE 'deleted_at'")->fetch();
    if (!$col) {
        $pdo->exec('ALTER TABLE leads ADD COLUMN deleted_at TIMESTAMP NULL DEFAULT NULL, ADD INDEX idx_leads_deleted (deleted_at)');
    }
}

try {
    $pdo = getDb();
    ensureSoftDeleteColumn($pdo);

    // PUBLIC: Capture incoming booking form, WhatsApp click, or Call click
    if ($method === 'POST') {
        $in = readJsonInput();
        if (empty($in)) {
            sendJson(['ok' => false, 'error' => 'Invalid payload'], 400);
        }

        // Per-IP spam flood protection (max 25 lead records per 10 minutes)
        $ipKey = hash('sha256', (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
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

        $allowedSources = ['Form', 'WhatsApp', 'Call'];
        $source = in_array($in['leadSource'] ?? '', $allowedSources, true) ? $in['leadSource'] : 'Form';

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
            'ip_hash' => hash('sha256', (string)($_SERVER['REMOTE_ADDR'] ?? '')),
        ];

        $stmt = $pdo->prepare(
            'INSERT INTO leads (
                lead_source, trip_type, car_type, pickup, drop_location,
                travel_date, contact_no, page_url, utm_source, client_timestamp, ip_hash
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $lead['lead_source'],
            $lead['trip_type'],
            $lead['car_type'],
            $lead['pickup'],
            $lead['drop_location'],
            $lead['travel_date'],
            $lead['contact_no'],
            $lead['page_url'],
            $lead['utm_source'],
            $lead['client_timestamp'],
            $lead['ip_hash'],
        ]);

        notifyNewLead($lead);
        sendJson(['ok' => true, 'id' => (int)$pdo->lastInsertId()], 201);
    }

    // ADMIN ONLY: List leads & dashboard KPIs
    if ($method === 'GET') {
        requireAdminAuth();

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
            $where[] = '(pickup LIKE ? OR drop_location LIKE ? OR travel_date LIKE ? OR contact_no LIKE ? OR driver_name LIKE ? OR page_url LIKE ?)';
            $like = '%' . $search . '%';
            array_push($params, $like, $like, $like, $like, $like, $like);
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
                SUM(deleted_at IS NOT NULL) AS deleted_count
             FROM leads"
        )->fetch();

        sendJson(['ok' => true, 'leads' => $rows, 'stats' => $stats]);
    }

    // ADMIN ONLY: Update lead route, travel date, status, driver, fare quote, notes, or restore soft-deleted lead
    if ($method === 'PATCH') {
        requireAdminAuth();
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

        $allowedStatuses = ['New', 'Contacted', 'Booked', 'Completed', 'Cancelled'];
        $status = in_array($in['status'] ?? '', $allowedStatuses, true) ? $in['status'] : 'New';
        $quotedFare = mb_substr(trim((string)($in['quotedFare'] ?? '')), 0, 40);
        $driverName = mb_substr(trim((string)($in['driverName'] ?? '')), 0, 100);
        $driverPhone = mb_substr(trim((string)($in['driverPhone'] ?? '')), 0, 25);
        $notes = trim((string)($in['notes'] ?? ''));

        $fields = ['status = ?', 'quoted_fare = ?', 'driver_name = ?', 'driver_phone = ?', 'notes = ?'];
        $values = [$status, $quotedFare, $driverName, $driverPhone, $notes];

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

        $values[] = $id;
        $stmt = $pdo->prepare('UPDATE leads SET ' . implode(', ', $fields) . ' WHERE id = ?');
        $stmt->execute($values);
        sendJson(['ok' => true]);
    }

    // ADMIN ONLY: Soft-delete lead (keeps row preserved in MySQL with deleted_at timestamp)
    if ($method === 'DELETE') {
        requireAdminAuth();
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
