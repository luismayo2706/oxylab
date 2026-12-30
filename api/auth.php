<?php
declare(strict_types=1);
require_once __DIR__ . '/helpers.php';
cors_preflight();
 = require __DIR__ . '/config.php';
 = json_input();
 = ['action'] ?? (['action'] ?? '');

function make_username(string , string ): string {
   = function() {
     = iconv('UTF-8','ASCII//TRANSLIT//IGNORE',);
     = strtolower( ?? '');
     = preg_replace('/[^a-z0-9]+/', '', );
    return  ?: 'user';
  };
   = trim(explode(' ', trim())[0] ?? );
  return () . '.' . ();
}

if ( === 'register_student') {
   = trim(['last_name1'] ?? '');
   = trim(['last_name2'] ?? '');
   = trim(['first_name'] ?? '');
   = trim(['grade_group'] ?? '');
   = strtolower(trim(['email'] ?? ''));
   = (string)(['password'] ?? '');
   = strtolower(trim(['username'] ?? ''));
  if (! || ! || ! || ! || ! || !) respond(['ok'=>false,'error'=>'Completa todos los campos.'], 400);
  if (!filter_var(, FILTER_VALIDATE_EMAIL)) respond(['ok'=>false,'error'=>'Correo inválido.'], 400);
  if (!in_array(, ['1°A','2°A','3°A'], true)) respond(['ok'=>false,'error'=>'Grupo inválido.'], 400);
  if (strlen() < 6) respond(['ok'=>false,'error'=>'La contraseña debe tener al menos 6 caracteres.'], 400);
  if ( === '')  = make_username(, );
   = trim( . ' ' .  . ' ' . );
   = db();

  // ensure unique username
   = ;  = 1;
  while (true) {
     = ->prepare('SELECT id,email FROM users WHERE username = ? LIMIT 1');
    ->execute([]);
     = ->fetch();
    if (!) break;
    if (strtolower(['email']) === ) break; // same user reclaim
    ++;  =  . ;
  }

   = ->prepare('SELECT id FROM users WHERE email = ?');
  ->execute([]);
   = ->fetch();
   = password_hash(, PASSWORD_DEFAULT);
  if () {
    ->prepare('UPDATE users SET last_name1=?,last_name2=?,first_name=?,full_name=?,grade_group=?,username=?,password_hash=?,last_seen=NOW() WHERE id=?')
      ->execute([,,,,,,,['id']]);
     = (int)['id'];
  } else {
    ->prepare('INSERT INTO users (role,last_name1,last_name2,first_name,full_name,grade_group,email,username,password_hash,last_seen) VALUES ("student",?,?,?,?,?,?,?,?,NOW())')
      ->execute([,,,,,,,]);
     = (int)->lastInsertId();
    ->prepare('INSERT IGNORE INTO progress (user_id) VALUES (?)')->execute([]);
  }
   = ->query('SELECT id, role, last_name1, last_name2, first_name, full_name, grade_group, email, username FROM users WHERE id='.(int))->fetch();
   = token_for(, );
  respond(['ok'=>true,'token'=>,'user'=>]);
}

if ( === 'login_student') {
   = strtolower(trim(['username'] ?? ''));
   = (string)(['password'] ?? '');
  if (! || !) respond(['ok'=>false,'error'=>'Escribe tu usuario y contraseña.'], 400);
   = db();
   = ->prepare('SELECT id, role, last_name1, last_name2, first_name, full_name, grade_group, email, username, password_hash FROM users WHERE (LOWER(username)=? OR LOWER(email)=?) AND role="student" LIMIT 1');
  ->execute([,]);
   = ->fetch();
  if (! || empty(['password_hash']) || !password_verify(, ['password_hash'])) {
    respond(['ok'=>false,'error'=>'Usuario o contraseña incorrectos.'], 401);
  }
  ->prepare('UPDATE users SET last_seen=NOW() WHERE id=?')->execute([['id']]);
  unset(['password_hash']);
   = token_for(, );
  respond(['ok'=>true,'token'=>,'user'=>]);
}

if ( === 'login_admin') {
   = trim(['username'] ?? '');
   = (string)(['password'] ?? '');
  if ( !== ['admin_user'] ||  !== ['admin_pass']) respond(['ok'=>false,'error'=>'Usuario o contraseña incorrectos.'], 401);
   = db();
   = ->prepare('SELECT id, role, last_name1,last_name2,first_name,full_name, grade_group, email, username FROM users WHERE role="admin" LIMIT 1');
  ->execute();
   = ->fetch();
  if (!) {
    ->prepare('INSERT INTO users (role, full_name, email, last_seen) VALUES ("admin", ?, ?, NOW())')->execute([['admin_name'],['admin_email']]);
     = ->query('SELECT id, role, last_name1,last_name2,first_name,full_name, grade_group, email, username FROM users WHERE role="admin" LIMIT 1')->fetch();
  }
   = token_for(, );
  respond(['ok'=>true,'token'=>,'user'=>]);
}

respond(['ok'=>false,'error'=>'Acción no válida.'], 400);
