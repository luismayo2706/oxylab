<?php
declare(strict_types=1);
require_once __DIR__ . '/helpers.php';
cors_preflight();
$user = auth_user();
if (!$user || $user['role'] !== 'admin') respond(['ok'=>false,'error'=>'No autorizado.'], 401);
$pdo = db();
$action = $_GET['action'] ?? '';

if ($action === 'students') {
  $rows = $pdo->query("SELECT u.id,u.last_name1,u.last_name2,u.first_name,u.full_name,u.grade_group,u.email,u.last_seen,
    p.xp,p.streak,p.daily_xp,p.daily_date,p.goal,p.track,p.completed_json,p.activity_json
    FROM users u LEFT JOIN progress p ON p.user_id=u.id WHERE u.role='student' ORDER BY u.last_name1,u.last_name2,u.first_name")->fetchAll();
  $out = array_map(function($r){
    $completed = json_decode($r['completed_json'] ?: '{}', true) ?: [];
    return [
      'id'=>(int)$r['id'], 'lastName1'=>$r['last_name1'], 'lastName2'=>$r['last_name2'], 'firstName'=>$r['first_name'],
      'nameFull'=>$r['full_name'], 'gradeGroup'=>$r['grade_group'], 'email'=>$r['email'], 'lastSeen'=>$r['last_seen'],
      'xp'=>(int)($r['xp'] ?? 0), 'streak'=>(int)($r['streak'] ?? 0), 'dailyXp'=>(int)($r['daily_xp'] ?? 0),
      'goal'=>(int)($r['goal'] ?? 50), 'track'=>$r['track'] ?? 'js',
      'completedCount'=>count(array_keys($completed)),
      'completed'=>$completed,
      'activity'=>json_decode($r['activity_json'] ?: '{}', true) ?: []
    ];
  }, $rows);
  respond(['ok'=>true,'students'=>$out]);
}

if ($action === 'reset' && $_SERVER['REQUEST_METHOD'] === 'POST') {
  $in = json_input(); $email = strtolower(trim($in['email'] ?? ''));
  $stmt = $pdo->prepare('SELECT id FROM users WHERE email=? AND role="student"');
  $stmt->execute([$email]); $u = $stmt->fetch();
  if ($u) $pdo->prepare('UPDATE progress SET xp=0,streak=0,daily_xp=0,daily_date=NULL,completed_json="{}",activity_json="{}" WHERE user_id=?')->execute([$u['id']]);
  respond(['ok'=>true]);
}

if ($action === 'delete' && $_SERVER['REQUEST_METHOD'] === 'POST') {
  $in = json_input(); $email = strtolower(trim($in['email'] ?? ''));
  $stmt = $pdo->prepare('DELETE FROM users WHERE email=? AND role="student"');
  $stmt->execute([$email]);
  respond(['ok'=>true]);
}

if ($action === 'reset_all' && $_SERVER['REQUEST_METHOD'] === 'POST') {
  $pdo->exec('UPDATE progress SET xp=0,streak=0,daily_xp=0,daily_date=NULL,completed_json="{}",activity_json="{}"');
  respond(['ok'=>true]);
}

respond(['ok'=>false,'error'=>'Acción no válida.'], 400);
