<?php
/**
 * Pure PHP 8+ Web Push (VAPID + RFC 8291 aes128gcm) & Subscription Endpoint
 * Enables instant background push alerts for Rajvee Cab Admin PWA without external Composer packages.
 */

declare(strict_types=1);
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/remember.php';

function b64uEncode(string $bin): string {
    return rtrim(strtr(base64_encode($bin), '+/', '-_'), '=');
}

function b64uDecode(string $str): string {
    $pad = strlen($str) % 4;
    if ($pad) {
        $str .= str_repeat('=', 4 - $pad);
    }
    return (string)base64_decode(strtr($str, '-_', '+/'));
}

function ensurePushTables(PDO $pdo): void {
    static $checked = false;
    if ($checked) {
        return;
    }
    $checked = true;
    $pdo->exec(
        'CREATE TABLE IF NOT EXISTS admin_push_config (
            id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
            public_key VARCHAR(255) NOT NULL,
            public_pem TEXT NOT NULL,
            private_pem TEXT NOT NULL,
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci'
    );
    $pdo->exec(
        'CREATE TABLE IF NOT EXISTS admin_push_subscriptions (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            endpoint_hash CHAR(64) NOT NULL UNIQUE,
            endpoint TEXT NOT NULL,
            p256dh VARCHAR(255) NOT NULL,
            auth VARCHAR(255) NOT NULL,
            device_label VARCHAR(150) NOT NULL DEFAULT \'\',
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci'
    );
}

function ecRawPublicKeyFromKey($keyResource): string {
    $details = openssl_pkey_get_details($keyResource);
    if (!is_array($details) || empty($details['ec']['x']) || empty($details['ec']['y'])) {
        throw new RuntimeException('Missing EC public key details');
    }
    $x = str_pad($details['ec']['x'], 32, "\x00", STR_PAD_LEFT);
    $y = str_pad($details['ec']['y'], 32, "\x00", STR_PAD_LEFT);
    return "\x04" . $x . $y;
}

