<?php
/**
 * Rajvee Cab — Hostinger PHP 8+ Backend Configuration
 * Upload this folder inside Hostinger public_html/api/
 */

declare(strict_types=1);

// 1. Hostinger MySQL Database Credentials (Update from Hostinger hPanel -> Databases)
define('DB_HOST', 'localhost');
define('DB_NAME', 'rajveecab_db');
define('DB_USER', 'u000000000_rajvee');
define('DB_PASS', 'CHANGE_THIS_DB_PASSWORD');

// 2. Default Admin Bootstrap Credentials (used only if admin_users table is empty; change after first login!)
define('DEFAULT_ADMIN_USER', 'admin');
define('DEFAULT_ADMIN_PASS', 'rajvee@2026');

// 3. Optional Instant Lead Notifications (leave blank to disable)
define('TELEGRAM_BOT_TOKEN', '');
define('TELEGRAM_CHAT_ID', '');
define('ALERT_EMAIL', '');

function startSecureSession(): void {
    if (session_status() === PHP_SESSION_NONE) {
        $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
            || (isset($_SERVER['SERVER_PORT']) && (int)$_SERVER['SERVER_PORT'] === 443);

        session_set_cookie_params([
            'lifetime' => 86400 * 7,
            'path' => '/',
            'secure' => $isHttps,
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
        session_start();
    }
}

function sendJson(array $payload, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function handleCors(): void {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $allowed = ['https://rajveecab.in', 'https://www.rajveecab.in', 'https://rajvee-cab.github.io'];
    if (in_array($origin, $allowed, true) || str_starts_with($origin, 'http://localhost')) {
        header("Access-Control-Allow-Origin: $origin");
        header('Access-Control-Allow-Credentials: true');
    }
    header('Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');

    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

function getDb(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }
    $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
    $pdo = new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    return $pdo;
}

function readJsonInput(): array {
    $raw = file_get_contents('php://input');
    if (!$raw) return [];
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function requireAdminAuth(): array {
    startSecureSession();
    if (empty($_SESSION['rajvee_admin_id'])) {
        sendJson(['ok' => false, 'error' => 'Unauthorized. Please log in.'], 401);
    }
    return [
        'id' => (int)$_SESSION['rajvee_admin_id'],
        'username' => (string)($_SESSION['rajvee_admin_user'] ?? 'admin'),
        'fullName' => (string)($_SESSION['rajvee_admin_name'] ?? 'Admin'),
    ];
}

function notifyNewLead(array $lead): void {
    $msg = "🚕 New Rajvee Cab Lead ({$lead['lead_source']})\n"
        . "Route: {$lead['pickup']} -> {$lead['drop_location']}\n"
        . "Car: {$lead['car_type']} ({$lead['trip_type']})\n"
        . "Date: {$lead['travel_date']}\n"
        . "Contact: {$lead['contact_no']}\n"
        . "Page: {$lead['page_url']}";

    if (TELEGRAM_BOT_TOKEN !== '' && TELEGRAM_CHAT_ID !== '') {
        $url = 'https://api.telegram.org/bot' . TELEGRAM_BOT_TOKEN . '/sendMessage';
        $ctx = stream_context_create([
            'http' => [
                'method' => 'POST',
                'header' => "Content-Type: application/x-www-form-urlencoded\r\n",
                'content' => http_build_query(['chat_id' => TELEGRAM_CHAT_ID, 'text' => $msg]),
                'timeout' => 3,
            ],
        ]);
        @file_get_contents($url, false, $ctx);
    }

    if (ALERT_EMAIL !== '') {
        @mail(ALERT_EMAIL, "New Cab Lead: {$lead['pickup']} to {$lead['drop_location']}", $msg);
    }
}
