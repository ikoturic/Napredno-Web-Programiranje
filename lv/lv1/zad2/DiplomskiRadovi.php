<?php
require_once 'iRadovi.php';
require_once 'db.php'; // spajanje na bazu

class DiplomskiRadovi implements iRadovi {
    public $naziv_rada;
    public $tekst_rada;
    public $link_rada;
    public $oib_tvrtke;

    public function create($naziv_rada, $tekst_rada, $link_rada, $oib_tvrtke) {
        $this->naziv_rada = $naziv_rada;
        $this->tekst_rada = $tekst_rada;
        $this->link_rada = $link_rada;
        $this->oib_tvrtke = $oib_tvrtke;
    }

    public function save() {
        global $conn;
        $stmt = $conn->prepare("INSERT INTO diplomski_radovi (naziv_rada, tekst_rada, link_rada, oib_tvrtke) VALUES (?, ?, ?, ?)");
        $stmt->bind_param("ssss", $this->naziv_rada, $this->tekst_rada, $this->link_rada, $this->oib_tvrtke);
        $stmt->execute();
        $stmt->close();
    }

    public function read() {
        global $conn;
        $result = $conn->query("SELECT * FROM diplomski_radovi");
        $radovi = [];
        while ($row = $result->fetch_assoc()) {
            $radovi[] = $row;
        }
        return $radovi;
    }
}
?>
