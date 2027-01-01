<?php
/**
 * Rajvee Cab — Gemini AI Assistant, Smart Quote & Lead Insights API
 * Keeps GEMINI_API_KEY strictly server-side (in ai_config.php).
 */

declare(strict_types=1);
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/remember.php';

if (is_file(__DIR__ . '/ai_config.php')) {
    require_once __DIR__ . '/ai_config.php';
}

handleCors();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method !== 'POST') {
    sendJson(['ok' => false, 'error' => 'Method not allowed'], 405);
}

$apiKey = defined('GEMINI_API_KEY') ? trim((string)GEMINI_API_KEY) : '';
if ($apiKey === '' || $apiKey === 'REPLACE_WITH_GEMINI_API_KEY') {
    sendJson(['ok' => false, 'error' => 'AI service is not configured yet.'], 503);
}

function getActivePhoneAndWa(): array {
    $callPhone = '+91 82383 83222';
    $waDigits = '918238383222';
    try {
        if (defined('DB_PASS') && DB_PASS !== 'CHANGE_THIS_DB_PASSWORD') {
            $pdo = getDb();
            $row = $pdo->query('SELECT call_phone, whatsapp_number FROM site_settings WHERE id = 1 LIMIT 1')->fetch();
            if ($row) {
                $callPhone = (string)($row['call_phone'] ?: $callPhone);
                $waDigits = (string)($row['whatsapp_number'] ?: $waDigits);
            }
        }
    } catch (Throwable $e) {}
    return ['callPhone' => $callPhone, 'waDigits' => $waDigits];
}

function callGeminiApi(string $apiKey, array $payload): array {
    $primary = defined('GEMINI_MODEL') ? (string)GEMINI_MODEL : 'gemini-3.5-flash-lite';
    $models = array_values(array_unique([$primary, 'gemini-flash-latest']));
    $lastError = 'AI request failed';

    foreach ($models as $model) {
        $url = 'https://generativelanguage.googleapis.com/v1beta/models/' . rawurlencode($model) . ':generateContent?key=' . rawurlencode($apiKey);
        $jsonBody = (string)json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

        $code = 0;
        $raw = '';
        $err = '';

        if (function_exists('curl_init')) {
            $ch = curl_init($url);
            curl_setopt_array($ch, [
                CURLOPT_POST => true,
                CURLOPT_POSTFIELDS => $jsonBody,
                CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_TIMEOUT => 20,
                CURLOPT_CONNECTTIMEOUT => 5,
            ]);
            $resp = curl_exec($ch);
            $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
            $err = curl_error($ch);
            curl_close($ch);
            $raw = is_string($resp) ? $resp : '';
        } else {
            $ctx = stream_context_create([
                'http' => [
                    'method' => 'POST',
                    'header' => "Content-Type: application/json\r\n",
                    'content' => $jsonBody,
                    'timeout' => 20,
                    'ignore_errors' => true,
                ],
            ]);
            $resp = @file_get_contents($url, false, $ctx);
            $raw = is_string($resp) ? $resp : '';
            if (!empty($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $m)) {
                $code = (int)$m[1];
            }
        }

        if ($code >= 200 && $code < 300 && $raw !== '') {
            $decoded = json_decode($raw, true);
            $text = (string)($decoded['candidates'][0]['content']['parts'][0]['text'] ?? '');
            if ($text !== '') {
                return ['ok' => true, 'text' => $text, 'model' => $model];
            }
        }

        $decodedErr = json_decode($raw, true);
        $lastError = (string)($decodedErr['error']['message'] ?? ($err ?: "HTTP {$code}"));
        if ($code !== 404 && $code !== 429 && $code < 500) {
            break;
        }
    }

    return ['ok' => false, 'error' => $lastError];
}

function isLocalNoDbPreview(): bool {
    $ip = (string)($_SERVER['REMOTE_ADDR'] ?? '');
    $isLocal = in_array($ip, ['127.0.0.1', '::1'], true);
    $unconfiguredDb = !defined('DB_PASS') || DB_PASS === 'CHANGE_THIS_DB_PASSWORD';
    return $isLocal && $unconfiguredDb;
}

