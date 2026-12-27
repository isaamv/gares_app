<?php
require_once __DIR__ . '/../coeur/init.php';

$stock = $_GET['ids'] ?? '';
$ids = array_values(array_unique(array_map('intval', explode(',', $stock)))); //réorganisation des clés du tableau + suppression des doubles

if (count($ids) < 2 || count($ids) > 5) {      
    json_error('Donne entre 2 et 5 gares');
}

// Autant de ? que d'identifiants : "?,?,?"
$marqueurs = implode(',', array_fill(0, count($ids), '?')); //array_fil: tableau avec autant de ?  que d'ids

$stmt = $pdo->prepare("SELECT id, nom FROM gare WHERE id IN ($marqueurs)"); // = SELECT id, nom FROM gare WHERE id IN (?,?,?)
$stmt->execute($ids);
$gares = $stmt->fetchAll();

if (count($gares) !== count($ids)) {
    json_error('Une des gares est introuvable', 404);
}

$stmt = $pdo->prepare("SELECT id_gare, annee, voyageurs
                       FROM frequentation
                       WHERE id_gare IN ($marqueurs)
                       ORDER BY id_gare, annee");
$stmt->execute($ids);


$series = [];
foreach ($stmt->fetchAll() as $liste) {
    $series[$liste['id_gare']][] = [
        'annee'     => (int)$liste['annee'],
        'voyageurs' => (int)$liste['voyageurs'],
    ];
}

$resultat = [];
foreach ($gares as $g) {
    $resultat[] = [
        'gare'  => ['id' => (int)$g['id'], 'nom' => $g['nom']],
        'serie' => $series[$g['id']] ?? [],      
    ];
}

json_ok($resultat);
