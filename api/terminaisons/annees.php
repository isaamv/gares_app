<?php
require_once __DIR__ . '/../coeur/init.php';   

$rows = $pdo->query('SELECT annee FROM annee ORDER BY annee')->fetchAll();

json_ok(array_map('intval', array_column($rows, 'annee')));                             
?>