# BRZI VODIČ ZA POKRETANJE I TESTIRANJE

## 1. INSTALACIJA (samo prvi put)

```bash
cd "c:\Users\PC\Desktop\2. godina DRC\Napredno-Web-Programiranje\lv\lv6\projects"
npm install
```

## 2. POKRETANJE

### Pokreni MongoDB (u jednom terminalu):
```bash
mongod
```

### Pokreni aplikaciju (u drugom terminalu):
```bash
cd "c:\Users\PC\Desktop\2. godina DRC\Napredno-Web-Programiranje\lv\lv6\projects"
npm start
```

### Otvori browser:
```
http://localhost:3000
```

## 3. BRZO TESTIRANJE (korak po korak)

### Korak 1: Registracija prvog korisnika (Voditelj)
1. Otvori `http://localhost:3000`
2. Bit ćeš preusmjeren na login stranicu
3. Klikni "Registriraj se"
4. Popuni:
   - Korisničko ime: `ivan`
   - Email: `ivan@example.com`
   - Lozinka: `test123`
   - Ime: `Ivan`
   - Prezime: `Horvat`
5. Klikni "Registriraj se"
6. **✓ Automatski si prijavljen**

### Korak 2: Kreiraj projekt
1. Klikni "Dodaj novi projekt" (ili idi na `/projects/new`)
2. Popuni:
   - Naziv: `Web Shop`
   - Opis: `E-commerce platforma za prodaju proizvoda`
   - Cijena: `50000`
   - Obavljeni poslovi: `Analiza zahtjeva završena`
   - Datum početka: odaberi današnji datum
   - Datum završetka: odaberi datum za mjesec dana
3. Klikni "Submit"
4. **✓ Projekt je kreiran i ti si voditelj**

### Korak 3: Registracija člana tima
1. Klikni "Odjava" u navigaciji
2. Klikni "Registriraj se"
3. Popuni:
   - Korisničko ime: `ana`
   - Email: `ana@example.com`
   - Lozinka: `test123`
   - Ime: `Ana`
   - Prezime: `Marić`
4. Klikni "Registriraj se"
5. **✓ Ana je registrirana**

### Korak 4: Dodaj člana na projekt
1. Odjavi se (ako si prijavljen kao Ana)
2. Prijavi se kao `ivan` (lozinka: `test123`)
3. Klikni "Moji projekti" u navigaciji
4. Klikni "Uredi" na projektu "Web Shop"
5. U sekciji "Dodaj člana tima" odaberi "Ana Marić"
6. Klikni "Dodaj člana"
7. **✓ Ana je dodana kao član**

### Korak 5: Testiraj ovlaštenja člana
1. Odjavi se
2. Prijavi se kao `ana` (lozinka: `test123`)
3. Klikni "Projekti gdje sam član"
4. Trebala bi vidjeti "Web Shop"
5. Klikni "Uredi obavljene poslove"
6. Dodaj tekst: `Dizajn sučelja u tijeku - izrađeno 5 stranica`
7. Klikni "Spremi"
8. **✓ Ana može uređivati samo obavljene poslove**

### Korak 6: Provjeri što Ana NE može
1. Dok si prijavljen kao Ana
2. Idi na `http://localhost:3000/projects/[ID_PROJEKTA]/edit`
   (Zamijeni [ID_PROJEKTA] sa stvarnim ID-em iz URL-a)
3. **✓ Trebala bi dobiti grešku "Nemate ovlasti za ovu akciju"**

### Korak 7: Arhiviraj projekt
1. Odjavi se i prijavi kao `ivan`
2. Idi na "Moji projekti"
3. Klikni "Arhiviraj" pokraj projekta
4. Potvrdi akciju
5. **✓ Projekt više nije u "Moji projekti"**

### Korak 8: Provjeri arhivu
1. Klikni "Arhiva" u navigaciji
2. **✓ Trebao bi vidjeti arhivirani projekt**
3. Odjavi se i prijavi kao `ana`
4. Klikni "Arhiva"
5. **✓ Ana također vidi arhivirani projekt jer je bila član**

