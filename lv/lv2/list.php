<?php
$key = "tajni_kljuc_123";

$files = glob("uploads/*.enc");

foreach ($files as $file) {

    $content = file_get_contents($file);

    $iv = substr($content, 0, 16);
    $encrypted = substr($content, 16);

    $decoded = openssl_decrypt($encrypted, "AES-256-CBC", $key, OPENSSL_RAW_DATA, $iv);

    $output = "decrypted/" . basename($file, ".enc");
    file_put_contents($output, $decoded);

    echo "<a href='$output' download>" . basename($output) . "</a><br>";
}
?>
