<?php
/**
 * Persistent "Always Logged In" Admin Cookie & Session Helper
 * Keeps Admin signed in permanently (10-year sliding token in MySQL) until explicit Logout.
 */

declare(strict_types=1);

define('RAJVEE_REMEMBER_COOKIE', 'rajvee_admin_remember');
define('RAJVEE_REMEMBER_TTL_SECONDS', 86400 * 3650); // 10 years

function isHttpsRequest(): bool {
    if (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') {
        return true;
    }
    if (!empty($_SERVER['HTTP_X_FORWARDED_PROTO']) && strtolower((string)$_SERVER['HTTP_X_FORWARDED_PROTO']) === 'https') {
        return true;
    }
    return isset($_SERVER['SERVER_PORT']) && (int)$_SERVER['SERVER_PORT'] === 443;
}

function ensureAdminSessionsTable(PDO $pdo): void {
    static $checked = false;
    if ($checked) {
        return;
    }
    $checked = true;
    $pdo->exec(
        'CREATE TABLE IF NOT EXISTS admin_sessions (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            admin_id INT UNSIGNED NOT NULL,
            token_hash CHAR(64) NOT NULL UNIQUE,
            user_agent VARCHAR(255) NOT NULL DEFAULT \'\',
            expires_at DATETIME NOT NULL,
            last_seen_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX idx_admin_sessions_admin (admin_id),
            INDEX idx_admin_sessions_expires (expires_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci'
    );
}

function ensureAdminUsersRoleColumn(PDO $pdo): void {
    static $checked = false;
    if ($checked) {
        return;
    }
    $checked = true;
    $col = $pdo->query("SHOW COLUMNS FROM admin_users LIKE 'role'")->fetch();
    if (!$col) {
        $pdo->exec("ALTER TABLE admin_users ADD COLUMN role ENUM('admin', 'staff') NOT NULL DEFAULT 'admin'");
    }
}

function setRememberCookie(string $rawToken, int $expiresTs): void {
    setcookie(RAJVEE_REMEMBER_COOKIE, $rawToken, [
        'expires' => $expiresTs,
        'path' => '/',
        'secure' => isHttpsRequest(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

function issuePersistentAdminSession(PDO $pdo, array $user): void {
    startSecureSession();
    ensureAdminSessionsTable($pdo);
    ensureAdminUsersRoleColumn($pdo);

    $role = (($user['role'] ?? 'admin') === 'staff') ? 'staff' : 'admin';
    $_SESSION['rajvee_admin_id'] = (int)$user['id'];
    $_SESSION['rajvee_admin_user'] = (string)$user['username'];
    $_SESSION['rajvee_admin_name'] = (string)$user['full_name'];
    $_SESSION['rajvee_admin_role'] = $role;

    $rawToken = bin2hex(random_bytes(32));
    $tokenHash = hash('sha256', $rawToken);
    $expiresTs = time() + RAJVEE_REMEMBER_TTL_SECONDS;
    $expiresAt = gmdate('Y-m-d H:i:s', $expiresTs);
    $ua = mb_substr((string)($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 250);

    $stmt = $pdo->prepare(
        'INSERT INTO admin_sessions (admin_id, token_hash, user_agent, expires_at) VALUES (?, ?, ?, ?)'
    );
    $stmt->execute([(int)$user['id'], $tokenHash, $ua, $expiresAt]);

    // Opportunistically clean up only expired tokens
    @$pdo->exec('DELETE FROM admin_sessions WHERE expires_at < UTC_TIMESTAMP()');

    setRememberCookie($rawToken, $expiresTs);
}

function resolvePersistentAdminSession(PDO $pdo): ?array {
    startSecureSession();

    if (!empty($_SESSION['rajvee_admin_id'])) {
        // Keep remember cookie alive if missing or slide expiration
        if (!empty($_COOKIE[RAJVEE_REMEMBER_COOKIE])) {
            ensureAdminSessionsTable($pdo);
            $tokenHash = hash('sha256', (string)$_COOKIE[RAJVEE_REMEMBER_COOKIE]);
            $newExpiresTs = time() + RAJVEE_REMEMBER_TTL_SECONDS;
            $upd = $pdo->prepare('UPDATE admin_sessions SET expires_at = ? WHERE token_hash = ?');
            $upd->execute([gmdate('Y-m-d H:i:s', $newExpiresTs), $tokenHash]);
        }
        return [
            'id' => (int)$_SESSION['rajvee_admin_id'],
            'username' => (string)($_SESSION['rajvee_admin_user'] ?? 'admin'),
            'fullName' => (string)($_SESSION['rajvee_admin_name'] ?? 'Admin'),
            'role' => (string)($_SESSION['rajvee_admin_role'] ?? 'admin'),
        ];
    }

    $rawToken = trim((string)($_COOKIE[RAJVEE_REMEMBER_COOKIE] ?? ''));
    if ($rawToken === '' || !preg_match('/^[a-f0-9]{64}$/', $rawToken)) {
        return null;
    }

    ensureAdminSessionsTable($pdo);
    ensureAdminUsersRoleColumn($pdo);
    $tokenHash = hash('sha256', $rawToken);
    $stmt = $pdo->prepare(
        'SELECT s.id AS session_id, u.id, u.username, u.full_name, u.role
         FROM admin_sessions s
         INNER JOIN admin_users u ON u.id = s.admin_id
         WHERE s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP()
         LIMIT 1'
    );
    $stmt->execute([$tokenHash]);
    $row = $stmt->fetch();
    if (!$row) {
        return null;
    }

    // Restore PHP session seamlessly
    session_regenerate_id(true);
    $role = (($row['role'] ?? 'admin') === 'staff') ? 'staff' : 'admin';
    $_SESSION['rajvee_admin_id'] = (int)$row['id'];
    $_SESSION['rajvee_admin_user'] = (string)$row['username'];
    $_SESSION['rajvee_admin_name'] = (string)$row['full_name'];
    $_SESSION['rajvee_admin_role'] = $role;

    // Slide expiry forward by 10 years
    $newExpiresTs = time() + RAJVEE_REMEMBER_TTL_SECONDS;
    $upd = $pdo->prepare('UPDATE admin_sessions SET expires_at = ? WHERE id = ?');
    $upd->execute([gmdate('Y-m-d H:i:s', $newExpiresTs), (int)$row['session_id']]);
    setRememberCookie($rawToken, $newExpiresTs);

    return [
        'id' => (int)$row['id'],
        'username' => (string)$row['username'],
        'fullName' => (string)$row['full_name'],
        'role' => $role,
    ];
}

function requirePersistentAdminAuth(PDO $pdo): array {
    $admin = resolvePersistentAdminSession($pdo);
    if (!$admin) {
        sendJson(['ok' => false, 'error' => 'Unauthorized. Please log in.'], 401);
    }
    return $admin;
}

function requireFullAdminAuth(PDO $pdo): array {
    $admin = requirePersistentAdminAuth($pdo);
    if (($admin['role'] ?? 'admin') !== 'admin') {
        sendJson(['ok' => false, 'error' => 'Forbidden. Admin privileges required.'], 403);
    }
    return $admin;
}

function clearPersistentAdminSession(PDO $pdo): void {
    startSecureSession();
    ensureAdminSessionsTable($pdo);

    $rawToken = trim((string)($_COOKIE[RAJVEE_REMEMBER_COOKIE] ?? ''));
    if ($rawToken !== '') {
        $stmt = $pdo->prepare('DELETE FROM admin_sessions WHERE token_hash = ?');
        $stmt->execute([hash('sha256', $rawToken)]);
    }
    setRememberCookie('', time() - 3600);
    unset($_COOKIE[RAJVEE_REMEMBER_COOKIE]);

    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            time() - 42000,
            $params['path'] ?? '/',
            $params['domain'] ?? '',
            (bool)($params['secure'] ?? false),
            (bool)($params['httponly'] ?? true)
        );
    }
    @session_destroy();
}
