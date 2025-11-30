<?php
// Učitaj XML
$xml = simplexml_load_file("LV2.xml") or die("Ne mogu učitati XML.");

// Stil (da ne moraš raditi CSS posebno)
echo "
<style>
body { font-family: Arial; background:#f4f4f4; padding:20px; }
.grid { 
    display:grid; 
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); 
    gap:20px; 
}
.card {
    background:white;
    padding:15px;
    border-radius:10px;
    box-shadow:0 2px 5px rgba(0,0,0,0.2);
}
.card img {
    border-radius:5px;
    margin-bottom:10px;
}
.card h2 {
    margin:5px 0;
    font-size:20px;
}
.card p {
    font-size:14px;
}
.email {
    font-weight:bold;
    color:#0077cc;
}
</style>
";

echo "<h1>Popis osoba iz XML datoteke</h1>";
echo "<div class='grid'>";

foreach ($xml->record as $osoba) {
    echo "<div class='card'>";
    echo "<img src='". $osoba->slika ."' alt='Slika'>";
    echo "<h2>". $osoba->ime ." ". $osoba->prezime ."</h2>";
    echo "<div class='email'>". $osoba->email ."</div>";
    echo "<p><strong>Spol:</strong> ". $osoba->spol ."</p>";
    echo "<p>". $osoba->zivotopis ."</p>";
    echo "</div>";
}

echo "</div>";
?>
