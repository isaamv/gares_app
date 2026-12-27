<?php
require_once __DIR__ . '/../coeur/init.php';

$annee = get_int('annee');
if ($annee === null) json_error('Paramètre annee requis');

$page   = max(1, get_int('page', 1));
$limite = min(100, max(1, get_int('limite', 20)));
$offset = ($page - 1) * $limite;                   

// Conditions : la liste grandit selon les filtres reçus
$where  = ['f.annee = :annee', 'f.voyageurs > 0'];
$params = [':annee' => $annee];

if (!empty($_GET['region'])) {
    $where[] = 'r.id_region = :region';
    $params[':region'] = (int)$_GET['region'];
}
if (!empty($_GET['departement'])) {
    $where[] = 'd.code_departement = :dep';                        
    $params[':dep'] = $_GET['departement'];
}
if (isset($_GET['segment']) && in_array($_GET['segment'], ['A', 'B', 'C'], true)) {
    $where[] = 'g.segment_drg = :seg';                      // colonne du segment dans gare
    $params[':seg'] = $_GET['segment'];
}
if (isset($_GET['idf']) && in_array($_GET['idf'], ['0', '1'], true)) {
    $where[] = 'g.en_dif = :idf';                      // colonne « en Île-de-France »
    $params[':idf'] = (int)$_GET['idf'];
}

$whereSql = 'WHERE ' . implode(' AND ', $where);

$from = 'FROM frequentation f
         JOIN gare g ON g.id = f.id_gare
         JOIN commune c ON c.code_insee = g.code_insee
         JOIN departement d ON d.code_departement = c.code_departement
         JOIN region r ON r.id_region = d.id_region';

// pagination
$stmt = $pdo->prepare("SELECT COUNT(*) $from $whereSql");
$stmt->execute($params);
$total = (int)$stmt->fetchColumn();

// tri 
$colonnes = ['voyageurs' => 'f.voyageurs', 'nom' => 'g.nom'];
$tri   = $colonnes[$_GET['tri'] ?? 'voyageurs'] ?? 'f.voyageurs';
$ordre = (($_GET['ordre'] ?? 'desc') === 'asc') ? 'ASC' : 'DESC';

// requête principale
$sql = "SELECT g.id, g.nom, d.nom_departement AS departement, r.nom_region AS region, f.voyageurs
        $from $whereSql
        ORDER BY $tri $ordre
        LIMIT :limite OFFSET :offset";

$stmt = $pdo->prepare($sql);
foreach ($params as $cle => $valeur) {
    $stmt->bindValue($cle, $valeur);
}
$stmt->bindValue(':limite', $limite, PDO::PARAM_INT);
$stmt->bindValue(':offset', $offset, PDO::PARAM_INT);   
$stmt->execute();

$resultats = cast_int($stmt->fetchAll(), ['id', 'voyageurs']);

// Rang de chaque gare dans la page 
foreach ($resultats as $i => &$r) {
    $r['rang'] = $offset + $i + 1;                
}
unset($r);

json_ok([
    'total'     => $total,
    'page'      => $page,
    'limite'    => $limite,
    'resultats' => $resultats,
]);
?>