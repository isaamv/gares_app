<?php
require_once __DIR__ . '/../coeur/init.php';

$id = get_int('id_gare');
if ($id === null) json_error('Paramètre id_gare requis');


$stmt = $pdo->prepare('SELECT COUNT(*) FROM gare WHERE id = :id');
$stmt->execute([':id' => $id]);
if ((int)$stmt->fetchColumn() === 0) {
    json_error('Gare introuvable', 404);
}

$stmt = $pdo->prepare('SELECT annee, voyageurs, voyageurs_non_voyageurs
                       FROM frequentation
                       WHERE id_gare = :id
                       ORDER BY annee');            
$stmt->execute([':id' => $id]);
$rows = cast_int($stmt->fetchAll(), ['annee', 'voyageurs', 'voyageurs_non_voyageurs']);

//variation par rapport à l'année dernière
$precedent = null;
foreach ($rows as &$r) {
    if ($precedent !== null && $precedent > 0) {
        $r['variation'] = round(($r['voyageurs'] - $precedent) / $precedent * 100, 1);  
    } else {
        $r['variation'] = null;  //si le calcul n'est pas faisaible, $r=$precedent_initial
    }
    $precedent = $r['voyageurs'];
}
unset($r);

json_ok($rows);
?>