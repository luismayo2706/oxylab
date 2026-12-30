<?php
declare(strict_types=1);
require_once __DIR__ . '/helpers.php';
cors_preflight();
$user = auth_user();
if (!$user) respond(['ok'=>false,'error'=>'No autorizado.'], 401);
$pdo = db();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
  $stmt = $pdo->prepare('SELECT * FROM progress WHERE user_id = ?');
  $stmt->execute([$user['id']]);
  $p = $stmt->fetch();
  if (!$p) {
    $pdo->prepare('INSERT IGNORE INTO progress (user_id) VALUES (?)')->execute([$user['id']]);
    $stmt->execute([$user['id']]);
    $p = $stmt->fetch();
  }
  respond(['ok'=>true,'progress'=>[
    'xp'=>(int)$p['xp'], 'streak'=>(int)$p['streak'], 'dailyXp'=>(int)$p['daily_xp'],
    'dailyDate'=>$p['daily_date'], 'goal'=>(int)$p['goal'], 'track'=>$p['track'],
    'lessonIndex'=>(int)$p['lesson_index'],
    'completed'=>json_decode($p['completed_json'] ?: '{}', true),
    'activity'=>json_decode($p['activity_json'] ?: '{}', true)
  ]]);
}

$in = json_input();
$stmt = $pdo->prepare('INSERT INTO progress (user_id,xp,streak,daily_xp,daily_date,goal,track,lesson_index,completed_json,activity_json)
VALUES (?,?,?,?,?,?,?,?,?,?)
ON DUPLICATE KEY UPDATE xp=VALUES(xp), streak=VALUES(streak), daily_xp=VALUES(daily_xp), daily_date=VALUES(daily_date), goal=VALUES(goal), track=VALUES(track), lesson_index=VALUES(lesson_index), completed_json=VALUES(completed_json), activity_json=VALUES(activity_json)');
$stmt->execute([
  $user['id'],
  (int)($in['xp'] ?? 0),
  (int)($in['streak'] ?? 0),
  (int)($in['dailyXp'] ?? 0),
  $in['dailyDate'] ?? null,
  (int)($in['goal'] ?? 50),
  $in['track'] ?? 'js',
  (int)($in['lessonIndex'] ?? 0),
  json_encode($in['completed'] ?? (object)[], JSON_UNESCAPED_UNICODE),
  json_encode($in['activity'] ?? (object)[], JSON_UNESCAPED_UNICODE),
]);
$pdo->prepare('UPDATE users SET last_seen=NOW() WHERE id=?')->execute([$user['id']]);
respond(['ok'=>true]);
