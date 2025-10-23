<?php
require_once 'DiplomskiRadovi.php';

// primjer dodavanja jednog rada
$rad = new DiplomskiRadovi();
$rad->create(
    "Primjer rada",
    "Ovo je tekst rada",
    "https://linktorada.com",
    "12345678901"
);
$rad->save();

// dohvat svih radova
$radovi = $rad->read();
foreach ($radovi as $r) {
    echo "ID: {$r['id']}\n";
    echo "Naziv: {$r['naziv_rada']}\n";
    echo "Tekst: {$r['tekst_rada']}\n";
    echo "Link: {$r['link_rada']}\n";
    echo "OIB: {$r['oib_tvrtke']}\n";
    echo "------------------------\n";
}
?>
