<?php
require_once __DIR__ . '/../coeur/init.php';

$id = get_int('id');
if ($id === null) json_error('Paramètre id requis');

//connexion ave la commande sql
$sql = 'SELECT g.id, g.nom, g.libelle_court, g.latitude, g.longitude,
               g.distance_paris_km, g.en_idf,
               c.nom_commune AS commune, d.nom_departement AS departement, r.nom_region AS region, s.libelle AS segment
        FROM gare g
        JOIN commune c ON c.code_insee = g.code_insee
        JOIN departement d ON d.code_departement = c.code_departement
        JOIN region r ON r.id_region = d.id_region
        JOIN segment s ON s.drg = g.segment_drg
        WHERE g.id = :id';

$stmt = $pdo->prepare($sql);
$stmt->execute([':id' => $id]);
$gare = $stmt->fetch();

if (!$gare) {
    json_error('Gare introuvable', 404 ); // code HTTP quand on ne trouve pas l'id
}


$gare['id'] = (int)$gare['id'];
$gare['latitude'] = (float)$gare['latitude'];
$gare['longitude'] = (float)$gare['longitude'];
$gare['distance_paris_km'] = (float)$gare['distance_paris_km'];
$gare['en_idf'] = (bool)$gare['en_idf'];

json_ok($gare);
?>