function getOrCreateVapidConfig(PDO $pdo): array {
    ensurePushTables($pdo);
    $row = $pdo->query('SELECT public_key, public_pem, private_pem FROM admin_push_config WHERE id = 1 LIMIT 1')->fetch();
    if ($row && !empty($row['public_key']) && !empty($row['private_pem'])) {
        return $row;
    }

    $key = openssl_pkey_new([
        'curve_name' => 'prime256v1',
        'private_key_type' => OPENSSL_KEYTYPE_EC,
    ]);
    if (!$key) {
        throw new RuntimeException('OpenSSL EC key generation failed');
    }
    $privatePem = '';
    openssl_pkey_export($key, $privatePem);
    $details = openssl_pkey_get_details($key);
    $publicPem = (string)($details['key'] ?? '');
    $publicKey = b64uEncode(ecRawPublicKeyFromKey($key));

    $stmt = $pdo->prepare(
        'INSERT INTO admin_push_config (id, public_key, public_pem, private_pem)
         VALUES (1, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           public_key = VALUES(public_key),
           public_pem = VALUES(public_pem),
           private_pem = VALUES(private_pem)'
    );
    $stmt->execute([$publicKey, $publicPem, $privatePem]);

    return [
        'public_key' => $publicKey,
        'public_pem' => $publicPem,
        'private_pem' => $privatePem,
    ];
}

function derSignatureToRaw64(string $der): string {
    $pos = 0;
    if (ord($der[$pos] ?? '') !== 0x30) {
        throw new RuntimeException('Invalid DER sequence');
    }
    $pos += 2;
    if (($pos - 1) < strlen($der) && ord($der[1]) >= 0x80) {
        $lenBytes = ord($der[1]) & 0x7f;
        $pos = 2 + $lenBytes;
    }

    $readInt = function () use ($der, &$pos): string {
        if (ord($der[$pos++] ?? '') !== 0x02) {
            throw new RuntimeException('Invalid DER integer');
        }
        $len = ord($der[$pos++]);
        $val = substr($der, $pos, $len);
        $pos += $len;
        $val = ltrim($val, "\x00");
        return str_pad(substr($val, -32), 32, "\x00", STR_PAD_LEFT);
    };

    return $readInt() . $readInt();
}

function buildVapidJwt(string $audience, string $subject, string $privatePem): string {
    $header = b64uEncode((string)json_encode(['typ' => 'JWT', 'alg' => 'ES256']));
    $claims = b64uEncode((string)json_encode([
        'aud' => $audience,
        'exp' => time() + 43200,
        'sub' => $subject,
    ], JSON_UNESCAPED_SLASHES));

    $signingInput = $header . '.' . $claims;
    $privKey = openssl_pkey_get_private($privatePem);
    if (!$privKey) {
        throw new RuntimeException('Invalid VAPID private key');
    }
    $derSig = '';
    if (!openssl_sign($signingInput, $derSig, $privKey, OPENSSL_ALGO_SHA256)) {
        throw new RuntimeException('VAPID JWT sign failed');
    }
    $rawSig = derSignatureToRaw64($derSig);
    return $signingInput . '.' . b64uEncode($rawSig);
}

function hkdfExtractAndExpand(string $salt, string $ikm, string $info, int $length): string {
    $prk = hash_hmac('sha256', $ikm, $salt, true);
    $t = '';
    $okm = '';
    $counter = 1;
    while (strlen($okm) < $length) {
        $t = hash_hmac('sha256', $t . $info . chr($counter), $prk, true);
        $okm .= $t;
        $counter++;
    }
    return substr($okm, 0, $length);
}

function encryptWebPushPayload(string $payloadJson, string $uaPublicB64u, string $authB64u): string {
    $uaPublic = b64uDecode($uaPublicB64u);
    $authSecret = b64uDecode($authB64u);
    if (strlen($uaPublic) !== 65 || strlen($authSecret) !== 16) {
        throw new RuntimeException('Invalid subscriber key lengths');
    }

    // Standard P-256 SubjectPublicKeyInfo ASN.1 DER prefix
    $spkiHeader = hex2bin('3059301306072a8648ce3d020106082a8648ce3d030107034200');
    $uaPem = "-----BEGIN PUBLIC KEY-----\n" . chunk_split(base64_encode($spkiHeader . $uaPublic), 64, "\n") . "-----END PUBLIC KEY-----\n";
    $uaKey = openssl_pkey_get_public($uaPem);
    if (!$uaKey) {
        throw new RuntimeException('Invalid subscriber public key');
    }

    $localKey = openssl_pkey_new([
        'curve_name' => 'prime256v1',
        'private_key_type' => OPENSSL_KEYTYPE_EC,
    ]);
    if (!$localKey) {
        throw new RuntimeException('Failed to create ephemeral EC key');
    }
    $asPublic = ecRawPublicKeyFromKey($localKey);
    $sharedSecret = openssl_pkey_derive($uaKey, $localKey, 32);
    if ($sharedSecret === false || strlen($sharedSecret) !== 32) {
        throw new RuntimeException('ECDH derive failed');
    }

    $keyInfo = "WebPush: info\x00" . $uaPublic . $asPublic;
    $ikm = hkdfExtractAndExpand($authSecret, $sharedSecret, $keyInfo, 32);

    $salt = random_bytes(16);
    $cek = hkdfExtractAndExpand($salt, $ikm, "Content-Encoding: aes128gcm\x00", 16);
    $nonce = hkdfExtractAndExpand($salt, $ikm, "Content-Encoding: nonce\x00", 12);

    $plaintext = $payloadJson . "\x02";
    $tag = '';
    $ciphertext = openssl_encrypt($plaintext, 'aes-128-gcm', $cek, OPENSSL_RAW_DATA, $nonce, $tag, '', 16);
    if ($ciphertext === false || strlen($tag) !== 16) {
        throw new RuntimeException('AES-128-GCM encryption failed');
    }

    return $salt . pack('N', 4096) . chr(65) . $asPublic . $ciphertext . $tag;
}

function sendSingleWebPush(array $sub, array $vapid, array $payload): array {
    $endpoint = (string)$sub['endpoint'];
    $parts = parse_url($endpoint);
    if (empty($parts['scheme']) || empty($parts['host'])) {
        return ['ok' => false, 'status' => 400, 'error' => 'Bad endpoint'];
    }
    $audience = $parts['scheme'] . '://' . $parts['host'] . (!empty($parts['port']) ? ':' . $parts['port'] : '');
    $jwt = buildVapidJwt($audience, 'mailto:rajveecab@gmail.com', (string)$vapid['private_pem']);
    $jsonPayload = (string)json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $body = encryptWebPushPayload($jsonPayload, (string)$sub['p256dh'], (string)$sub['auth']);

    $headers = [
        'Authorization: vapid t=' . $jwt . ', k=' . $vapid['public_key'],
        'Content-Encoding: aes128gcm',
        'Content-Type: application/octet-stream',
        'TTL: 86400',
        'Urgency: high',
    ];

    if (function_exists('curl_init')) {
        $ch = curl_init($endpoint);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $body,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 3,
            CURLOPT_CONNECTTIMEOUT => 2,
        ]);
        $resp = curl_exec($ch);
        $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $err = curl_error($ch);
        curl_close($ch);
        return [
            'ok' => $code >= 200 && $code < 300,
            'status' => $code,
            'error' => $err ?: (is_string($resp) ? substr($resp, 0, 120) : ''),
        ];
    }

    $ctx = stream_context_create([
        'http' => [
            'method' => 'POST',
            'header' => implode("\r\n", $headers) . "\r\n",
            'content' => $body,
            'timeout' => 3,
            'ignore_errors' => true,
        ],
    ]);
    $resp = @file_get_contents($endpoint, false, $ctx);
    $code = 0;
    if (!empty($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $m)) {
        $code = (int)$m[1];
    }
    return ['ok' => $code >= 200 && $code < 300, 'status' => $code, 'error' => is_string($resp) ? substr($resp, 0, 120) : ''];
}

