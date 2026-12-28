| Câmp | Detalii |
|---|---|
| **Data ultimei actualizări** | 28 decembrie 2026 |

## 1. Informații generale

- **Numele aplicației**: Breakup Reset
- **Operatorul de date**: CommunicateIT Agnieszka Twardosz, os. Piastów 5/41, 31-623 Kraków, NIP: 9512512357
- **E-mail de contact**: athomelabs.studio@gmail.com

Operatorul este operatorul datelor dumneavoastră cu caracter personal în ceea ce privește datele pe care le furnizați voluntar în aplicație sau care sunt prelucrate în timpul utilizării aplicației.

Dacă Operatorul desemnează un responsabil cu protecția datelor (DPO), datele de contact ale DPO vor fi indicate într-o actualizare a prezentei politici. La data indicată în antetul documentului, contactul în chestiuni privind datele cu caracter personal se face prin adresa de e-mail indicată mai sus.

Pe site-ul nostru web, PostHog înregistrează vizualizările de pagină, clicurile și viteza de încărcare, fără cookie-uri. Dacă acceptați cookie-urile de analiză, acesta înregistrează și vizita dumneavoastră, inclusiv derularea și ceea ce se afișa pe ecran. Cookie-urile de pe site-ul nostru sunt descrise în [politica privind cookie-urile](https://athomelabs.eu/cookies/).

---

## 2. Ce date prelucrăm (pe scurt)

Mai jos descriem categoriile de date și locul în care sunt stocate în mod obișnuit (**pe server** sau **local, pe dispozitiv**). În funcție de funcțiile pe care le utilizați, este posibil ca unele categorii să nu vă privească.

### 2.1 Date de cont și de autentificare

- adresa de e-mail
- date de autentificare (parola într-o formă care nu este în clar; furnizorul de autentificare o păstrează în formă criptată/hash)
- date privind autentificările/sesiunile (de ex. marcaje temporale; în jurnalele de sistem pot apărea și informații tehnice precum adresa IP și user agent)
- dacă folosiți autentificarea externă (de ex. Google sau Apple, adică Sign in with Apple): identificatorii și datele de profil transmise de furnizorul de autentificare prin OAuth

**Unde le stocăm**: pe server (Supabase Auth).

### 2.2 Datele de profil din aplicație și setările

În funcție de ceea ce completați în aplicație, acestea pot include, între altele:

- numele sau pseudonimul afișat în aplicație (dacă îl indicați)
- limba, fusul orar
- (opțional) genul dumneavoastră (`user_gender`: `man`, `woman`, `non_binary` sau `not_given`, dacă săriți peste întrebare) și genul persoanei din fosta relație (`ex_gender`). Ambele valori sunt salvate în cont pentru a personaliza formulările din aplicație. Începând cu versiunea 1.1.1, `user_gender`, inclusiv `not_given`, este trimis și către PostHog ca proprietate a persoanei (a se vedea punctul 2.7). `ex_gender` servește exclusiv la personalizarea formulărilor. Nu este trimis către PostHog și nici către vreun alt instrument de analiză.

**Unde le stocăm**: pe server (profilul și setările) și parțial local (cache al setărilor/stărilor).

### 2.3 Date privind progresul în program

- puncte, serii de zile, datele activității și ale zilelor finalizate
- provocările finalizate
- informația dacă testul a fost completat, precum și rezultatul/tipul (de ex. tipul de personalitate și componentele rezultatului) `personality_type` este și o proprietate a persoanei în profilul dumneavoastră PostHog (a se vedea punctul 2.7).

**Unde le stocăm**: pe server (progresul și rezultatul testului) și parțial local (cache al progresului/rezultatului).

### 2.3A Istoricul check-in-ului zilnic al emoțiilor (local)

- eticheta emoției alese în check-in-ul zilnic (de ex. sad, numb, okay)
- marcaje temporale și identificatori ai zilelor, folosiți pentru a afișa istoricul dumneavoastră în aplicație

**Unde le stocăm**: local, pe dispozitivul dumneavoastră (AsyncStorage). Acest istoric servește la afișarea ultimelor dumneavoastră zile în aplicație și nu trebuie să fie salvat în contul dumneavoastră din backend.

### 2.4 Conținut sensibil / conținut introdus de utilizator (dacă folosiți aceste funcții)

Aplicația poate stoca conținutul pe care îl introduceți, în special:

- notițe la provocările finalizate (câmpul „notes”)
- însemnări în jurnal/reflecții (pot fi stocate local pe dispozitiv, în funcție de funcție)
- fotografii (de la cameră sau din biblioteca foto) și înregistrări vocale (de la microfon) adăugate în jurnal

Însemnările de acest tip pot conține date sensibile în sens comun (de ex. descrierea unei relații, emoții). Nu vă încurajăm să introduceți date pe care nu doriți să le păstrați.

**Unde le stocăm**: notițele la provocări sunt stocate exclusiv local pe dispozitiv și criptate pe dispozitiv (nu se află pe server); jurnalul/reflecțiile pot fi stocate local pe dispozitiv (în funcție de funcție), iar însemnările text din jurnal sunt criptate pe dispozitiv; fotografiile și înregistrările vocale sunt salvate exclusiv local pe dispozitiv și nu sunt trimise pe server.

**Atenție**: fotografiile și înregistrările există doar pe dispozitiv. Nu pot fi recuperate dacă pierdeți telefonul sau îl resetați.

### 2.5 Notificări

Dacă activați notificările, prelucrăm:

- tokenul de notificări push al dispozitivului (Expo push token)
- setările și preferințele de notificare (activare/dezactivare, tipuri, ora, fusul orar)

**Unde le stocăm**: pe server (tokenul și preferințele) și local pe dispozitiv (notificările programate local).

### 2.6 (Opțional) Date privind pașii / mișcarea (recunoașterea unei plimbări)

Dacă activați funcția de **recunoaștere blândă a mișcării** (de ex. un mesaj de tipul „Azi ai făcut o plimbare. Contează.”), aplicația poate citi **numărul de pași de pe dispozitiv** (Motion & Fitness / Activity Recognition) pentru:

- **a recunoaște mișcarea o singură dată (o dată pe zi)** în aplicație,
- **(opțional) a marca automat** drept finalizată o provocare legată de plimbare/mișcare, dacă aplicația detectează că ați mers deja pe jos în ziua respectivă.

**Ce stocăm mai exact**:

- preferințele acestei funcții (activare/dezactivare, modul de livrare: pop-up/push),
- **un indicator „recunoașterea mișcării a fost deja afișată astăzi”** (așa-numitul *once-per-day gating*),
- (opțional) un indicator „aplicarea automată la provocări a fost deja efectuată astăzi”.

**Nu creăm** în aplicație un „panou de fitness” și, ca regulă, **nu salvăm istoricul pașilor** în contul dumneavoastră din backend în cadrul acestei funcții.

**Unde le stocăm**: local pe dispozitiv (AsyncStorage). Datele despre pași sunt folosite pentru a calcula semnalul „mișcare astăzi” și nu trebuie trimise pe server.

### 2.7 Date analitice (privind produsul)

Aplicația poate colecta date analitice despre utilizarea aplicației (de ex. evenimente, proprietăți ale evenimentelor, versiunea aplicației, platforma, limba, numărul de zile de la instalare), în scopul dezvoltării produsului și al îmbunătățirii funcționării aplicației. Folosim în acest scop PostHog (detalii mai jos).

Începând cu versiunea 1.1.1, PostHog păstrează și un profil al dumneavoastră, asociat unui identificator pseudonim al dispozitivului, iar după autentificare și identificatorului de utilizator. Aplicația setează în acest profil următoarele proprietăți ale persoanei și nu le atașează evenimentelor individuale:

- `user_gender` (`man`, `woman`, `non_binary` sau `not_given`, dacă săriți peste întrebare). Folosim această valoare pentru a înțelege, în linii mari, cine este publicul nostru, atunci când luăm decizii privind produsul și conținutul. Nu o folosim pentru a vă oferi un sprijin diferit de cel oferit altor persoane.
- `personality_type` (rezultatul testului)

`ex_gender` nu este o proprietate a persoanei în PostHog.

În analiză putem include **semnale de utilizare care nu permit identificarea** ca proprietăți ale evenimentelor (de ex. eticheta emoției alese în check-in, precum „sad” sau „anxious”). **Nu trimitem** către instrumentele de analiză **conținutul jurnalului** și nici alt conținut introdus în câmpurile de text.

După ștergerea contului, aplicația poate trimite un singur eveniment anonim PostHog (`account_delete_reason`), care conține exclusiv identificatorul motivului ales, versiunea aplicației și limba interfeței. Nu conține identificatorul de utilizator, adresa de e-mail sau identificatorul dispozitivului. Evenimentul folosește un identificator aleatoriu de unică folosință și nu creează un profil al persoanei. Întrebarea este opțională (o singură atingere, fără câmp de text). Aplicația resetează analiza pe dispozitiv. Nu șterge profilul persoanei deja salvat în PostHog (a se vedea punctul 7).

**Unde le prelucrăm**: la furnizorul de analiză (PostHog).

### 2.8 Achiziții (sprijin voluntar pentru aplicație)

Dacă efectuați achiziția „Support the App”, prelucrăm informații despre dreptul de acces (entitlement) și statutul de susținător prin RevenueCat și prin magazinele platformelor (Apple App Store / Google Play).

**Unde le prelucrăm**: la furnizorul de plăți/abonamente (RevenueCat) și în magazinele platformelor; aplicația poate păstra local în cache statutul de susținător.

---

## 3. Scopurile prelucrării

Prelucrăm datele în următoarele scopuri:

- **crearea și administrarea contului** (înregistrare, autentificare, resetarea parolei, gestionarea sesiunii)
- **furnizarea funcțiilor aplicației** (progres, test, personalizarea conținutului, preferințe)
- **notificări** (dacă le activați): mementouri și mesaje despre progres/realizări
- **analiza produsului**: înțelegerea modului în care funcționează aplicația și îmbunătățirea calității (PostHog)
- **diagnosticarea erorilor și stabilitatea aplicației**: rapoarte de eroare (Sentry)
- **gestionarea sprijinului financiar pentru aplicație** (dacă îl folosiți): verificarea drepturilor de acces și a statutului de susținător (RevenueCat)
- **marketing / newsletter**: numai dacă **vă dați consimțământul (opt-in)** și numai în măsura în care funcția respectivă este activă

---

## 3A. Temeiurile juridice ale prelucrării (art. 6 RGPD)

În funcție de scop, prelucrăm datele în temeiul:

- **art. 6 alin. (1) lit. (b) RGPD (contract / prestarea serviciului)**:
  - crearea și administrarea contului
  - furnizarea funcțiilor aplicației (progres, test, personalizare în cadrul funcționării aplicației)
  - notificări, dacă rezultă din setările și funcționarea aplicației (activarea notificărilor pe dispozitiv fiind însă voluntară)
- **art. 6 alin. (1) lit. (f) RGPD (interesul legitim al Operatorului)**:
  - asigurarea securității, prevenirea abuzurilor, diagnosticarea erorilor (inclusiv rapoartele de eroare din Sentry), întreținerea infrastructurii și constatarea/apărarea drepturilor în justiție
  - analiza produsului în vederea menținerii și îmbunătățirii aplicației, inclusiv proprietățile persoanei din PostHog `user_gender` și `personality_type` (a se vedea punctul 2.7). Interesul nostru legitim constă în înțelegerea generală a componenței publicului atunci când luăm decizii privind produsul și conținutul, precum și în înțelegerea modului în care este utilizată aplicația. Nu folosim `user_gender` pentru a oferi un sprijin diferit anumitor persoane. Vă puteți opune în orice moment acestei prelucrări, din motive legate de situația dumneavoastră particulară, contactând Operatorul (punctul 8.1).
- **art. 6 alin. (1) lit. (a) RGPD (consimțământ)**:
  - marketing/newsletter (dacă este activ), exclusiv după consimțământul dumneavoastră voluntar (opt-in)

Dacă prelucrarea se bazează pe consimțământ, îl puteți retrage în orice moment, fără a afecta legalitatea prelucrării efectuate înainte de retragere.

---

## 4. Unde și cum stocăm datele

### 4.1 Stocarea pe server (backend)

Folosim Supabase ca backend al aplicației (autentificare, bază de date, funcții de server, notificări).

Din auditul tehnic:

- proiectul Supabase se află în regiunea **`eu-central-1`**
- Supabase Storage (fișiere) este în prezent gol (nu existau bucketuri/obiecte la momentul auditului)

### 4.2 Stocarea pe dispozitiv (local)

Aplicația stochează o parte dintre date local pe dispozitiv (AsyncStorage), de ex. progresul, rezultatul testului și (în funcție de funcțiile utilizate) însemnările din jurnal/reflecțiile și alte date auxiliare.

Dacă activați funcția de recunoaștere blândă a mișcării (pași), aplicația stochează local **exclusiv preferințele acestei funcții** și **indicatori zilnici** care împiedică repetarea mesajului mai mult de o dată pe zi (fără a fi necesară salvarea istoricului pașilor).

Fotografiile și înregistrările vocale adăugate în jurnal sunt salvate exclusiv local pe dispozitiv. Nu sunt trimise pe server, sunt excluse din copia de rezervă iCloud pe iOS (pe Android, `allowBackup` este dezactivat) și sunt șterse la ștergerea contului. Însemnările text din jurnal sunt criptate pe dispozitiv. **Fotografiile și înregistrările nu pot fi recuperate dacă pierdeți telefonul sau îl resetați.**

Mecanismul de ștergere a datelor locale la ștergerea contului este implementat în aplicație. În practică, acesta include ștergerea, între altele, a datelor locale privind progresul, a istoricului și a conținutului salvat în memoria aplicației (amploarea poate varia în funcție de funcțiile utilizate și de versiunea aplicației).

---

## 5. Cui comunicăm datele (destinatari / persoane împuternicite)

În funcție de funcțiile utilizate, datele pot fi prelucrate de următorii furnizori:

### 5.1 Supabase (găzduirea backendului și a bazei de date, autentificare)

- Supabase prelucrează datele de cont și de sesiune, precum și datele aplicației salvate în baza de date (de ex. progresul, profilul, preferințele). Notițele la provocări nu se află pe server, ci sunt stocate local pe dispozitiv.

### 5.2 PostHog (analiza produsului)

- PostHog prelucrează datele analitice ale evenimentelor și proprietățile evenimentelor. Începând cu versiunea 1.1.1, salvează și proprietăți ale persoanei (`user_gender`, `personality_type`) într-un profil asociat unui identificator pseudonim al dispozitivului, iar după autentificare și identificatorului de utilizator. Aceste proprietăți nu sunt atașate evenimentelor individuale. `ex_gender` nu este trimis către PostHog. Evenimentul `account_delete_reason` de la punctul 2.7 este separat: folosește un identificator aleatoriu de unică folosință și nu creează un profil al persoanei. Ștergerea contului nu șterge profilul persoanei deja salvat (a se vedea punctul 7).
- În configurația actuală a aplicației, preluarea datelor analitice este setată pe endpointul din UE `https://eu.i.posthog.com`. În funcție de configurația furnizorului, prelucrarea datelor analitice poate implica totuși transferul de date în afara SEE.

### 5.2A Sentry (rapoarte de eroare)

- Pe iOS și Android, aplicația trimite rapoarte de eroare către Sentry (@sentry/react-native). Raportul conține exclusiv date tehnice despre eroare și dispozitiv, precum și identificatorul utilizatorului.
- Din mesajele de eroare sunt eliminate adresele de e-mail, identificatorii și tokenurile. Datele din cereri și câmpurile suplimentare sunt eliminate. Conținutul însemnărilor dumneavoastră din jurnal nu este trimis.
- Datele din rapoarte sunt stocate în regiunea UE.
- Cu Sentry este încheiat un acord de prelucrare a datelor (DPA).
- Rapoartele sunt păstrate timp de 30 de zile.

### 5.3 Furnizori de plăți / magazine

- Apple App Store / Google Play și RevenueCat, în ceea ce privește efectuarea plăților și verificarea drepturilor de acces.

### 5.4 Furnizori de notificări

- Expo/Apple/Google, în ceea ce privește realizarea tehnică a notificărilor push (tokenul dispozitivului și livrarea).

### 5.4A Resend (trimiterea e-mailurilor)

- Resend (Plus Five Five, Inc., SUA) trimite e-mailurile legate de cont (de ex. confirmarea adresei, resetarea parolei) și, dacă v-ați abonat, noutățile prin e-mail. Prelucrează adresa dumneavoastră de e-mail, conținutul mesajelor și datele de livrare.

### 5.5 Persoane autorizate

- Persoanele autorizate care acționează din partea Operatorului pot avea acces la date în măsura necesară întreținerii și dezvoltării aplicației.

---

## 6. Securitate

Aplicăm măsuri tehnice și organizatorice adecvate riscurilor prelucrării.

Pe baza tehnologiilor utilizate:

- transmiterea datelor către serviciile de backend se face printr-un canal criptat (TLS/HTTPS)
- datele de autentificare sunt prelucrate de Supabase Auth (parolele sunt păstrate într-o formă care nu este în clar; în Supabase este vizibilă coloana `encrypted_password`)
- furnizorii de infrastructură pot păstra jurnale tehnice (de ex. pentru securitate și diagnosticare)

---

## 7. Perioada de păstrare a datelor

Păstrăm datele astfel:

- **datele de cont și de profil**: pe durata existenței contului, apoi până la ștergerea contului sau până la soluționarea unei cereri valabile de ștergere (sub rezerva excepțiilor legale)
- **profilul persoanei din PostHog** (`user_gender`, `personality_type`, identificatorul pseudonim al dispozitivului și, dacă ați fost autentificat cu contul, identificatorul de utilizator): ștergerea contului nu șterge acest profil. Aplicația doar resetează analiza pe dispozitiv. Puteți cere prin e-mail Operatorului ștergerea profilului PostHog (punctul 8.1).
- **datele privind progresul și rezultatele din aplicație**: pe durata existenței contului sau până la ștergerea contului
- **notificările**: tokenul push și preferințele, până la dezactivarea notificărilor, retragerea permisiunii de notificare în sistemul de operare sau ștergerea contului
- **datele de marketing (dacă funcția este activă și ați dat consimțământul)**: până la retragerea consimțământului sau dezabonarea de la comunicările de marketing, eventual până când datele nu mai sunt necesare scopului pentru care au fost colectate
- **jurnalele tehnice și datele de securitate**: pe perioada necesară asigurării securității, detectării abuzurilor și diagnosticării (perioadele de păstrare pot diferi în funcție de furnizorul de infrastructură)

Dacă se stabilesc perioade de păstrare concrete (de ex. pentru jurnale), Operatorul le va indica într-o actualizare a politicii.

---

## 8. Drepturile dumneavoastră

Aveți dreptul:

- de acces la date
- la rectificarea datelor
- la ștergerea datelor
- la restricționarea prelucrării
- la portabilitatea datelor
- la opoziție (în limitele prevăzute de lege)

Aveți dreptul de a depune o plângere la Președintele Oficiului pentru Protecția Datelor cu Caracter Personal (Prezes Urzędu Ochrony Danych Osobowych).

### 8.1 Cum vă exercitați drepturile

Pentru a vă exercita drepturile, contactați Operatorul prin e-mail: **athomelabs.studio@gmail.com**.

Pentru a ușura soluționarea cererii, precizați ce drept invocați (de ex. acces, ștergere) și indicați identificatorul contului (de ex. adresa de e-mail folosită în aplicație). Operatorul poate solicita informații suplimentare exclusiv în măsura necesară verificării identității.

---

## 8A. Crearea de profiluri și luarea automatizată a deciziilor (art. 22 RGPD)

Aplicația poate folosi datele privind utilizarea aplicației și rezultatele testului pentru **personalizarea conținutului și a recomandărilor** (de ex. adaptarea conținutului la tipul de personalitate sau la progres). `personality_type` este salvat și ca proprietate a persoanei în PostHog, pentru analiza produsului (a se vedea punctul 2.7).

Operatorul **nu ia** cu privire la dumneavoastră decizii bazate exclusiv pe prelucrarea automatizată care să producă efecte juridice sau să vă afecteze în mod similar într-o măsură semnificativă (în sensul art. 22 RGPD).

---

## 9. Transferul datelor în afara SEE / către țări terțe

În funcție de configurația furnizorilor și de funcțiile pe care le utilizați:

- Supabase funcționează, în configurația auditată, într-o regiune din UE (`eu-central-1`).
- PostHog: preluarea datelor analitice este setată pe `https://eu.i.posthog.com`. În funcție de configurația furnizorului și de utilizarea funcțiilor, prelucrarea poate implica totuși transferul de date în afara SEE.
- Sentry: rapoartele de eroare sunt stocate în regiunea UE. În funcție de configurația furnizorului, prelucrarea poate implica totuși transferul de date în afara SEE. Transferurilor către Sentry (Functional Software, Inc., SUA) li se aplică Data Privacy Framework UE-SUA, iar dacă acesta nu este aplicabil, clauzele contractuale standard incluse în acordul de prelucrare a datelor.
- Resend: datele despre e-mailurile trimise sunt stocate în Statele Unite.
- Magazinele (Apple/Google) și furnizorii de notificări pot prelucra date în diferite jurisdicții.

În cazul transferurilor în afara SEE se aplică mecanismele de conformitate asigurate de furnizori (de ex. clauze contractuale standard), în măsura în care sunt necesare.

---

## 9A. Dacă furnizarea datelor este obligatorie

- **Datele de cont (e-mail, date de autentificare)**: necesare pentru crearea și administrarea contului în aplicație.
- **Datele de profil (de ex. pseudonim, `user_gender`, `ex_gender`)**: în principiu voluntare; lipsa lor poate limita personalizarea lingvistică. Începând cu versiunea 1.1.1, `user_gender` (inclusiv `not_given`, dacă săriți peste întrebare) este trimis și în profilul dumneavoastră PostHog (a se vedea punctul 2.7). `ex_gender` este salvat în cont pentru personalizarea formulărilor și nu este trimis către instrumentele de analiză.
- **Notificările**: voluntare; lipsa permisiunii în sistemul de operare înseamnă că nu primiți notificări push.
- **Datele despre pași/mișcare (recunoașterea unei plimbări)**: voluntare; funcția merge numai după activarea ei în aplicație și acordarea permisiunii în sistemul de operare. O puteți dezactiva în orice moment.
- **Camera, microfonul și fotografiile (fotografii și înregistrări vocale în jurnal)**: voluntare; accesul este opțional și necesită permisiune în sistemul de operare. Fotografiile și înregistrările există doar pe dispozitiv și nu pot fi recuperate dacă pierdeți telefonul sau îl resetați.
- **Analiza**: aplicația nu are un ecran de consimțământ pentru analiză și nici un comutator pentru analiză. Analiza produsului, inclusiv proprietatea persoanei `user_gender`, se bazează pe interesul legitim (a se vedea punctul 3A). Puteți formula opoziție sau puteți cere ștergerea profilului persoanei din PostHog, contactând Operatorul (punctul 8.1).

---

## 9B. Datele copiilor

Aplicația nu se adresează copiilor. Dacă Operatorul află că prelucrează datele unui copil fără temei juridic, va lua măsuri pentru ștergerea acestora.

Noutățile prin e-mail (marketing/newsletter) sunt destinate exclusiv persoanelor care au cel puțin 16 ani. Prin abonare, confirmați că aveți cel puțin 16 ani. Dacă Operatorul află că s-a abonat o persoană mai tânără, o va elimina din lista de corespondență. Această regulă se aplică de la publicarea versiunii 1.1.2 a aplicației.

---

## 10. Contact

Pentru chestiuni privind protecția datelor cu caracter personal, contactați Operatorul:

- **E-mail**: athomelabs.studio@gmail.com
