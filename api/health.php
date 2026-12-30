<?php
declare(strict_types=1);
require_once __DIR__ . '/helpers.php';
cors_preflight();
respond(['ok'=>true,'service'=>'oxylab-api','mode'=>'php-mysql','time'=>date('c')]);