## 4. ŠTO SVE MOŽEŠ TESTIRATI

### Navigacija (za prijavljene korisnike):
- **Svi projekti** - vidi sve aktivne projekte
- **Moji projekti** - vidi projekte gdje si voditelj
- **Član projekata** - vidi projekte gdje si član
- **Arhiva** - vidi sve arhivirane projekte

### Akcije VODITELJA projekta:
✓ Kreiranje novog projekta
✓ Uređivanje svih podataka projekta
✓ Dodavanje članova tima
✓ Uklanjanje članova tima
✓ Arhiviranje projekta
✓ Brisanje projekta

### Akcije ČLANA projekta:
✓ Pregledavanje projekta
✓ Uređivanje samo "obavljenih poslova"
✗ NE može uređivati ostale podatke
✗ NE može dodavati/uklanjati članove
✗ NE može arhivirati projekt

## 5. DODATNO TESTIRANJE

### Test više članova:
1. Registriraj još korisnika (npr. `marko`, `petra`)
2. Dodaj ih na različite projekte
3. Provjeri da svaki vidi samo svoje projekte u "Član projekata"

### Test više projekata:
1. Kreiraj 3-4 projekta
2. Dodaj različite članove na različite projekte
3. Provjeri filtriranje na svim stranicama

### Test arhive:
1. Arhiviraj nekoliko projekata
2. Provjeri da se ne prikazuju u "Moji projekti"
3. Provjeri da su vidljivi u "Arhiva"

## 6. ČESTA PITANJA

**Q: Kako resetirati bazu podataka?**
A: Otvori MongoDB shell:
```bash
mongo
use projects
db.dropDatabase()
```

**Q: Zaboravio sam lozinku?**
A: Trenutno nema "zaboravljena lozinka" funkcionalnosti. Koristi MongoDB compass ili shell da resetiraš korisnika.

**Q: Kako dodati više članova odjednom?**
A: Trenutno se članovi dodaju jedan po jedan kroz edit stranicu projekta.

**Q: Mogu li ponovno aktivirati arhivirani projekt?**
A: Trenutno ne, ali možeš dodati tu funkcionalnost u budućnosti.

## 7. PROBLEMI I RJEŠENJA

**Problem: "Cannot GET /"**
Rješenje: Aplikacija radi, idi na http://localhost:3000/auth/login

**Problem: "MongoError: connect ECONNREFUSED"**
Rješenje: MongoDB nije pokrenut. Pokreni `mongod` u drugom terminalu.

**Problem: "bcrypt Error: data and salt arguments required"**
Rješenje: Baza možda ima stare podatke. Obriši bazu i ponovo registriraj korisnike.

**Problem: "Session store error"**
Rješenje: Provjeri je li MongoDB pokrenut i dostupan na `localhost:27017`

## 8. KORISNI LINKOVI ZA TESTIRANJE

- Login: http://localhost:3000/auth/login
- Registracija: http://localhost:3000/auth/register
- Svi projekti: http://localhost:3000/projects
- Moji projekti: http://localhost:3000/projects/moji-projekti
- Član projekata: http://localhost:3000/projects/clan-projekata
- Arhiva: http://localhost:3000/projects/arhiva
- Novi projekt: http://localhost:3000/projects/new

## 9. NAPOMENE

- Lozinke su sigurno hashirane sa bcrypt
- Sesije se čuvaju u MongoDB bazi
- Svi zaštićeni putevi zahtijevaju prijavu
- Različita prava pristupa za voditelje i članove
- Korisnici mogu biti voditelji neograničenog broja projekata
- Korisnici mogu biti članovi neograničenog broja projekata
- Projekt može imati samo jednog voditelja
- Projekt može imati neograničen broj članova

---

Pročitaj detaljnije upute u **TESTIRANJE.md** fajlu!
