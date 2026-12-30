<?php
declare(strict_types=1);
function db(): PDO {
  static $pdo = null;
  if ($pdo) return $pdo;
  $cfg = require __DIR__ . '/config.php';
  $dsn = "mysql:host={$cfg['db_host']};dbname={$cfg['db_name']};charset=utf8mb4";
  $pdo = new PDO($dsn, $cfg['db_user'], $cfg['db_pass'], [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
  ]);
  return $pdo;
}
function json_input(): array {
  $raw = file_get_contents('php://input');
  $data = json_decode($raw ?: '{}', true);
  return is_array($data) ? $data : [];
}
function respond($data, int $code = 200): void {
  http_response_code($code);
  header('Content-Type: application/json; charset=utf-8');
  header('Access-Control-Allow-Origin: *');
  header('Access-Control-Allow-Headers: Content-Type, Authorization');
  header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
  echo json_encode($data, JSON_UNESCAPED_UNICODE);
  exit;
}
function cors_preflight(): void {
  if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    http_response_code(204); exit;
  }
}
function token_for(array $user, array $cfg): string {
  $payload = base64_encode(json_encode(['id'=>$user['id'],'role'=>$user['role'],'email'=>$user['email'],'exp'=>time()+60*60*24*30]));
  $sig = hash_hmac('sha256', $payload, $cfg['app_secret']);
  return $payload . '.' . $sig;
}
function auth_user(): ?array {
  $cfg = require __DIR__ . '/config.php';
  $hdr = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
  if (!preg_match('/Bearer\s+(.+)/', $hdr, $m)) return null;
  $token = trim($m[1]);
  $parts = explode('.', $token, 2);
  if (count($parts) !== 2) return null;
  [$payload, $sig] = $parts;
  if (!hash_equals(hash_hmac('sha256', $payload, $cfg['app_secret']), $sig)) return null;
  $data = json_decode(base64_decode($payload), true);
  if (!$data || ($data['exp'] ?? 0) < time()) return null;
  $stmt = db()->prepare('SELECT id, role, last_name1, last_name2, first_name, full_name, grade_group, email FROM users WHERE id = ?');
  $stmt->execute([$data['id']]);
  return $stmt->fetch() ?: null;
}
