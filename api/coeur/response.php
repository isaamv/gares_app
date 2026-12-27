
<?php

function json_ok($data, int $code = 200): void {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

// Fonction erreur de connexion JSON
function json_error(string $message, int $code = 400): void {
    json_ok(['erreur' => $message], $code);
}

// Fonction vérification du paramètre
function get_int(string $nom, ?int $defaut = null): ?int {
    if (!isset($_GET[$nom]) || $_GET[$nom] === '') {
        return $defaut;
    }

    if (!ctype_digit((string)$_GET[$nom])) {
        json_error("Paramètre $nom invalide");
    }

    return (int)$_GET[$nom];
}

// Fonction pour convertir les nombres en entiers
function cast_int(array $rows, array $cols): array {
    foreach ($rows as &$row) {
        foreach ($cols as $col) {
            if (isset($row[$col])) {
                $row[$col] = (int)$row[$col];
            }
        }
    }

    return $rows;
}

?>