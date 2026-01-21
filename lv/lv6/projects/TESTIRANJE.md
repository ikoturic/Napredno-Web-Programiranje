# Upravljanje Projektima - Aplikacija sa autentikacijom

## Opis funkcionalnosti

Ova aplikacija omogućava:
1. **Registraciju i prijavu korisnika** - Korisnici se mogu registrirati i prijaviti u sustav
2. **Upravljanje projektima** - Voditelji projekata mogu kreirati, uređivati, arhivirati i brisati projekte
3. **Članstvo u projektima** - Voditelji mogu dodavati članove tima iz registriranih korisnika
4. **Različita prava pristupa**:
   - Voditelji mogu uređivati sve atribute projekta i upravljati članovima
   - Članovi mogu samo mijenjati "obavljeni poslovi"
5. **Arhiva projekata** - Svi arhivirani projekti su dostupni na odvojenoj stranici

## Što je napravljeno

### 1. Baza podataka i modeli

#### User model (`model/users.js`)
- Polja: `username`, `email`, `password` (hashiran sa bcrypt), `ime`, `prezime`, `createdAt`
- Automatsko hashiranje lozinke prije spremanja
- Metoda `comparePassword()` za provjeru lozinke

#### Project model (`model/projects.js`)
- Polja: `naziv`, `opis`, `cijena`, `obavljeniPoslovi`, `datumPocetka`, `datumZavrsetka`
- Novi atributi:
  - `voditelj` - referenca na User model (required)
  - `clanoviTima` - array referenci na User model
  - `arhiviran` - boolean (default: false)
  - `createdAt` - datum kreiranja

### 2. Autentikacija

#### Middleware (`middleware/auth.js`)
- `isLoggedIn` - provjerava je li korisnik prijavljen
- `isProjectLeader` - provjerava je li korisnik voditelj projekta
- `isProjectMember` - provjerava je li korisnik član ili voditelj projekta
- `setUserLocals` - dodaje korisničke podatke u lokalne varijable

#### Authentication routes (`routes/auth.js`)
- `GET /auth/register` - stranica za registraciju
- `POST /auth/register` - procesiranje registracije
- `GET /auth/login` - stranica za prijavu
- `POST /auth/login` - procesiranje prijave
- `GET /auth/logout` - odjava korisnika

### 3. Projekti - nove rute

#### Pregled projekata
- `GET /projects` - svi aktivni projekti (zahtijeva prijavu)
- `GET /projects/moji-projekti` - projekti gdje je korisnik voditelj
- `GET /projects/clan-projekata` - projekti gdje je korisnik član
- `GET /projects/arhiva` - svi arhivirani projekti gdje je korisnik bio voditelj ili član

#### Upravljanje projektima
- `POST /projects` - kreiranje projekta (automatski postavlja voditelja)
- `GET /projects/:id` - detalji projekta
- `GET /projects/:id/edit` - stranica za uređivanje (samo voditelj)
- `PUT /projects/:id/edit` - ažuriranje projekta (samo voditelj)
- `PUT /projects/:id/obavljeni-poslovi` - ažuriranje obavljenih poslova (članovi i voditelj)
- `PUT /projects/:id/arhiviraj` - arhiviranje projekta (samo voditelj)
- `DELETE /projects/:id/edit` - brisanje projekta (samo voditelj)

#### Upravljanje članovima
- `POST /projects/:id/members` - dodavanje člana iz liste korisnika (samo voditelj)
- `DELETE /projects/:id/members/:memberId` - uklanjanje člana (samo voditelj)

### 4. View-ovi

#### Autentikacija
- `views/auth/login.jade` - forma za prijavu
- `views/auth/register.jade` - forma za registraciju

#### Projekti
- `views/projects/index.jade` - lista svih aktivnih projekata
- `views/projects/moji-projekti.jade` - projekti gdje je korisnik voditelj
- `views/projects/clan-projekata.jade` - projekti gdje je korisnik član
- `views/projects/arhiva.jade` - arhivirani projekti
- `views/projects/show.jade` - detalji projekta (različit prikaz za voditelje i članove)
- `views/projects/edit.jade` - forma za uređivanje projekta i upravljanje članovima
- `views/projects/new.jade` - forma za kreiranje projekta

### 5. Konfiguracija

#### app.js
- Dodana podrška za sesije sa `express-session`
- Spremanje sesija u MongoDB sa `connect-mongo`
- Middleware za postavljanje korisničkih lokalnih varijabli
- Rute za autentikaciju

#### package.json
- Dodane dependencies: `express-session`, `bcrypt`, `connect-mongo`

## Kako testirati aplikaciju

### 1. Instalacija dependencies

```bash
cd projects
npm install
```

### 2. Pokretanje MongoDB

Provjerite je li MongoDB pokrenut:
```bash
# Windows - pokrenite MongoDB servis ili
mongod
```

### 3. Pokretanje aplikacije

```bash
npm start
```

Aplikacija će biti dostupna na: `http://localhost:3000`

### 4. Testiranje funkcionalnosti

#### A. Registracija i prijava

1. **Registracija prvog korisnika (npr. voditelj)**
   - Otvorite `http://localhost:3000`
   - Kliknite "Registriraj se"
   - Popunite formu:
     - Korisničko ime: `ivan123`
     - Email: `ivan@example.com`
     - Lozinka: `password123`
     - Ime: `Ivan`
     - Prezime: `Horvat`
   - Kliknite "Registriraj se"
   - Biti ćete automatski prijavljeni i preusmjereni na stranicu projekata

2. **Odjava i prijava**
   - Kliknite "Odjava" u navigaciji
   - Kliknite "Prijavi se"
   - Unesite korisničko ime i lozinku
   - Kliknite "Prijavi se"

