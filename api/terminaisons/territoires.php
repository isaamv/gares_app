<?php
require_once __DIR__ . '/../coeur/init.php';

//pas besoin de $pdo->prepare()
$regions = $pdo->query('SELECT id_region, nom_region FROM region ORDER BY nom_region')->fetchAll();

$departements = $pdo->query('SELECT code_departement, nom_departement, id_region FROM departement ORDER BY code_departement')->fetchAll();

$segments = $pdo->query('SELECT drg, libelle AS code, libelle FROM segment ORDER BY drg')->fetchAll();

// Pour chaque région, on ajoute la liste de ses départements
$resultat = [];
foreach ($regions as $r) {
    $deps = [];
    foreach ($departements as $d) {
        if ($d['id_region'] == $r['id_region']) {          
            $deps[] = ['code' => $d['code_departement'], 'nom' => $d['nom_departement']];
        }
    }
    $resultat[] = [
        'id'=> (int)$r['id_region'],
        'nom'=> $r['nom_region'],
        'departements'=> $deps,
    ];
}

json_ok(['regions' => $resultat, 'segments' => $segments]);   
?>