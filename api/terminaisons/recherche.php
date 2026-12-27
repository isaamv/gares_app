<?php
require_once __DIR__ . '/../coeur/init.php';

$recherche = trim($_GET['recherche'] ?? '');
if (mb_strlen($recherche) < 2) {                    
    json_error('Tape au moins 2 caractères');
}
$like = '%' . $recherche . '%'; //peut avoir un mot avant et après

$sql = 'SELECT g.id, g.nom, c.nom_commune AS commune, d.nom_departement AS departement
        FROM gare g
        JOIN commune c ON c.code_insee = g.code_insee
        JOIN departement d ON d.code_departement = c.code_departement
        WHERE g.nom LIKE :recherche1 OR g.libelle_court LIKE :recherche2
        ORDER BY g.nom
        LIMIT 10';

$stmt = $pdo->prepare($sql);

$stmt->execute([':recherche1' => $like, ':recherche2' => $like]);

json_ok($stmt->fetchAll());
?>