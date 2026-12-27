<?php
require_once __DIR__ . '/../coeur/init.php';

$annee = get_int('annee');
if ($annee === null) {
    $annee = (int)$pdo->query('SELECT MAX(annee) FROM annee')->fetchColumn();
}

// 1. Chiffres clés 
$stmt = $pdo->prepare('SELECT SUM(voyageurs) FROM frequentation WHERE annee = :annee');
$stmt->execute([':annee' => $annee]);
$total = (int)$stmt->fetchColumn();

$stmt->execute([':annee' => $annee - 1]);
$totalPrecedent = (int)$stmt->fetchColumn();

$variation = $totalPrecedent > 0 ? round(($total - $totalPrecedent) / $totalPrecedent * 100, 1) : null;

//2. Évolution du total, année par année
$evolution = $pdo->query('SELECT annee, SUM(voyageurs) AS voyageurs
                          FROM frequentation
                          GROUP BY annee
                          ORDER BY annee')->fetchAll();
$evolution = cast_int($evolution, ['annee', 'voyageurs']);

//Top 10 des gares de l'année 
$stmt = $pdo->prepare('SELECT g.id, g.nom, f.voyageurs
                       FROM frequentation f
                       JOIN gare g ON g.id = f.id_gare
                       WHERE f.annee = :annee
                       ORDER BY f.voyageurs DESC      -- du plus grand au plus petit
                       LIMIT 10');
$stmt->execute([':annee' => $annee]);
$top10 = cast_int($stmt->fetchAll(), ['id', 'voyageurs']);

// Répartition par segment
$stmt = $pdo->prepare('SELECT s.libelle, SUM(f.voyageurs) AS voyageurs
                       FROM frequentation f
                       JOIN gare g    ON g.id = f.id_gare
                       JOIN segment s ON s.drg = g.segment_drg
                       WHERE f.annee = :annee
                       GROUP BY s.drg, s.libelle
                       ORDER BY s.drg');
$stmt->execute([':annee' => $annee]);
$segments = cast_int($stmt->fetchAll(), ['voyageurs']);

// Répartition par région 
$stmt = $pdo->prepare('SELECT r.nom_region AS region, SUM(f.voyageurs) AS voyageurs
                       FROM frequentation f
                       JOIN gare g        ON g.id = f.id_gare
                       JOIN commune c     ON c.code_insee = g.code_insee
                       JOIN departement d ON d.code_departement = c.code_departement
                       JOIN region r      ON r.id_region = d.id_region
                       WHERE f.annee = :annee
                       GROUP BY r.id_region, r.nom_region
                       ORDER BY voyageurs DESC');
$stmt->execute([':annee' => $annee]);
$regions = cast_int($stmt->fetchAll(), ['voyageurs']);

//Île-de-France
$stmt = $pdo->prepare('SELECT g.en_idf AS idf, SUM(f.voyageurs) AS voyageurs
                       FROM frequentation f
                       JOIN gare g ON g.id = f.id_gare
                       WHERE f.annee = :annee
                       GROUP BY g.en_idf');
$stmt->execute([':annee' => $annee]);
$idf = cast_int($stmt->fetchAll(), ['idf', 'voyageurs']);

json_ok([
    'annee'     => $annee,
    'kpis'      => ['total' => $total, 'total_precedent' => $totalPrecedent, 'variation' => $variation],
    'evolution' => $evolution,
    'top10'     => $top10,
    'segments'  => $segments,
    'regions'   => $regions,
    'idf'       => $idf,
]);
?>