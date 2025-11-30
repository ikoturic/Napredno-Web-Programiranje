<?php
$pdo = new PDO("mysql:host=localhost;dbname=testdb;charset=utf8", "root", "");

// 1. Dohvat svih tablica
$tables = $pdo->query("SHOW TABLES")->fetchAll(PDO::FETCH_COLUMN);

$backup = "";

foreach ($tables as $table) {
    $rows = $pdo->query("SELECT * FROM $table")->fetchAll(PDO::FETCH_ASSOC);
    foreach ($rows as $row) {
        $columns = array_keys($row);
        $values = array_map(function($v) use ($pdo){
            return $pdo->quote($v);
        }, array_values($row));

        $backup .= "INSERT INTO $table (" . implode(",", $columns) . ")\n"
                 . "VALUES (" . implode(",", $values) . ");\n";
    }
}

// 2. Spremanje u .txt datoteku
$file = "backup.txt";
file_put_contents($file, $backup);

// 3. Kompresija (ZIP)
$zip = new ZipArchive();
$zipName = "backup.zip";
if ($zip->open($zipName, ZipArchive::CREATE) === TRUE) {
    $zip->addFile($file);
    $zip->close();
}

echo "Backup napravljen i komprimiran.";
?>
