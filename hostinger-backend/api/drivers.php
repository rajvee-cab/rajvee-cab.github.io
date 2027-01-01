<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/remember.php';

handleCors();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

try {
    $pdo = getDb();
    requirePersistentAdminAuth($pdo);

    if ($method === 'GET') {
        $rows = $pdo->query('SELECT * FROM drivers ORDER BY is_active DESC, id DESC')->fetchAll();
        sendJson(['ok' => true, 'drivers' => $rows]);
    }

    if ($method === 'POST') {
        $in = readJsonInput();
        $name = trim((string)($in['name'] ?? ''));
        $phone = trim((string)($in['phone'] ?? ''));
        $vehicleType = trim((string)($in['vehicleType'] ?? 'Swift Dzire (Sedan)'));
        $vehicleNo = trim((string)($in['vehicleNo'] ?? ''));

        if ($name === '' || $phone === '') {
            sendJson(['ok' => false, 'error' => 'Driver name and phone are required.'], 400);
        }

        $stmt = $pdo->prepare('INSERT INTO drivers (name, phone, vehicle_type, vehicle_no) VALUES (?, ?, ?, ?)');
        $stmt->execute([$name, $phone, $vehicleType, $vehicleNo]);
        sendJson(['ok' => true, 'id' => (int)$pdo->lastInsertId()], 201);
    }

    if ($method === 'DELETE') {
        $id = (int)($_GET['id'] ?? (readJsonInput()['id'] ?? 0));
        if ($id <= 0) {
            sendJson(['ok' => false, 'error' => 'Invalid driver ID'], 400);
        }
        $stmt = $pdo->prepare('DELETE FROM drivers WHERE id = ?');
        $stmt->execute([$id]);
        sendJson(['ok' => true]);
    }

    sendJson(['ok' => false, 'error' => 'Method not allowed'], 405);
} catch (Throwable $e) {
    sendJson(['ok' => false, 'error' => 'Unable to process drivers request.'], 500);
}
