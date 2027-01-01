<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/remember.php';

handleCors();
startSecureSession();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

try {
    $pdo = getDb();
    ensureAdminUsersRoleColumn($pdo);

    // Ensure at least one default admin exists on fresh DB setup
    $count = (int)$pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
    if ($count === 0) {
        $hash = password_hash(DEFAULT_ADMIN_PASS, PASSWORD_BCRYPT);
        $stmt = $pdo->prepare("INSERT INTO admin_users (username, password_hash, full_name, role) VALUES (?, ?, ?, 'admin')");
        $stmt->execute([DEFAULT_ADMIN_USER, $hash, 'Rajvee Cab Owner']);
    }

    // Ensure staff dispatcher account rajvee@gmail.com exists (Bookings & Drivers only)
    $staffHash = '$2y$10$NjItee4hbWdvzPYjjsDc8.wHRqCPXj/If4v3SrLnMP3tblifKccdS';
    $staffCheck = $pdo->prepare('SELECT id, password_hash FROM admin_users WHERE username = ? LIMIT 1');
    $staffCheck->execute(['rajvee@gmail.com']);
    $staffRow = $staffCheck->fetch();
    if (!$staffRow) {
        $staffStmt = $pdo->prepare("INSERT INTO admin_users (username, password_hash, full_name, role) VALUES (?, ?, ?, 'staff')");
        $staffStmt->execute(['rajvee@gmail.com', $staffHash, 'Rajvee Staff']);
    } elseif ($staffRow['password_hash'] === '$2y$10$PTrIrIvfDOKNn.uDuDXShumMm1HCAzuMK1R2piEgZtNUgFSpezFq6') {
        $updStaff = $pdo->prepare("UPDATE admin_users SET password_hash = ?, role = 'staff' WHERE id = ?");
        $updStaff->execute([$staffHash, (int)$staffRow['id']]);
    }

    if ($method === 'GET') {
        $admin = resolvePersistentAdminSession($pdo);
        if ($admin) {
            sendJson([
                'ok' => true,
                'authenticated' => true,
                'user' => [
                    'username' => $admin['username'],
                    'fullName' => $admin['fullName'],
                    'role' => $admin['role'] ?? 'admin',
                ],
            ]);
        }
        sendJson(['ok' => true, 'authenticated' => false]);
    }

    if ($method === 'POST') {
        $input = readJsonInput();
        $action = $input['action'] ?? 'login';

        if ($action === 'logout') {
            clearPersistentAdminSession($pdo);
            sendJson(['ok' => true, 'authenticated' => false]);
        }

        if ($action === 'change_password') {
            $admin = requireFullAdminAuth($pdo);
            $current = (string)($input['currentPassword'] ?? '');
            $next = (string)($input['newPassword'] ?? '');
            if (strlen($next) < 6) {
                sendJson(['ok' => false, 'error' => 'New password must be at least 6 characters.'], 400);
            }
            $stmt = $pdo->prepare('SELECT password_hash FROM admin_users WHERE id = ?');
            $stmt->execute([$admin['id']]);
            $row = $stmt->fetch();
            if (!$row || !password_verify($current, $row['password_hash'])) {
                sendJson(['ok' => false, 'error' => 'Current password is incorrect.'], 403);
            }
            $upd = $pdo->prepare('UPDATE admin_users SET password_hash = ? WHERE id = ?');
            $upd->execute([password_hash($next, PASSWORD_BCRYPT), $admin['id']]);
            sendJson(['ok' => true, 'message' => 'Password updated successfully.']);
        }

        // Login flow with lightweight IP brute-force rate limiting (max 8 failures / 15 min)
        $ipKey = hash('sha256', (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
        $rateFile = sys_get_temp_dir() . '/rajvee_auth_' . $ipKey . '.json';
        $now = time();
        $attempts = [];
        if (is_file($rateFile)) {
            $rawAttempts = json_decode((string)@file_get_contents($rateFile), true);
            if (is_array($rawAttempts)) {
                $attempts = array_values(array_filter($rawAttempts, fn($ts) => is_int($ts) && ($now - $ts) < 900));
            }
        }
        if (count($attempts) >= 8) {
            sendJson(['ok' => false, 'error' => 'Too many failed login attempts. Please try again after 15 minutes.'], 429);
        }

        $username = trim((string)($input['username'] ?? ''));
        $password = (string)($input['password'] ?? '');
        $stmt = $pdo->prepare('SELECT id, username, password_hash, full_name, role FROM admin_users WHERE username = ? LIMIT 1');
        $stmt->execute([$username]);
        $user = $stmt->fetch();

        if (!$user || !password_verify($password, $user['password_hash'])) {
            $attempts[] = $now;
            @file_put_contents($rateFile, json_encode($attempts));
            sendJson(['ok' => false, 'error' => 'Invalid username or password.'], 401);
        }

        if (is_file($rateFile)) {
            @unlink($rateFile);
        }

        session_regenerate_id(true);
        issuePersistentAdminSession($pdo, $user);

        sendJson([
            'ok' => true,
            'authenticated' => true,
            'user' => [
                'username' => $user['username'],
                'fullName' => $user['full_name'],
                'role' => (($user['role'] ?? 'admin') === 'staff') ? 'staff' : 'admin',
            ],
        ]);
    }

    sendJson(['ok' => false, 'error' => 'Method not allowed'], 405);
} catch (Throwable $e) {
    sendJson(['ok' => false, 'error' => 'Server error occurred.'], 500);
}
