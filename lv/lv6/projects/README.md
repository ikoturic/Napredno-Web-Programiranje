## Instalacija

### Preduvjeti
- Instalirana MongoDB baza podataka (mora biti pokrenuta)
- Instaliran Node.js i npm

### Koraci za instalaciju

1. Instalirajte potrebne module:
```bash
npm install
```

2. Pokrenite MongoDB bazu podataka (ako već nije pokrenuta):
```bash
mongod
```

3. Pokrenite aplikaciju:
```bash
npm start
```

4. U pregledniku otvorite:
```
http://127.0.0.1:3000
```

## Upotreba

### Početna stranica
- Aplikacija pri pokretanju otvara stranicu dobrodošlice na adresi `http://127.0.0.1:3000`
- Odaberite "Pregledaj sve projekte" za pregled svih projekata

### CRUD operacije sa projektima

#### Dodavanje projekta
- Pristupite na `http://127.0.0.1:3000/projects/new`
- Ispunite formu sa sljedećim podacima:
  - **Naziv projekta** (obavezno)
  - **Opis projekta**
  - **Cijena projekta** (u eurima)
  - **Obavljeni poslovi**
  - **Datum početka**
  - **Datum završetka**

#### Pregled svih projekata
- Pristupite na `http://127.0.0.1:3000/projects`
- Vidjet ćete tablicu sa svim projektima i opcijama za:
  - **Detalji** - prikaz svih informacija o projektu
  - **Uredi** - uređivanje podataka projekta
  - **Obriši** - brisanje projekta

#### Detalji projekta
- Kliknite na "Detalji" kod željenog projekta
- Vidjet ćete sve informacije o projektu
- Lista članova projektnog tima (ako postoje)
- Mogućnost dodavanja novih članova tima

#### Uređivanje projekta
- Kliknite na "Uredi" kod željenog projekta
- Izmjenite podatke i kliknite "Spremi promjene"

#### Brisanje projekta
- Kliknite na "Obriši" kod željenog projekta
- Potvrdite brisanje

### Upravljanje članovima projektnog tima

#### Dodavanje člana tima
- Otvorite detalje projekta
- Ispunite formu "Dodaj novog člana tima" sa:
  - **Ime** (obavezno)
  - **Prezime** (obavezno)
  - **Uloga** (npr. Developer, Designer)
  - **Email**
- Kliknite "Dodaj člana"

#### Uklanjanje člana tima
- U tablici članova tima kliknite "Ukloni" kod željenog člana
- Potvrdite uklanjanje

## Struktura projekta

```
projects/
├── app.js              # Glavna aplikacijska datoteka
├── package.json        # Konfiguracijska datoteka sa zavisnostima
├── bin/
│   └── www            # Skripta za pokretanje servera
├── model/
│   ├── db.js          # MongoDB konekcija
│   └── projects.js    # Schema za projekte
├── routes/
│   ├── index.js       # Glavna ruta
│   └── projects.js    # Rute za CRUD operacije sa projektima
├── views/
│   ├── layout.jade    # Glavni template
│   ├── index.jade     # Početna stranica
│   ├── error.jade     # Stranica za greške
│   └── projects/
│       ├── index.jade # Lista svih projekata
│       ├── new.jade   # Forma za novi projekt
│       ├── show.jade  # Detalji projekta
│       └── edit.jade  # Forma za uređivanje projekta
└── public/
    └── stylesheets/
        └── style.css  # Stilovi

```

## Model projekta

Svaki projekt ima sljedeće atribute:
- `naziv` - naziv projekta (String)
- `opis` - opis projekta (String)
- `cijena` - cijena projekta (Number)
- `obavljeniPoslovi` - opis obavljenih poslova (String)
- `datumPocetka` - datum početka projekta (Date)
- `datumZavrsetka` - datum završetka projekta (Date)
- `clanoviTima` - niz članova projektnog tima (Array)

### Član tima
Svaki član tima ima:
- `ime` - ime člana (String)
- `prezime` - prezime člana (String)
- `uloga` - uloga u timu (String)
- `email` - email adresa (String)

## Napomene

- Aplikacija koristi MongoDB bazu podataka "projects"
- View engine je Jade (sada poznat kao Pug)
- Koristi se method-override middleware za PUT i DELETE HTTP metode preko formi
- Aplikacija podržava JSON odgovore ako se šalje `Accept: application/json` u zaglavlju zahtjeva
