<?php
if ($_FILES['file']['error'] === 0) {

    $key = "tajni_kljuc_123";  
    $iv = openssl_random_pseudo_bytes(16);

    $data = file_get_contents($_FILES['file']['tmp_name']);

    // Enkripcija
    $encrypted = openssl_encrypt($data, "AES-256-CBC", $key, OPENSSL_RAW_DATA, $iv);

    // Spremamo IV + enkriptirani sadržaj u jednu datoteku
    $final = $iv . $encrypted;

    $name = "uploads/" . basename($_FILES['file']['name']) . ".enc";
    file_put_contents($name, $final);

    echo "Datoteka uspješno kriptirana i uploadana.";
}
?>
