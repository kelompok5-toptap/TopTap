<?php

ini_set('session.use_strict_mode', '1');
ini_set('session.use_only_cookies', '1');
$isHttps = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'secure' => $isHttps,
    'httponly' => true,
    'samesite' => 'Lax'
]);
session_start();

header('Content-Type: application/json; charset=utf-8');

define('APP_BOOTSTRAPPED', true);
require_once __DIR__ . '/config.php';

function respond(array $body, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

function requiredString(array $input, string $key, int $maxLength): string
{
    $value = $input[$key] ?? null;
    if (!is_string($value)) {
        respond(['ok' => false, 'message' => 'Data permintaan tidak valid.'], 422);
    }

    $value = trim($value);
    if ($value === '' || strlen($value) > $maxLength) {
        respond(['ok' => false, 'message' => 'Data permintaan tidak valid.'], 422);
    }

    return $value;
}

function requireAdmin(PDO $pdo): void
{
    if (!isset($_SESSION['user_id'])) {
        respond(['ok' => false, 'message' => 'Silakan masuk untuk melanjutkan.'], 401);
    }

    $stmt = $pdo->prepare('SELECT role FROM users WHERE id = :id LIMIT 1');
    $stmt->execute([':id' => (int) $_SESSION['user_id']]);
    $role = $stmt->fetchColumn();

    if ($role === false) {
        $_SESSION = [];
        respond(['ok' => false, 'message' => 'Sesi tidak valid. Silakan masuk kembali.'], 401);
    }

    $_SESSION['role'] = $role;
    if ($role !== 'admin') {
        respond(['ok' => false, 'message' => 'Akses hanya tersedia untuk admin.'], 403);
    }
}

function fetchInitialData(PDO $pdo): array
{
    $trxStmt = $pdo->query(
        'SELECT inv, game, uid, pack, pay, total, status, time_label AS time
         FROM transactions ORDER BY id DESC'
    );
    $tktStmt = $pdo->query(
        'SELECT ticket_code AS id, name, inv, msg, time_label AS time
         FROM tickets ORDER BY id DESC'
    );

    return [
        'transactions' => $trxStmt->fetchAll(),
        'tickets' => $tktStmt->fetchAll()
    ];
}

$action = $_GET['action'] ?? '';
if (!is_string($action)) {
    respond(['ok' => false, 'message' => 'Endpoint tidak valid.'], 400);
}

$methods = [
    'init' => 'GET',
    'session' => 'GET',
    'login' => 'POST',
    'logout' => 'POST',
    'create_transaction' => 'POST',
    'update_status' => 'POST',
    'create_ticket' => 'POST',
    'reset_demo' => 'POST'
];

if (!isset($methods[$action])) {
    respond(['ok' => false, 'message' => 'Endpoint tidak valid.'], 400);
}

$requiredMethod = $methods[$action];
if ($_SERVER['REQUEST_METHOD'] !== $requiredMethod) {
    header('Allow: ' . $requiredMethod);
    respond(['ok' => false, 'message' => 'Metode HTTP tidak diizinkan.'], 405);
}

$input = [];
if ($requiredMethod === 'POST') {
    $contentType = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]));
    if ($contentType !== 'application/json') {
        respond(['ok' => false, 'message' => 'Content-Type harus application/json.'], 415);
    }

    $rawInput = file_get_contents('php://input');
    if ($rawInput === false || $rawInput === '') {
        respond(['ok' => false, 'message' => 'Isi permintaan tidak valid.'], 400);
    }

    $decodedInput = json_decode($rawInput, true);
    if (!is_array($decodedInput)) {
        respond(['ok' => false, 'message' => 'Isi permintaan tidak valid.'], 400);
    }
    $input = $decodedInput;
}

if ($action === 'logout') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $cookie = session_get_cookie_params();
        setcookie(session_name(), '', [
            'expires' => time() - 42000,
            'path' => $cookie['path'],
            'domain' => $cookie['domain'],
            'secure' => $cookie['secure'],
            'httponly' => $cookie['httponly'],
            'samesite' => $cookie['samesite'] ?? 'Lax'
        ]);
    }
    session_destroy();
    respond(['ok' => true]);
}

try {
    $pdo = new PDO(
        'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        ]
    );
} catch (PDOException $e) {
    error_log('TopTap database connection failed: ' . $e->getMessage());
    respond(['ok' => false, 'message' => 'Layanan database sedang bermasalah. Coba lagi nanti.'], 500);
}