3. **Registracija dodatnih korisnika (članovi tima)**
   - Odjavite se
   - Registrirajte još 2-3 korisnika koji će biti članovi projekata:
     - Korisnik 2: Ana Marić (`ana123`, `ana@example.com`)
     - Korisnik 3: Marko Kovač (`marko123`, `marko@example.com`)

#### B. Kreiranje projekata

1. **Kreiranje projekta kao voditelj**
   - Prijavite se kao prvi korisnik (Ivan)
   - Kliknite "Dodaj novi projekt"
   - Popunite formu:
     - Naziv: "Web aplikacija za e-trgovinu"
     - Opis: "Razvoj e-commerce platforme"
     - Cijena: 50000
     - Obavljeni poslovi: "Analiza zahtjeva završena"
     - Datum početka: odaberite datum
     - Datum završetka: odaberite budući datum
   - Kliknite "Submit"

2. **Kreiranje još projekata**
   - Kreirajte još 1-2 projekta s različitim podacima

#### C. Dodavanje članova tima

1. **Dodavanje članova na projekt**
   - Idite na "Moji projekti"
   - Kliknite "Uredi" na jednom projektu
   - U dijelu "Dodaj člana tima" odaberite Ana Marić iz padajuće liste
   - Kliknite "Dodaj člana"
   - Dodajte i Marka Kovača na isti način

2. **Provjera članova**
   - Kliknite na naziv projekta da vidite detalje
   - Trebali biste vidjeti tablicu s članovima tima

#### D. Testiranje prava pristupa

1. **Prijava kao član projekta**
   - Odjavite se
   - Prijavite se kao Ana (`ana123`)
   - Kliknite na "Projekti gdje sam član"
   - Trebali biste vidjeti projekt na koji ste dodani

2. **Uređivanje obavljenih poslova (samo članovi)**
   - Kliknite "Detalji" na projektu
   - Trebali biste vidjeti formu "Uredi obavljene poslove"
   - Upišite: "Dizajn sučelja u tijeku, izrađeno 5 mockupova"
   - Kliknite "Spremi"
   - Provjerite je li tekst ažuriran

3. **Pokušaj uređivanja projekta (zabranjen za članove)**
   - Kao Ana, pokušajte pristupiti `/projects/[ID]/edit`
   - Trebali biste dobiti poruku "Nemate ovlasti za ovu akciju"

4. **Prijava kao voditelj**
   - Odjavite se i prijavite kao Ivan
   - Idite na "Moji projekti"
   - Trebali biste vidjeti sve svoje projekte
   - Možete ih uređivati, arhivirati ili brisati

#### E. Testiranje arhive

1. **Arhiviranje projekta**
   - Kao voditelj (Ivan), idite na "Moji projekti"
   - Kliknite "Arhiviraj" na jednom projektu
   - Potvrdite akciju
   - Projekt više neće biti vidljiv u "Moji projekti"

2. **Pregled arhive**
   - Kliknite "Arhiva" u navigaciji
   - Trebali biste vidjeti arhivirani projekt
   - Status "Arhiviran" je jasno prikazan

3. **Arhiva za članove**
   - Odjavite se i prijavite kao Ana
   - Kliknite "Arhiva"
   - Ako je projekt na kojem je Ana bila članica arhiviran, trebala bi ga vidjeti

#### F. Testiranje različitih pogleda

1. **"Svi projekti"**
   - Prikazuje sve aktivne projekte u sustavu
   - Bilo koji prijavljeni korisnik može vidjeti sve projekte

2. **"Moji projekti"**
   - Prikazuje samo projekte gdje je korisnik voditelj
   - Opcije: Uredi, Arhiviraj, Obriši

3. **"Projekti gdje sam član"**
   - Prikazuje projekte gdje je korisnik dodan kao član tima
   - Opcija: Uredi obavljene poslove

4. **"Arhiva"**
   - Prikazuje sve arhivirane projekte gdje je korisnik bio voditelj ili član
   - Samo pregledavanje, bez mogućnosti uređivanja

#### G. Testiranje sigurnosti

1. **Pokušaj pristupa bez prijave**
   - Odjavite se
   - Pokušajte pristupiti `http://localhost:3000/projects`
   - Trebali biste biti preusmjereni na stranicu za prijavu

2. **Pokušaj brisanja tuđeg projekta**
   - Prijavite se kao Ana
   - Pronađite ID projekta koji je kreirao Ivan
   - Pokušajte poslati DELETE zahtjev
   - Trebali biste dobiti poruku o nedostatku ovlasti

## Struktura baze podataka

### Users kolekcija
```javascript
{
  _id: ObjectId,
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  ime: String,
  prezime: String,
  createdAt: Date
}
```

### Projects kolekcija
```javascript
{
  _id: ObjectId,
  naziv: String,
  opis: String,
  cijena: Number,
  obavljeniPoslovi: String,
  datumPocetka: Date,
  datumZavrsetka: Date,
  voditelj: ObjectId (ref: User),
  clanoviTima: [ObjectId] (ref: User),
  arhiviran: Boolean,
  createdAt: Date
}
```

## Napomene

- Lozinke su sigurno spremljene koristeći bcrypt hashing
- Sesije se čuvaju u MongoDB bazi
- Svi zaštićeni putevi zahtijevaju prijavu
- Različita prava pristupa za voditelje i članove projekata
- Voditelji mogu upravljati svim aspektima svojih projekata
- Članovi mogu samo mijenjati obavljene poslove na projektima gdje su članovi

## Mogućnosti proširenja

1. Slanje emailova za obavijesti
2. Export projekata u PDF
3. Dodavanje komentara na projekte
4. Timski chat za svaki projekt
5. Dashboard sa statistikama
6. Kalendar i deadlines
7. Upload dokumenata vezanih za projekt