function sendLeadWebPushNotification(PDO $pdo, array $lead, int $leadId = 0): array {
    $results = ['sent' => 0, 'failed' => 0, 'removed' => 0, 'details' => []];
    try {
        $vapid = getOrCreateVapidConfig($pdo);
        $subs = $pdo->query('SELECT id, endpoint, p256dh, auth FROM admin_push_subscriptions')->fetchAll();
        if (!$subs) {
            return $results;
        }

        $src = (string)($lead['lead_source'] ?? 'Form');
        $pickup = (string)($lead['pickup'] ?? 'Rajkot');
        $drop = (string)($lead['drop_location'] ?? 'Gujarat');
        $phone = (string)($lead['contact_no'] ?? 'WhatsApp Lead');
        $loc = trim((string)($lead['user_location'] ?? ''));

        $title = "🚕 New {$src} Inquiry" . ($leadId > 0 ? " #{$leadId}" : '');
        $bodyLines = ["{$pickup} → {$drop}", "Phone: {$phone}"];
        if (!empty($lead['travel_date'])) {
            $bodyLines[] = "Date: {$lead['travel_date']}";
        }
        if ($loc !== '') {
            $bodyLines[] = "From: {$loc}";
        }

        $payload = [
            'title' => $title,
            'body' => implode(' | ', $bodyLines),
            'leadId' => $leadId,
            'url' => '/admin/',
            'tag' => 'rajvee-lead-' . ($leadId > 0 ? $leadId : time()),
        ];

        foreach ($subs as $sub) {
            try {
                $res = sendSingleWebPush($sub, $vapid, $payload);
                $results['details'][] = ['id' => (int)$sub['id'], 'status' => $res['status']];
                if ($res['ok']) {
                    $results['sent']++;
                } else {
                    $results['failed']++;
                    if (in_array((int)$res['status'], [404, 410], true)) {
                        $del = $pdo->prepare('DELETE FROM admin_push_subscriptions WHERE id = ?');
                        $del->execute([(int)$sub['id']]);
                        $results['removed']++;
                    }
                }
            } catch (Throwable $inner) {
                $results['failed']++;
            }
        }
    } catch (Throwable $outer) {
        // Never fail public lead creation due to push issues
    }
    return $results;
}

