<?php
$servername = "localhost";
$username = "root"; // promijeni ako koristiš drugi user
$password = "";     // lozinka MySQL-a, ako imaš
$dbname = "radovi";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Neuspješno spajanje na bazu: " . $conn->connect_error);
} else {
    echo "Uspješno spojeno na bazu radovi!";
}
?>
