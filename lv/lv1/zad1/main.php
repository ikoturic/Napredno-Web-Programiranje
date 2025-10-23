<?php
require_once 'DiplomskiRadovi.php';

// Petlja kroz stranice 2 do 6
for ($page = 2; $page <= 6; $page++) {
    $url = "https://stup.ferit.hr/index.php/zavrsni-radovi/page/$page/";
    $html = file_get_contents($url); // ili koristi cURL ako želiš više kontrole

    // Parsiranje HTML-a pomoću regexa (jednostavnije rješenje za primjer)
    preg_match_all('/<img.*?src="(.*?)".*?>/i', $html, $matches);
    preg_match_all('/<a href="(.*?)">(.*?)<\/a>/i', $html, $links);

    $numItems = min(count($matches[1]), count($links[1]));
    for ($i = 0; $i < $numItems; $i++) {
        $oib = preg_replace('/\D/', '', $matches[1][$i]); // izvuci samo brojeve iz URL-a slike
        $link = $links[1][$i];
        $naziv = strip_tags($links[2][$i]);

        // Dohvati tekst rada sa pojedinačne stranice
        $tekst_html = file_get_contents($link);
        preg_match('/<p>(.*?)<\/p>/', $tekst_html, $tekst_match);
        $tekst = $tekst_match[1] ?? "Nema opisa";

        // Kreiraj i spremi objekt
        $rad = new DiplomskiRadovi();
        $rad->create($naziv, $tekst, $link, $oib);
        $rad->save();

        echo $rad->read();
        echo "----------------------------\n";
    }
}
?>
