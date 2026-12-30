-- Oxylab MySQL schema (AppServ / LAN)
CREATE DATABASE IF NOT EXISTS oxylab CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE oxylab;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  role ENUM('student','admin') NOT NULL DEFAULT 'student',
  last_name1 VARCHAR(60) NOT NULL DEFAULT '',
  last_name2 VARCHAR(60) NOT NULL DEFAULT '',
  first_name VARCHAR(80) NOT NULL DEFAULT '',
  full_name VARCHAR(200) NOT NULL,
  grade_group VARCHAR(10) NOT NULL DEFAULT '',
  email VARCHAR(120) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_seen TIMESTAMP NULL DEFAULT NULL
);

CREATE TABLE IF NOT EXISTS progress (
  user_id INT PRIMARY KEY,
  xp INT NOT NULL DEFAULT 0,
  streak INT NOT NULL DEFAULT 0,
  daily_xp INT NOT NULL DEFAULT 0,
  daily_date DATE NULL,
  goal INT NOT NULL DEFAULT 50,
  track VARCHAR(40) NOT NULL DEFAULT 'js',
  lesson_index INT NOT NULL DEFAULT 0,
  completed_json MEDIUMTEXT NULL,
  activity_json MEDIUMTEXT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_progress_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Admin default (password: monitoreoc31)
INSERT INTO users (role, full_name, email, password_hash)
VALUES ('admin', 'José Luis Mayo Galeana', 'admin@oxylab.local', '$2y$10$0Qm6o8Qqv2n7m0b1m4v8nO0kQkq1v3l7m5v8nO0kQkq1v3l7m5v8nO')
ON DUPLICATE KEY UPDATE full_name=VALUES(full_name);