function ensureAiChatLogsTable(PDO $pdo): void {
    static $checked = false;
    if ($checked) {
        return;
    }
    $checked = true;
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS ai_chat_logs (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            session_id VARCHAR(64) NOT NULL,
            lang VARCHAR(10) NOT NULL DEFAULT '',
            user_message TEXT NOT NULL,
            reply_message TEXT NOT NULL,
            pickup VARCHAR(180) NOT NULL DEFAULT '',
            drop_location VARCHAR(180) NOT NULL DEFAULT '',
            car_type VARCHAR(100) NOT NULL DEFAULT '',
            estimated_fare VARCHAR(60) NOT NULL DEFAULT '',
            phone VARCHAR(30) NOT NULL DEFAULT '',
            user_location VARCHAR(180) NOT NULL DEFAULT '',
            page_url VARCHAR(400) NOT NULL DEFAULT '',
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_chat_session (session_id),
            INDEX idx_chat_created (created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
}

$in = readJsonInput();
$action = trim((string)($in['action'] ?? 'chat'));

// 1. PUBLIC WEBSITE CHATBOT
if ($action === 'chat') {
    $ipKey = hash('sha256', (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
    $rateFile = sys_get_temp_dir() . '/rajvee_ai_' . $ipKey . '.json';
    $now = time();
    $hits = [];
    if (is_file($rateFile)) {
        $rawHits = json_decode((string)@file_get_contents($rateFile), true);
        if (is_array($rawHits)) {
            $hits = array_values(array_filter($rawHits, fn($ts) => is_int($ts) && ($now - $ts) < 600));
        }
    }
    if (count($hits) >= 35) {
        sendJson(['ok' => false, 'error' => 'Too many chat requests. Please call or WhatsApp directly.'], 429);
    }
    $hits[] = $now;
    @file_put_contents($rateFile, json_encode($hits));

    $userMsg = trim((string)($in['message'] ?? ''));
    if ($userMsg === '') {
        sendJson(['ok' => false, 'error' => 'Message cannot be empty.'], 400);
    }
    $userMsg = mb_substr($userMsg, 0, 800);

    $history = is_array($in['history'] ?? null) ? array_slice($in['history'], -10) : [];
    $pageTitle = mb_substr(trim((string)($in['pageTitle'] ?? 'Rajvee Cab')), 0, 120);
    $preferredLang = trim((string)($in['preferredLang'] ?? ''));
    $contact = getActivePhoneAndWa();
    $todayIst = (new DateTimeImmutable('now', new DateTimeZone('Asia/Kolkata')))->format('j M Y (l)');

    $langInstruction = match ($preferredLang) {
        'gu' => 'LANGUAGE: Speak in warm, natural everyday spoken Gujarati (ગુજરાતીમાં, જેમ કોઈ રિયલ માણસ WhatsApp પર વાત કરે તેમ). Avoid formal bookish words like અંદાજિત, મુસાફરી, સુનિશ્ચિત. Use simple natural words like ભાડું, ટોલ અલગ થશે, કઈ તારીખે અને કેટલા વાગ્યે નીકળવું છે.',
        'hi' => 'LANGUAGE: Speak in warm, everyday spoken Hindi (जैसे रियल इंसान WhatsApp पर बात करता है — आसान और दोस्ताना शब्द, किताबी शब्द जैसे "यात्रा की तारीख़", "आरामदायक", "सुनिश्चित" बिल्कुल मत लिखिए). If the customer writes in Roman Hinglish (like "muje surat se mumbai jana he"), you may use simple conversational Hindi (Devanagari or friendly Hinglish words) smoothly.',
        'en' => 'LANGUAGE: Speak in warm, casual, natural Indian English like a real person texting on WhatsApp — friendly and concise, never corporate or scripted.',
        default => 'LANGUAGE: Reply naturally in the same language and tone the customer uses.',
    };

    $systemText = "You are Rajvee, a real 26-year-old woman managing cab bookings at Rajvee Cab in Rajkot. You are texting a customer personally from your phone/desk.\n\n"
        . "HOW REAL HUMANS TEXT (STRICT RULES):\n"
        . "1. NEVER repeat 'Namaste ji' or 'Hello' if you already greeted them earlier in the conversation! Jump straight into answering their question.\n"
        . "2. Sound like a real person, NOT a brochure or automated bot. Never use robotic phrases like '(Toll/parking extra as actuals)', 'AC सिडान (Dzire/Aura)', 'Please provide your mobile number to confirm pukka booking', or bullet lists.\n"
        . "3. Keep replies short and conversational: 1 to 3 natural sentences max (around 15-35 words), just like WhatsApp texting. Minimal emoji (at most 1 occasionally, or none).\n"
        . "4. Do NOT ask for their mobile number immediately in your very first fare reply! First answer the fare naturally and ALWAYS ask for their travel date AND pickup time (e.g. 'કઈ તારીખે અને કેટલા વાગ્યે નીકળવું છે?' / 'किस तारीख और कितने बजे निकलना है?' / 'what date and pickup time?') if either is missing. Ask for their mobile number only after they share their plan/date-time or want to book.\n"
        . "5. Never say the cab is already 'booked' or 'confirmed' before getting their mobile number — say you noted their date/time and ask for their phone number to confirm. Set `readyToBook` to true ONLY when the customer shares a phone number, asks to book/call, or shares their travel date/time.\n"
        . "6. {$langInstruction}\n"
        . "7. TOPIC & QUOTA GUARD: ONLY answer questions about Rajvee Cab bookings, fares, vehicles, airport pickups, distances, or Gujarat & nearby travel/tourism planning. If the user asks anything unrelated (coding, recipes, cricket scores, homework, general chat, jokes, etc.), politely refuse in 1 short warm line in their language and remind them you only help with cab bookings & Gujarat travel.\n"
        . "- Today's Date (IST): {$todayIst} — for any upcoming date like 'tomorrow' or '5 Jan', always use the upcoming year (never a past year like 2024 or 2025).\n"
        . "- Active Phone/WhatsApp: {$contact['callPhone']} | Current Page: {$pageTitle}\n\n"
        . "REAL RATES TO USE:\n"
        . "- Swift Dzire / Aura (4+1): ₹11-12/km | Fixed one-way: Hirasar Airport ₹699, Jamnagar/Morbi ₹1,150, Ahmedabad ₹2,299, Somnath ₹2,650, Dwarka ₹2,850, Statue of Unity ₹3,299, Surat-Mumbai ₹3,499, Ahmedabad-Rann Utsav ₹4,550.\n"
        . "- Maruti Ertiga (6+1 SUV): ₹14-15/km | Toyota Innova Crysta (7+1): ₹18-20/km. Toll/parking extra, round trips min 300 km/day.\n\n"
        . "GUJARAT TRAVEL & TOURISM GUIDE FACTS (weave naturally when asked, and connect gently to cab option/date):\n"
        . "- Dwarka & Somnath: 2-3 days ideal from Rajkot/Ahmedabad; 3-4 days if adding Bet Dwarka, Nageshwar, Porbandar, Sasan Gir or Diu.\n"
        . "- Statue of Unity (Kevadia): Closed on MONDAYS (open Tue-Sun). About 2 hrs from Vadodara, 3.5 hrs from Ahmedabad.\n"
        . "- Rajkot Hirasar Airport (HSR): ~30 km (~40-45 mins) from Rajkot city; 24x7 cab ready even for late-night/early-morning flights (Dzire ₹699).\n"
        . "- Kutch Rann Utsav (Dhordo): Best season Nov to Feb (full moon dates fill fast); ~1.5-2 hrs from Bhuj.\n"
        . "- Sasan Gir: Core jungle safari stays closed mid-June to mid-Oct (monsoon); remind guests to book official forest permit online if visiting.\n\n"
        . "GOOD HUMAN EXAMPLES:\n"
        . "- User (English): 'Rajkot to Ahmedabad Dzire fare?'\n"
        . "  Good reply: 'Rajkot to Ahmedabad in a Dzire is ₹2,299 one-way, plus toll. What date and pickup time are you planning?'\n"
        . "- User (Hindi): 'muje surat se mumbai jana he kiraya kita hoga'\n"
        . "  Good reply: 'सूरत से मुंबई के लिए Dzire का ₹3,499 लगेगा, बस टोल अलग रहेगा। आपको किस तारीख और कितने बजे निकलना है?'\n"
        . "- User (Gujarati): 'સ્ટેચ્યુ ઓફ યુનિટી સોમવારે ખુલ્લું હોય?'\n"
        . "  Good reply: 'ના જી, સ્ટેચ્યુ ઓફ યુનિટી દર સોમવારે બંધ હોય છે, મંગળવારથી રવિવાર ખુલ્લું રહે છે. તમારે કયા શહેરથી, કઈ તારીખે અને કેટલા વાગ્યે જવું છે? હું એ પ્રમાણે ગાડીનો પ્લાન કહી દઉં.'\n"
        . "- User (Gujarati): 'દ્વારકા સોમનાથ કેટલા દિવસમાં ફરાય?'\n"
        . "  Good reply: 'આરામથી ફરવું હોય તો ૨ થી ૩ દિવસ સારા રહે, જેમાં નાગેશ્વર અને બેટ દ્વારકા પણ કવર થઈ જાય. તમારે કઈ તારીખે અને કેટલા વાગ્યે નીકળવાનો પ્લાન છે?'\n"
        . "- User (Off-topic): 'write python code / cricket score'\n"
        . "  Good reply: 'માફ કરજો જી, હું માત્ર કેબ બુકિંગ અને ગુજરાત ટ્રાવેલ પ્લાનિંગમાં જ મદદ કરી શકું છું. ક્યાંય ફરવા કે એરપોર્ટ જવું હોય તો ચોક્કસ પૂછો!'\n\n"
        . "Return ONLY valid JSON:\n"
        . '{"reply":"string","pickup":"string","drop":"string","carType":"string","tripType":"string","travelDate":"string","pickupTime":"string","phone":"string","estimatedFare":"string","readyToBook":boolean}';

    $contents = [];
    foreach ($history as $turn) {
        if (!is_array($turn)) continue;
        $role = ($turn['role'] ?? '') === 'model' ? 'model' : 'user';
        $txt = trim((string)($turn['text'] ?? ''));
        if ($txt !== '') {
            $contents[] = ['role' => $role, 'parts' => [['text' => mb_substr($txt, 0, 800)]]];
        }
    }
    $contents[] = ['role' => 'user', 'parts' => [['text' => $userMsg]]];

    $aiRes = callGeminiApi($apiKey, [
        'systemInstruction' => ['parts' => [['text' => $systemText]]],
        'contents' => $contents,
        'generationConfig' => [
            'temperature' => 0.7,
            'maxOutputTokens' => 420,
            'responseMimeType' => 'application/json',
        ],
    ]);

    if (!$aiRes['ok']) {
        sendJson(['ok' => false, 'error' => 'AI assistant is busy right now. Please call ' . $contact['callPhone']], 502);
    }

    $rawText = trim($aiRes['text']);
    $rawText = preg_replace('/^```json\s*|\s*```$/i', '', $rawText);
    $parsed = json_decode((string)$rawText, true);

    if (!is_array($parsed) || empty($parsed['reply'])) {
        $parsed = [
            'reply' => trim((string)$aiRes['text']),
            'pickup' => '',
            'drop' => '',
            'carType' => '',
            'tripType' => '',
            'travelDate' => '',
            'pickupTime' => '',
            'phone' => '',
            'estimatedFare' => '',
            'readyToBook' => false,
        ];
    }

    $extracted = [
        'pickup' => trim((string)($parsed['pickup'] ?? '')),
        'drop' => trim((string)($parsed['drop'] ?? '')),
        'carType' => trim((string)($parsed['carType'] ?? '')),
        'tripType' => trim((string)($parsed['tripType'] ?? '')),
        'travelDate' => trim((string)($parsed['travelDate'] ?? '')),
        'pickupTime' => trim((string)($parsed['pickupTime'] ?? '')),
        'phone' => preg_replace('/\D/', '', (string)($parsed['phone'] ?? '')),
        'estimatedFare' => trim((string)($parsed['estimatedFare'] ?? '')),
        'readyToBook' => !empty($parsed['readyToBook']),
    ];

    $replyText = (string)($parsed['reply'] ?? '');
    $sessionId = mb_substr(preg_replace('/[^a-zA-Z0-9_-]/', '', (string)($in['sessionId'] ?? '')) ?: ('s_' . time()), 0, 64);
    $pageUrl = mb_substr(trim((string)($in['pageUrl'] ?? '')), 0, 400);
    $userLoc = mb_substr(trim((string)($in['userLocation'] ?? '')), 0, 180);

    // Log every customer chat exchange cleanly to MySQL when DB is configured
    try {
        if (defined('DB_PASS') && DB_PASS !== 'CHANGE_THIS_DB_PASSWORD') {
            $pdo = getDb();
            ensureAiChatLogsTable($pdo);
            $logStmt = $pdo->prepare(
                'INSERT INTO ai_chat_logs (
                    session_id, lang, user_message, reply_message, pickup, drop_location,
                    car_type, estimated_fare, phone, user_location, page_url
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $logStmt->execute([
                $sessionId,
                mb_substr($preferredLang, 0, 10),
                $userMsg,
                $replyText,
                mb_substr($extracted['pickup'], 0, 180),
                mb_substr($extracted['drop'], 0, 180),
                mb_substr($extracted['carType'], 0, 100),
                mb_substr($extracted['estimatedFare'], 0, 60),
                mb_substr($extracted['phone'], 0, 30),
                $userLoc,
                $pageUrl,
            ]);
        }
    } catch (Throwable $e) {}

    sendJson([
        'ok' => true,
        'reply' => $replyText,
        'sessionId' => $sessionId,
        'extracted' => $extracted,
    ]);
}

// 2. ADMIN ONLY: SMART WHATSAPP QUOTE GENERATOR
if ($action === 'quote') {
    if (!isLocalNoDbPreview()) {
        $pdo = getDb();
        requirePersistentAdminAuth($pdo);
    }

    $lead = is_array($in['lead'] ?? null) ? $in['lead'] : [];
    $lang = ($in['lang'] ?? 'gu') === 'en' ? 'English' : 'Gujarati (friendly & clear)';
    $contact = getActivePhoneAndWa();

    $prompt = "Write a concise, ready-to-send WhatsApp quotation reply from Rajvee Cab ({$contact['callPhone']}) in {$lang} for this customer inquiry:\n"
        . "Pickup: " . ($lead['pickup'] ?? 'Rajkot') . "\n"
        . "Drop: " . ($lead['drop'] ?? 'Ahmedabad') . "\n"
        . "Vehicle: " . ($lead['carType'] ?? 'Swift Dzire (Sedan)') . "\n"
        . "Trip Type: " . ($lead['tripType'] ?? 'One Way') . "\n"
        . "Travel Date: " . ($lead['travelDate'] ?? 'Immediate / Today') . "\n"
        . "Quoted Fare: " . ($lead['quotedFare'] ?: 'Calculate best fair rate & mention toll/parking extra as actual') . "\n"
        . "Driver Assigned: " . ($lead['driverName'] ?? '') . " " . ($lead['driverPhone'] ?? '') . "\n"
        . "Notes: " . ($lead['notes'] ?? '') . "\n"
        . "Format nicely for mobile WhatsApp (no markdown code fences, use *bold* sparingly, max 8 short lines, include warm greeting & booking confirmation CTA).";

    $aiRes = callGeminiApi($apiKey, [
        'contents' => [['role' => 'user', 'parts' => [['text' => $prompt]]]],
        'generationConfig' => ['temperature' => 0.4, 'maxOutputTokens' => 400],
    ]);

    if (!$aiRes['ok']) {
        sendJson(['ok' => false, 'error' => $aiRes['error']], 502);
    }

    sendJson(['ok' => true, 'message' => trim((string)$aiRes['text'])]);
}

// 3. ADMIN ONLY: FETCH CHAT CONVERSATION LOGS
if ($action === 'chat_logs') {
    if (isLocalNoDbPreview()) {
        sendJson(['ok' => true, 'logs' => []]);
    }
    $pdo = getDb();
    requireFullAdminAuth($pdo);
    ensureAiChatLogsTable($pdo);
    $logs = $pdo->query('SELECT * FROM ai_chat_logs ORDER BY id DESC LIMIT 250')->fetchAll();
    sendJson(['ok' => true, 'logs' => $logs]);
}

// 4. ADMIN ONLY: BUSINESS, CHAT & KEYWORD INSIGHTS SUMMARY
if ($action === 'insights') {
    $leadsSummaryRows = [];
    $chatSummaryRows = [];
    if (!isLocalNoDbPreview()) {
        $pdo = getDb();
        requireFullAdminAuth($pdo);
        ensureAiChatLogsTable($pdo);
        $leadsSummaryRows = $pdo->query(
            'SELECT lead_source, status, pickup, drop_location, car_type, travel_date, page_url, utm_source, user_location, created_at
             FROM leads WHERE deleted_at IS NULL ORDER BY id DESC LIMIT 40'
        )->fetchAll();
        $chatSummaryRows = $pdo->query(
            'SELECT session_id, lang, user_message, pickup, drop_location, car_type, estimated_fare, phone, page_url, created_at
             FROM ai_chat_logs ORDER BY id DESC LIMIT 60'
        )->fetchAll();
    } else {
        $leadsSummaryRows = is_array($in['leads'] ?? null) ? array_slice($in['leads'], 0, 40) : [];
        $chatSummaryRows = is_array($in['chatLogs'] ?? null) ? array_slice($in['chatLogs'], 0, 60) : [];
    }

    $compactLeads = array_map(fn($r) => [
        'src' => $r['lead_source'] ?? $r['leadSource'] ?? '',
        'st' => $r['status'] ?? 'New',
        'route' => ($r['pickup'] ?? '') . ' -> ' . ($r['drop_location'] ?? $r['drop'] ?? ''),
        'car' => $r['car_type'] ?? $r['carType'] ?? '',
        'date' => $r['travel_date'] ?? $r['travelDate'] ?? '',
        'page' => $r['page_url'] ?? $r['pageUrl'] ?? '',
        'utm' => $r['utm_source'] ?? $r['utmSource'] ?? '',
        'loc' => $r['user_location'] ?? $r['userLocation'] ?? '',
    ], $leadsSummaryRows);

    $compactChats = array_map(fn($c) => [
        'lang' => $c['lang'] ?? '',
        'q' => mb_substr((string)($c['user_message'] ?? ''), 0, 140),
        'route' => trim(($c['pickup'] ?? '') . ' -> ' . ($c['drop_location'] ?? $c['drop'] ?? '')),
        'car' => $c['car_type'] ?? '',
        'phone' => !empty($c['phone']) ? 'YES' : 'NO',
        'page' => $c['page_url'] ?? '',
    ], $chatSummaryRows);

    $prompt = "You are Rajvee Cab's Business & SEO Growth Advisor. Analyze BOTH the Admin Leads and the Customer Chat Conversations below and write a super clear, simple executive report in Gujarati (with route/keyword names in English) covering:\n"
        . "1. Top Routes & Cities in High Demand (from both Chat & Leads)\n"
        . "2. Top Working Keywords / SEO Pages bringing customers\n"
        . "3. What Customers Ask in Chat (common questions, car preferences like Dzire vs Ertiga, and chats without phone drop-off)\n"
        . "4. 'No Message' WhatsApp clicks observation\n"
        . "5. Concrete Next Steps for more bookings today\n\n"
        . "Recent Leads JSON:\n" . json_encode($compactLeads, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)
        . "\n\nRecent Customer Chat Questions JSON:\n" . json_encode($compactChats, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

    $aiRes = callGeminiApi($apiKey, [
        'contents' => [['role' => 'user', 'parts' => [['text' => $prompt]]]],
        'generationConfig' => ['temperature' => 0.4, 'maxOutputTokens' => 750],
    ]);

    if (!$aiRes['ok']) {
        sendJson(['ok' => false, 'error' => $aiRes['error']], 502);
    }

    sendJson(['ok' => true, 'insights' => trim((string)$aiRes['text'])]);
}

sendJson(['ok' => false, 'error' => 'Invalid AI action'], 400);