// Run endpoint directly only when requested as push.php (not when required by leads.php)
if (realpath((string)($_SERVER['SCRIPT_FILENAME'] ?? '')) === __FILE__) {
    handleCors();
    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

    try {
        $pdo = getDb();
        requirePersistentAdminAuth($pdo);
        $vapid = getOrCreateVapidConfig($pdo);

        if ($method === 'GET') {
            $count = (int)$pdo->query('SELECT COUNT(*) FROM admin_push_subscriptions')->fetchColumn();
            sendJson([
                'ok' => true,
                'publicKey' => $vapid['public_key'],
                'subscriptions' => $count,
            ]);
        }

        if ($method === 'POST') {
            $in = readJsonInput();
            $action = (string)($in['action'] ?? ($_GET['action'] ?? 'subscribe'));

            if ($action === 'test') {
                $stats = sendLeadWebPushNotification($pdo, [
                    'lead_source' => 'Form',
                    'pickup' => 'Rajkot',
                    'drop_location' => 'Ahmedabad Airport',
                    'contact_no' => '+91 82383 83222',
                    'travel_date' => 'Test Alert Now',
                    'user_location' => 'Admin Test Alert',
                ], 0);
                sendJson(['ok' => true, 'push' => $stats]);
            }

            $endpoint = trim((string)($in['endpoint'] ?? ''));
            $p256dh = trim((string)($in['keys']['p256dh'] ?? ($in['p256dh'] ?? '')));
            $auth = trim((string)($in['keys']['auth'] ?? ($in['auth'] ?? '')));
            $deviceLabel = mb_substr(trim((string)($in['deviceLabel'] ?? ($_SERVER['HTTP_USER_AGENT'] ?? 'Admin Device'))), 0, 140);

            if ($endpoint === '' || $p256dh === '' || $auth === '') {
                sendJson(['ok' => false, 'error' => 'Invalid push subscription payload.'], 400);
            }

            $hash = hash('sha256', $endpoint);
            $stmt = $pdo->prepare(
                'INSERT INTO admin_push_subscriptions (endpoint_hash, endpoint, p256dh, auth, device_label)
                 VALUES (?, ?, ?, ?, ?)
                 ON DUPLICATE KEY UPDATE
                   endpoint = VALUES(endpoint),
                   p256dh = VALUES(p256dh),
                   auth = VALUES(auth),
                   device_label = VALUES(device_label)'
            );
            $stmt->execute([$hash, $endpoint, $p256dh, $auth, $deviceLabel]);
            $count = (int)$pdo->query('SELECT COUNT(*) FROM admin_push_subscriptions')->fetchColumn();
            sendJson(['ok' => true, 'subscribed' => true, 'subscriptions' => $count]);
        }

        if ($method === 'DELETE') {
            $in = readJsonInput();
            $endpoint = trim((string)($in['endpoint'] ?? ($_GET['endpoint'] ?? '')));
            if ($endpoint !== '') {
                $stmt = $pdo->prepare('DELETE FROM admin_push_subscriptions WHERE endpoint_hash = ?');
                $stmt->execute([hash('sha256', $endpoint)]);
            }
            $count = (int)$pdo->query('SELECT COUNT(*) FROM admin_push_subscriptions')->fetchColumn();
            sendJson(['ok' => true, 'subscriptions' => $count]);
        }

        sendJson(['ok' => false, 'error' => 'Method not allowed'], 405);
    } catch (Throwable $e) {
        sendJson(['ok' => false, 'error' => 'Push setup failed on server.'], 500);
    }
}
