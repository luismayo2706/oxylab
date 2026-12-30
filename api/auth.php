<?php
declare(strict_types=1);
require_once __DIR__ . '/helpers.php';
cors_preflight();
$cfg = require __DIR__ . '/config.php';
$in = json_input();
$action = $_GET['action'] ?? ($in['action'] ?? '');

if ($action === 'register_student') {
  $last1 = trim($in['last_name1'] ?? '');
  $last2 = trim($in['last_name2'] ?? '');
  $first = trim($in['first_name'] ?? '');
  $group = trim($in['grade_group'] ?? '');
  $email = strtolower(trim($in['email'] ?? ''));
  if (!$last1 || !$last2 || !$first || !$group || !$email) respond(['ok'=>false,'error'=>'Completa todos los campos.'], 400);
  if (!filter_var($email, FILTER_VALIDATE_EMAIL)) respond(['ok'=>false,'error'=>'Correo inválido.'], 400);
  if (!in_array($group, ['1°A','2°A','3°A'], true)) respond(['ok'=>false,'error'=>'Grupo inválido.'], 400);
  $full = trim($last1 . ' ' . $last2 . ' ' . $first);
  $pdo = db();
  $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ?');
  $stmt->execute([$email]);
  $exists = $stmt->fetch();
  if ($exists) {
    $pdo->prepare('UPDATE users SET last_name1=?,last_name2=?,first_name=?,full_name=?,grade_group=?,last_seen=NOW() WHERE id=?')
      ->execute([$last1,$last2,$first,$full,$group,$exists['id']]);
    $userId = (int)$exists['id'];
  } else {
    $pdo->prepare('INSERT INTO users (role,last_name1,last_name2,first_name,full_name,grade_group,email,last_seen) VALUES ("student",?,?,?,?,?,?,NOW())')
      ->execute([$last1,$last2,$first,$full,$group,$email]);
    $userId = (int)$pdo->lastInsertId();
    $pdo->prepare('INSERT IGNORE INTO progress (user_id) VALUES (?)')->execute([$userId]);
  }
  $user = $pdo->query('SELECT id, role, last_name1, last_name2, first_name, full_name, grade_group, email FROM users WHERE id='.(int)$userId)->fetch();
  $token = token_for($user, $cfg);
  respond(['ok'=>true,'token'=>$token,'user'=>$user]);
}

if ($action === 'login_admin') {
  $user = trim($in['username'] ?? '');
  $pass = (string)($in['password'] ?? '');
  if ($user !== $cfg['admin_user'] || $pass !== $cfg['admin_pass']) respond(['ok'=>false,'error'=>'Usuario o contraseña incorrectos.'], 401);
  $pdo = db();
  $stmt = $pdo->prepare('SELECT id, role, last_name1,last_name2,first_name,full_name, grade_group, email FROM users WHERE role="admin" LIMIT 1');
  $stmt->execute();
  $admin = $stmt->fetch();
  if (!$admin) {
    $pdo->prepare('INSERT INTO users (role, full_name, email, last_seen) VALUES ("admin", ?, ?, NOW())')->execute([$cfg['admin_name'],$cfg['admin_email']]);
    $admin = $pdo->query('SELECT id, role, last_name1,last_name2,first_name,full_name, grade_group, email FROM users WHERE role="admin" LIMIT 1')->fetch();
  }
  $token = token_for($admin, $cfg);
  respond(['ok'=>true,'token'=>$token,'user'=>$admin]);
}

respond(['ok'=>false,'error'=>'Acción no válida.'], 400);
