<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/remember.php';

handleCors();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

try {
    $pdo = getDb();

    if ($method === 'GET') {
        $row = $pdo->query('SELECT domain, call_phone, whatsapp_number, email, dispatch_status, updated_at FROM site_settings WHERE id = 1 LIMIT 1')->fetch();
        if (!$row) {
            $row = [
                'domain' => 'https://rajveecab.in',
                'call_phone' => '+918238383222',
                'whatsapp_number' => '918238383222',
                'email' => 'rajveecab@gmail.com',
                'dispatch_status' => '24x7 Active',
                'updated_at' => gmdate('c'),
            ];
        }
        sendJson([
            'ok' => true,
            'settings' => [
                'domain' => $row['domain'],
                'callPhone' => $row['call_phone'],
                'whatsappNumber' => $row['whatsapp_number'],
                'email' => $row['email'],
                'dispatchStatus' => $row['dispatch_status'],
                'updatedAt' => $row['updated_at'],
            ],
        ]);
    }

    if ($method === 'POST') {
        requirePersistentAdminAuth($pdo);
        $in = readJsonInput();

        $domain = rtrim(trim((string)($in['domain'] ?? 'https://rajveecab.in')), '/');
        $rawCall = preg_replace('/\D/', '', (string)($in['callPhone'] ?? ''));
        $rawWa = preg_replace('/\D/', '', (string)($in['whatsappNumber'] ?? $rawCall));

        if (strlen($rawCall) < 10) {
            sendJson(['ok' => false, 'error' => 'Please enter a valid 10-digit call number.'], 400);
        }
        $callDigits = strlen($rawCall) === 10 ? ('91' . $rawCall) : $rawCall;
        $waDigits = strlen($rawWa) === 10 ? ('91' . $rawWa) : ($rawWa !== '' ? $rawWa : $callDigits);
        $callPhone = '+' . $callDigits;
        $email = trim((string)($in['email'] ?? 'rajveecab@gmail.com'));
        $dispatchStatus = trim((string)($in['dispatchStatus'] ?? '24x7 Active'));

        $stmt = $pdo->prepare(
            'INSERT INTO site_settings (id, domain, call_phone, whatsapp_number, email, dispatch_status)
             VALUES (1, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
               domain = VALUES(domain),
               call_phone = VALUES(call_phone),
               whatsapp_number = VALUES(whatsapp_number),
               email = VALUES(email),
               dispatch_status = VALUES(dispatch_status)'
        );
        $stmt->execute([$domain, $callPhone, $waDigits, $email, $dispatchStatus]);

        sendJson([
            'ok' => true,
            'settings' => [
                'domain' => $domain,
                'callPhone' => $callPhone,
                'whatsappNumber' => $waDigits,
                'email' => $email,
                'dispatchStatus' => $dispatchStatus,
            ],
        ]);
    }

    sendJson(['ok' => false, 'error' => 'Method not allowed'], 405);
} catch (Throwable $e) {
    sendJson(['ok' => false, 'error' => 'Unable to process settings.'], 500);
}
