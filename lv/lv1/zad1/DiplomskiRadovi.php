<?php
require_once 'iRadovi.php';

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
        // primjer — spremanje u datoteku
        $data = "{$this->naziv_rada}\n{$this->tekst_rada}\n{$this->link_rada}\n{$this->oib_tvrtke}\n\n";
        file_put_contents("radovi.txt", $data, FILE_APPEND);
    }

    public function read() {
        return "Naziv: {$this->naziv_rada}\nOIB: {$this->oib_tvrtke}\nLink: {$this->link_rada}\n";
    }
}
?>