try {
    switch ($action) {
        case 'init':
            respond(array_merge(['ok' => true], fetchInitialData($pdo)));

        case 'session':
            if (!isset($_SESSION['user_id'])) {
                respond(['ok' => true, 'user' => null]);
            }

            $stmt = $pdo->prepare(
                'SELECT id, username AS user, email, name, role FROM users WHERE id = :id LIMIT 1'
            );
            $stmt->execute([':id' => (int) $_SESSION['user_id']]);
            $user = $stmt->fetch();
            if (!$user) {
                $_SESSION = [];
                session_destroy();
                respond(['ok' => true, 'user' => null]);
            }

            $_SESSION['user_id'] = (int) $user['id'];
            $_SESSION['role'] = $user['role'];
            unset($user['id']);
            respond(['ok' => true, 'user' => $user]);

        case 'login':
            $identifier = strtolower(requiredString($input, 'identifier', 100));
            $password = $input['password'] ?? null;
            if (!is_string($password) || $password === '') {
                respond(['ok' => false, 'message' => 'Username/email atau password salah.'], 401);
            }

            $stmt = $pdo->prepare(
                'SELECT id, username AS user, email, name, role, password
                 FROM users
                 WHERE LOWER(email) = :email_id OR LOWER(username) = :username_id
                 LIMIT 1'
            );
            $stmt->execute([
                ':email_id' => $identifier,
                ':username_id' => $identifier
            ]);
            $user = $stmt->fetch();

            if (!$user || !password_verify($password, $user['password'])) {
                respond(['ok' => false, 'message' => 'Username/email atau password salah.'], 401);
            }

            session_regenerate_id(true);
            $_SESSION['user_id'] = (int) $user['id'];
            $_SESSION['role'] = $user['role'];
            unset($user['password'], $user['id']);
            respond(['ok' => true, 'user' => $user]);

        case 'create_transaction':
            $inv = requiredString($input, 'inv', 50);
            $game = requiredString($input, 'game', 80);
            $uid = requiredString($input, 'uid', 50);
            $pack = requiredString($input, 'pack', 80);
            $pay = requiredString($input, 'pay', 100);
            $time = requiredString($input, 'time', 60);
            $total = filter_var($input['total'] ?? null, FILTER_VALIDATE_INT);
            if ($total === false || $total < 0) {
                respond(['ok' => false, 'message' => 'Total transaksi tidak valid.'], 422);
            }

            $stmt = $pdo->prepare(
                'INSERT INTO transactions (inv, game, uid, pack, pay, total, status, time_label)
                 VALUES (:inv, :game, :uid, :pack, :pay, :total, :status, :time)'
            );
            $stmt->execute([
                ':inv' => $inv,
                ':game' => $game,
                ':uid' => $uid,
                ':pack' => $pack,
                ':pay' => $pay,
                ':total' => $total,
                ':status' => 'Pesanan Selesai (Item Terkirim)',
                ':time' => $time
            ]);
            respond(['ok' => true]);

        case 'update_status':
            requireAdmin($pdo);
            $inv = requiredString($input, 'inv', 50);
            $status = requiredString($input, 'status', 100);
            $allowedStatuses = [
                'Pesanan Selesai (Item Terkirim)',
                'Sedang Diproses Server',
                'Menunggu Pembayaran',
                'Dibatalkan'
            ];
            if (!in_array($status, $allowedStatuses, true)) {
                respond(['ok' => false, 'message' => 'Status transaksi tidak valid.'], 422);
            }

            $stmt = $pdo->prepare('UPDATE transactions SET status = :status WHERE inv = :inv');
            $stmt->execute([':status' => $status, ':inv' => $inv]);
            if ($stmt->rowCount() === 0) {
                $check = $pdo->prepare('SELECT 1 FROM transactions WHERE inv = :inv LIMIT 1');
                $check->execute([':inv' => $inv]);
                if (!$check->fetchColumn()) {
                    respond(['ok' => false, 'message' => 'Transaksi tidak ditemukan.'], 404);
                }
            }
            respond(['ok' => true]);

        case 'create_ticket':
            $ticketCode = requiredString($input, 'id', 30);
            $name = requiredString($input, 'name', 100);
            $inv = $input['inv'] ?? '';
            $msg = requiredString($input, 'msg', 65535);
            $time = requiredString($input, 'time', 60);
            if (!is_string($inv) || strlen($inv) > 50) {
                respond(['ok' => false, 'message' => 'Nomor invoice tidak valid.'], 422);
            }

            $stmt = $pdo->prepare(
                'INSERT INTO tickets (ticket_code, name, inv, msg, time_label)
                 VALUES (:code, :name, :inv, :msg, :time)'
            );
            $stmt->execute([
                ':code' => $ticketCode,
                ':name' => $name,
                ':inv' => trim($inv),
                ':msg' => $msg,
                ':time' => $time
            ]);
            respond(['ok' => true]);

        case 'reset_demo':
            requireAdmin($pdo);
            if (!ENABLE_RESET_DEMO) {
                respond(['ok' => false, 'message' => 'Reset data demo dinonaktifkan.'], 403);
            }

            $pdo->exec('TRUNCATE TABLE transactions');
            $pdo->exec('TRUNCATE TABLE tickets');
            $pdo->exec("INSERT INTO transactions (inv, game, uid, pack, pay, total, status, time_label) VALUES
                ('TT-20261113-8821', 'Mobile Legends', '84920192', '172 Diamond', 'QRIS Instan', 45214, 'Pesanan Selesai (Item Terkirim)', '13 Nov 2026, 17:10 WIB'),
                ('TT-20261113-7410', 'Valorant', '88291044', '344 VP', 'BCA Virtual Account', 91000, 'Pesanan Selesai (Item Terkirim)', '13 Nov 2026, 16:42 WIB')");
            $pdo->exec("INSERT INTO tickets (ticket_code, name, inv, msg, time_label) VALUES
                ('CS-49201', 'Ky***zaa', 'TT-20261113-8821', 'Halo min, konfirmasi diamond ML sudah masuk dengan cepat. Terima kasih!', '13 Nov 2026, 17:15 WIB')");
            respond(array_merge(['ok' => true], fetchInitialData($pdo)));
    }
} catch (PDOException $e) {
    error_log('TopTap database request failed (' . $action . '): ' . $e->getMessage());
    respond(['ok' => false, 'message' => 'Permintaan database gagal. Coba lagi nanti.'], 500);
}
