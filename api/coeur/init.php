<?php
require_once __DIR__ . '/cors.php';
require_once __DIR__ . '/response.php';

try {
    $pdo = require __DIR__ . '/../configuration/database.php';
} catch (Throwable $e) {
    json_error('Connexion à la base impossible', 500);
}

set_exception_handler(function (Throwable $e) {
    error_log($e->getMessage());          
    json_error('Erreur serveur', 500);   
});
?>