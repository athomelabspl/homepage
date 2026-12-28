| Veld | Gegevens |
|---|---|
| **Datum van de laatste wijziging** | 28 december 2026 |

## 1. Algemene informatie

- **Naam van de app**: Breakup Reset
- **Verwerkingsverantwoordelijke**: CommunicateIT Agnieszka Twardosz, os. Piastów 5/41, 31-623 Kraków, NIP: 9512512357
- **Contact per e-mail**: athomelabs.studio@gmail.com

De Verwerkingsverantwoordelijke is verantwoordelijk voor de verwerking van uw persoonsgegevens voor zover het gaat om gegevens die u vrijwillig in de app verstrekt of die tijdens het gebruik van de app worden verwerkt.

Als de Verwerkingsverantwoordelijke een functionaris voor gegevensbescherming (FG) aanwijst, worden de contactgegevens van de FG vermeld in een bijgewerkte versie van dit beleid. Op de datum die in de kop van dit document staat, verloopt contact over persoonsgegevens via het hierboven vermelde e-mailadres.

Op onze website registreert PostHog paginaweergaven, klikken en laadsnelheid zonder cookies. Als u analytische cookies accepteert, neemt PostHog ook uw bezoek op, inclusief het scrollen en wat er op het scherm stond. De cookies op onze website worden beschreven in het [cookiebeleid](https://athomelabs.eu/cookies/).

---

## 2. Welke gegevens wij verwerken (in het kort)

Hieronder beschrijven wij de categorieën gegevens en waar ze doorgaans worden opgeslagen (**op de server** of **lokaal op het apparaat**). Afhankelijk van de functies die u gebruikt, zijn sommige categorieën mogelijk niet op u van toepassing.

### 2.1 Account- en inloggegevens

- e-mailadres
- authenticatiegegevens (wachtwoord niet in leesbare vorm; de authenticatieaanbieder bewaart het versleuteld/gehasht)
- gegevens over aanmeldingen/sessies (bijv. tijdstempels; in systeemlogboeken kunnen ook technische gegevens voorkomen, zoals IP-adres en user agent)
- als u extern inloggen gebruikt (bijv. Google of Apple, dus Sign in with Apple): identificatoren en profielgegevens die de inlogaanbieder via OAuth doorgeeft

**Waar wij dit opslaan**: aan de serverzijde (Supabase Auth).

### 2.2 Profielgegevens in de app en instellingen

Afhankelijk van wat u in de app invult, kan het onder meer gaan om:

- naam of alias die in de app wordt weergegeven (als u die opgeeft)
- taal, tijdzone
- (optioneel) uw geslacht (`user_gender`: `man`, `woman`, `non_binary` of `not_given` als u de vraag overslaat) en het geslacht van uw ex (`ex_gender`). Beide waarden worden in uw account opgeslagen om de formuleringen in de app te personaliseren. Vanaf versie 1.1.1 wordt `user_gender`, ook `not_given`, bovendien als persoonseigenschap naar PostHog gestuurd (zie punt 2.7). `ex_gender` dient uitsluitend om formuleringen te personaliseren. Het wordt niet naar PostHog of naar een andere analysedienst gestuurd.

**Waar wij dit opslaan**: aan de serverzijde (profiel en instellingen) en deels lokaal (cache van instellingen/statussen).

### 2.3 Gegevens over de voortgang in het programma

- punten, reeksen, data van activiteit en van voltooide dagen
- voltooide uitdagingen
- of de quiz is voltooid, en het resultaat/type zelf (bijv. persoonlijkheidstype en de onderliggende scores) `personality_type` is ook een persoonseigenschap in uw PostHog-profiel (zie punt 2.7).

**Waar wij dit opslaan**: aan de serverzijde (voortgang en quizresultaat) en deels lokaal (cache van voortgang/resultaat).

### 2.3A Geschiedenis van de dagelijkse emotie-check-in (lokaal)

- het emotielabel dat u bij de dagelijkse check-in kiest (bijv. sad, numb, okay)
- tijdstempels en dagidentificatoren die worden gebruikt om uw geschiedenis in de app weer te geven

**Waar wij dit opslaan**: lokaal op uw apparaat (AsyncStorage). Deze geschiedenis dient om uw recente dagen in de app te tonen en hoeft niet in uw account in de backend te worden opgeslagen.

### 2.4 Gevoelige inhoud / door de gebruiker ingevoerde inhoud (als u deze functies gebruikt)

De app kan door u ingevoerde inhoud opslaan, in het bijzonder:

- notities bij voltooide uitdagingen (het veld “notes”)
- dagboeknotities/reflecties (kunnen lokaal op het apparaat worden opgeslagen, afhankelijk van de functie)
- foto’s (van de camera of uit de fotobibliotheek) en spraakopnamen (van de microfoon) die aan het dagboek worden toegevoegd

Dit soort notities kan gevoelige gegevens in de alledaagse betekenis bevatten (bijv. een beschrijving van een relatie, emoties). Wij moedigen u niet aan gegevens in te voeren die u niet wilt bewaren.

**Waar wij dit opslaan**: notities bij uitdagingen worden uitsluitend lokaal op het apparaat opgeslagen en op het apparaat versleuteld (ze staan niet op de server); het dagboek/de reflecties kunnen lokaal op het apparaat worden opgeslagen (afhankelijk van de functie), en tekstnotities in het dagboek worden op het apparaat versleuteld; foto’s en spraakopnamen worden uitsluitend lokaal op het apparaat opgeslagen en niet naar een server gestuurd.

**Let op**: foto’s en opnamen staan alleen op het apparaat. Ze kunnen niet worden teruggehaald als u uw telefoon verliest of reset.

### 2.5 Meldingen

Als u meldingen inschakelt, verwerken wij:

- het pushmeldingstoken van het apparaat (Expo push token)
- instellingen en voorkeuren voor meldingen (aan/uit, soorten, tijdstip, tijdzone)

**Waar wij dit opslaan**: aan de serverzijde (token en voorkeuren) en lokaal op het apparaat (lokaal geplande meldingen).

### 2.6 (Optioneel) Stappen-/bewegingsgegevens (erkenning van een wandeling)

Als u de functie **zachte erkenning van beweging** inschakelt (bijv. een bericht als “Je hebt vandaag gewandeld. Dat telt.”), kan de app het **aantal stappen van uw apparaat** uitlezen (Motion & Fitness / Activity Recognition) om:

- uw beweging in de app **eenmalig (eens per dag) te erkennen**,
- **(optioneel) automatisch** een uitdaging rond wandelen/bewegen als voltooid te **markeren**, als de app vaststelt dat u die dag al hebt gelopen.

**Wat wij precies opslaan**:

- de voorkeuren van deze functie (aan/uit, wijze van weergave: pop-up/push),
- de **markering “is de bewegingserkenning vandaag al getoond”** (de zogenoemde *once-per-day gating*),
- (optioneel) de markering “is de automatische toepassing op uitdagingen vandaag al uitgevoerd”.

Wij maken in de app **geen** “fitnessdashboard” en slaan in het kader van deze functie in beginsel **geen stappengeschiedenis** op in uw account in de backend.

**Waar wij dit opslaan**: lokaal op het apparaat (AsyncStorage). De stappengegevens worden gebruikt om het signaal “beweging vandaag” te berekenen en hoeven niet naar de server te worden gestuurd.

### 2.7 Analysegegevens (productanalyse)

De app kan analysegegevens over het gebruik van de app verzamelen (bijv. gebeurtenissen, eigenschappen van gebeurtenissen, appversie, platform, taal, dagen sinds installatie) om het product te ontwikkelen en de werking van de app te verbeteren. Wij gebruiken daarvoor PostHog (details hieronder).

Vanaf versie 1.1.1 houdt PostHog ook een profiel van u bij, gekoppeld aan een pseudonieme apparaat-id en, nadat u bent ingelogd, ook aan uw gebruikers-id. De app stelt op dit profiel de onderstaande persoonseigenschappen in en voegt ze niet toe aan afzonderlijke gebeurtenissen:

- `user_gender` (`man`, `woman`, `non_binary` of `not_given` als u de vraag overslaat). Wij gebruiken deze waarde om in grote lijnen te begrijpen wie ons publiek is, bij beslissingen over het product en de inhoud. Wij gebruiken haar niet om u andere ondersteuning te geven dan anderen.
- `personality_type` (het quizresultaat)

`ex_gender` is geen persoonseigenschap in PostHog.

In de analyse kunnen wij **niet-identificerende gebruikssignalen** opnemen als eigenschappen van gebeurtenissen (bijv. het gekozen emotielabel bij de check-in, zoals “sad” of “anxious”). Wij sturen **geen dagboekinhoud** en geen andere in tekstvelden ingevoerde inhoud naar de analyse.

Nadat u uw account hebt verwijderd, kan de app één anonieme PostHog-gebeurtenis versturen (`account_delete_reason`), die uitsluitend de id van de gekozen reden, de appversie en de taal van de interface bevat. Er staat geen gebruikers-id, e-mailadres of apparaat-id in. De gebeurtenis gebruikt een willekeurige eenmalige id en maakt geen persoonsprofiel aan. De vraag is optioneel (één tik, zonder tekstveld). De app reset de analyse op het apparaat. Zij verwijdert niet het persoonsprofiel dat al in PostHog is opgeslagen (zie punt 7).

**Waar wij dit verwerken**: bij de analyseaanbieder (PostHog).

### 2.8 Aankopen (vrijwillige ondersteuning van de app)

Als u de aankoop “Support the App” doet, verwerken wij informatie over uw recht (entitlement) en uw ondersteuningsstatus via RevenueCat en de winkels van de platforms (Apple App Store / Google Play).

**Waar wij dit verwerken**: bij de betaal-/abonnementsaanbieder (RevenueCat) en in de winkels van de platforms; de app kan de ondersteuningsstatus lokaal in de cache bewaren.

---

## 3. Doeleinden van de verwerking

Wij verwerken gegevens voor de volgende doeleinden:

- **aanmaken en beheren van het account** (registratie, inloggen, wachtwoord opnieuw instellen, sessiebeheer)
- **leveren van de functies van de app** (voortgang, quiz, personalisatie van inhoud, voorkeuren)
- **meldingen** (als u ze inschakelt): herinneringen en berichten over voortgang/prestaties
- **productanalyse**: begrijpen hoe de app werkt en de kwaliteit verbeteren (PostHog)
- **foutdiagnose en stabiliteit van de app**: crashrapporten (Sentry)
- **afhandeling van financiële ondersteuning van de app** (als u daarvan gebruikmaakt): controle van rechten en ondersteuningsstatus (RevenueCat)
- **marketing / nieuwsbrief**: alleen als u **toestemming geeft (opt-in)** en alleen voor zover de betreffende functie is geactiveerd

---

## 3A. Rechtsgronden van de verwerking (art. 6 AVG)

Afhankelijk van het doel verwerken wij gegevens op grond van:

- **art. 6, lid 1, punt b), AVG (overeenkomst / verlening van de dienst)**:
  - aanmaken en beheren van het account
  - leveren van de functies van de app (voortgang, quiz, personalisatie binnen de werking van de app)
  - meldingen, voor zover ze voortvloeien uit de instellingen en de werking van de app (waarbij het inschakelen van meldingen op het apparaat zelf vrijwillig is)
- **art. 6, lid 1, punt f), AVG (gerechtvaardigd belang van de Verwerkingsverantwoordelijke)**:
  - waarborgen van de veiligheid, voorkomen van misbruik, foutdiagnose (waaronder crashrapporten in Sentry), onderhoud van de infrastructuur en het instellen/verweren van rechtsvorderingen
  - productanalyse ten behoeve van het onderhoud en de verbetering van de app, waaronder de persoonseigenschappen `user_gender` en `personality_type` in PostHog (zie punt 2.7). Ons gerechtvaardigd belang is het in grote lijnen begrijpen van de samenstelling van ons publiek bij beslissingen over het product en de inhoud, en het begrijpen van hoe de app wordt gebruikt. Wij gebruiken `user_gender` niet om afzonderlijke personen andere ondersteuning te geven. U kunt te allen tijde bezwaar maken tegen deze verwerking, om redenen die verband houden met uw specifieke situatie, door contact op te nemen met de Verwerkingsverantwoordelijke (punt 8.1).
- **art. 6, lid 1, punt a), AVG (toestemming)**:
  - marketing/nieuwsbrief (indien geactiveerd), uitsluitend na uw vrijwillige opt-in

Als de verwerking op toestemming berust, kunt u die te allen tijde intrekken, zonder dat dit afbreuk doet aan de rechtmatigheid van de verwerking vóór de intrekking.

---

## 4. Waar en hoe wij gegevens opslaan

### 4.1 Opslag aan de serverzijde (backend)

Wij gebruiken Supabase als backend van de app (authenticatie, database, serverfuncties, meldingen).

Uit de technische audit:

- het Supabase-project staat in de regio **`eu-central-1`**
- Supabase Storage (bestanden) is momenteel leeg (geen buckets/objecten op het moment van de audit)

### 4.2 Opslag op het apparaat (lokaal)

De app slaat een deel van de gegevens lokaal op het apparaat op (AsyncStorage), bijv. voortgang, quizresultaat en (afhankelijk van de gebruikte functies) dagboeknotities/reflecties en andere ondersteunende gegevens.

Als u de functie voor zachte erkenning van beweging (stappen) inschakelt, slaat de app lokaal **uitsluitend de voorkeuren van deze functie** op en **dagelijkse markeringen** die voorkomen dat het bericht vaker dan eens per dag verschijnt (zonder dat een stappengeschiedenis hoeft te worden opgeslagen).

Foto’s en spraakopnamen die aan het dagboek zijn toegevoegd, worden uitsluitend lokaal op het apparaat opgeslagen. Ze worden niet naar een server gestuurd, zijn op iOS uitgesloten van de iCloud-reservekopie (op Android is `allowBackup` uitgeschakeld) en worden verwijderd wanneer het account wordt verwijderd. Tekstnotities in het dagboek worden op het apparaat versleuteld. **Foto’s en opnamen kunnen niet worden teruggehaald als u uw telefoon verliest of reset.**

Het mechanisme voor het wissen van lokale gegevens bij verwijdering van het account is in de app ingebouwd. In de praktijk omvat het onder meer het verwijderen van lokale voortgangsgegevens, geschiedenis en inhoud die in het geheugen van de app is opgeslagen (de omvang kan verschillen afhankelijk van de gebruikte functies en de appversie).

---

## 5. Met wie wij gegevens delen (ontvangers / verwerkers)

Afhankelijk van de gebruikte functies kunnen gegevens door de volgende aanbieders worden verwerkt:

### 5.1 Supabase (hosting van backend en database, authenticatie)

- Supabase verwerkt account- en sessiegegevens en de appgegevens die in de database zijn opgeslagen (bijv. voortgang, profiel, voorkeuren). Notities bij uitdagingen staan niet op de server, maar worden lokaal op het apparaat opgeslagen.

### 5.2 PostHog (productanalyse)

- PostHog verwerkt analysegegevens over gebeurtenissen en eigenschappen van gebeurtenissen. Vanaf versie 1.1.1 slaat het ook persoonseigenschappen (`user_gender`, `personality_type`) op in een profiel dat is gekoppeld aan een pseudonieme apparaat-id en, nadat u bent ingelogd, ook aan uw gebruikers-id. Deze eigenschappen worden niet aan afzonderlijke gebeurtenissen toegevoegd. `ex_gender` wordt niet naar PostHog gestuurd. De gebeurtenis `account_delete_reason` uit punt 2.7 staat daar los van: zij gebruikt een willekeurige eenmalige id en maakt geen persoonsprofiel aan. Verwijdering van het account verwijdert niet het reeds opgeslagen persoonsprofiel (zie punt 7).
- In de huidige configuratie van de app is de opname van analysegegevens ingesteld op het EU-endpoint `https://eu.i.posthog.com`. Afhankelijk van de configuratie van de aanbieder kan de verwerking van analysegegevens toch gepaard gaan met doorgifte van gegevens buiten de EER.

### 5.2A Sentry (crashrapporten)

- Op iOS en Android stuurt de app crashrapporten naar Sentry (@sentry/react-native). Een rapport bevat uitsluitend technische gegevens over de fout en het apparaat, en de gebruikers-id.
- Foutmeldingen worden ontdaan van e-mailadressen, identificatoren en tokens. Aanvraaggegevens en extra velden worden verwijderd. De inhoud van uw dagboeknotities wordt niet verzonden.
- De gegevens uit de rapporten worden in de EU-regio opgeslagen.
- Met Sentry is een verwerkersovereenkomst (DPA) gesloten.
- Rapporten worden 30 dagen bewaard.

### 5.3 Betaalaanbieders / winkels

- Apple App Store / Google Play en RevenueCat voor de afhandeling van betalingen en de controle van rechten.

### 5.4 Aanbieders van meldingen

- Expo/Apple/Google voor de technische uitvoering van pushmeldingen (apparaattoken en aflevering).

### 5.4A Resend (verzending van e-mails)

- Resend (Plus Five Five, Inc., VS) verstuurt e-mails over uw account (bijv. bevestiging van uw adres, opnieuw instellen van uw wachtwoord) en, als u zich hebt aangemeld, e-mailupdates. Resend verwerkt uw e-mailadres, de inhoud van de berichten en afleveringsgegevens.

### 5.5 Gemachtigde personen

- Gemachtigde personen die namens de Verwerkingsverantwoordelijke handelen, kunnen toegang hebben tot gegevens voor zover dat nodig is voor het onderhoud en de ontwikkeling van de app.

---

## 6. Beveiliging

Wij passen technische en organisatorische maatregelen toe die passen bij de risico’s van de verwerking.

Op basis van de gebruikte technologieën:

- de gegevensoverdracht naar de backenddiensten verloopt via een versleuteld kanaal (TLS/HTTPS)
- authenticatiegegevens worden verwerkt door Supabase Auth (wachtwoorden worden niet in leesbare vorm bewaard; aan de kant van Supabase is de kolom `encrypted_password` zichtbaar)
- infrastructuuraanbieders kunnen technische logboeken bijhouden (bijv. voor beveiliging en diagnose)

---

## 7. Bewaartermijnen

Wij bewaren:

- **account- en profielgegevens**: zolang het account bestaat, en daarna tot het account is verwijderd of een geldig verzoek tot verwijdering is uitgevoerd (behoudens wettelijke uitzonderingen)
- **het persoonsprofiel in PostHog** (`user_gender`, `personality_type`, de pseudonieme apparaat-id en, als u ingelogd was, de gebruikers-id): verwijdering van het account verwijdert dit profiel niet. De app reset alleen de analyse op het apparaat. U kunt de Verwerkingsverantwoordelijke per e-mail vragen het PostHog-profiel te verwijderen (punt 8.1).
- **gegevens over voortgang en resultaten in de app**: zolang het account bestaat of tot het account wordt verwijderd
- **meldingen**: pushtoken en voorkeuren, tot meldingen worden uitgeschakeld, de toestemming voor meldingen in het besturingssysteem wordt ingetrokken of het account wordt verwijderd
- **marketinggegevens (indien geactiveerd en indien toestemming is gegeven)**: tot de toestemming wordt ingetrokken of u zich afmeldt voor marketingberichten, of eventueel tot de gegevens niet meer nodig zijn voor het doel waarvoor ze zijn verzameld
- **technische logboeken en beveiligingsgegevens**: gedurende de periode die nodig is om de veiligheid te waarborgen, misbruik te detecteren en diagnoses uit te voeren (bewaartermijnen kunnen per infrastructuuraanbieder verschillen)

Als er concrete bewaartermijnen worden vastgesteld (bijv. voor logboeken), vermeldt de Verwerkingsverantwoordelijke die in een bijgewerkte versie van het beleid.

---

## 8. Uw rechten

U hebt recht op:

- inzage in uw gegevens
- rectificatie van uw gegevens
- wissing van uw gegevens
- beperking van de verwerking
- overdraagbaarheid van gegevens
- bezwaar (voor zover de wet daarin voorziet)

U hebt het recht een klacht in te dienen bij de voorzitter van het Bureau voor de bescherming van persoonsgegevens (Prezes Urzędu Ochrony Danych Osobowych).

### 8.1 Hoe u uw rechten uitoefent

Neem om uw rechten uit te oefenen per e-mail contact op met de Verwerkingsverantwoordelijke: **athomelabs.studio@gmail.com**.

Om uw verzoek vlot te kunnen afhandelen, vermeldt u op welk recht u een beroep doet (bijv. inzage, wissing) en geeft u de identificatie van uw account op (bijv. het e-mailadres dat in de app is gebruikt). De Verwerkingsverantwoordelijke mag uitsluitend aanvullende informatie vragen voor zover dat nodig is om uw identiteit te controleren.

---

## 8A. Profilering en geautomatiseerde besluitvorming (art. 22 AVG)

De app kan gegevens over het gebruik van de app en quizresultaten gebruiken voor de **personalisatie van inhoud en aanbevelingen** (bijv. inhoud afstemmen op persoonlijkheidstype of voortgang). `personality_type` wordt ook als persoonseigenschap in PostHog opgeslagen voor productanalyse (zie punt 2.7).

De Verwerkingsverantwoordelijke **neemt** over u **geen** uitsluitend op geautomatiseerde verwerking gebaseerde besluiten waaraan rechtsgevolgen verbonden zijn of die u op vergelijkbare wijze in aanmerkelijke mate treffen (in de zin van art. 22 AVG).

---

## 9. Doorgifte van gegevens buiten de EER / naar derde landen

Afhankelijk van de configuratie van de aanbieders en de functies die u gebruikt:

- Supabase werkt in de geauditeerde configuratie in een EU-regio (`eu-central-1`).
- PostHog: de opname van analysegegevens is ingesteld op `https://eu.i.posthog.com`. Afhankelijk van de configuratie van de aanbieder en uw gebruik van functies kan de verwerking toch gepaard gaan met doorgifte van gegevens buiten de EER.
- Sentry: crashrapporten worden in de EU-regio opgeslagen. Afhankelijk van de configuratie van de aanbieder kan de verwerking toch gepaard gaan met doorgifte van gegevens buiten de EER. Voor doorgiften aan Sentry (Functional Software, Inc., VS) geldt het EU-VS Data Privacy Framework en, als dat niet van toepassing is, de standaardcontractbepalingen die in de verwerkersovereenkomst zijn opgenomen.
- Resend: gegevens over verzonden e-mails worden in de Verenigde Staten opgeslagen.
- De winkels (Apple/Google) en de aanbieders van meldingen kunnen gegevens in verschillende rechtsgebieden verwerken.

Bij doorgiften buiten de EER worden de door de aanbieders geboden nalevingsmechanismen toegepast (bijv. standaardcontractbepalingen), voor zover die vereist zijn.

---

## 9A. Of het verstrekken van gegevens verplicht is

- **Accountgegevens (e-mail, inloggegevens)**: noodzakelijk om een account in de app aan te maken en te beheren.
- **Profielgegevens (bijv. alias, `user_gender`, `ex_gender`)**: in beginsel vrijwillig; het ontbreken ervan kan de taalkundige personalisatie beperken. Vanaf versie 1.1.1 wordt `user_gender` (ook `not_given` als u de vraag overslaat) bovendien naar uw PostHog-profiel gestuurd (zie punt 2.7). `ex_gender` wordt in het account opgeslagen om formuleringen te personaliseren en wordt niet naar de analyse gestuurd.
- **Meldingen**: vrijwillig; zonder toestemming in het besturingssysteem ontvangt u geen pushmeldingen.
- **Stappen-/bewegingsgegevens (erkenning van een wandeling)**: vrijwillig; de functie werkt alleen nadat u haar in de app hebt ingeschakeld en in het besturingssysteem toestemming hebt gegeven. U kunt haar op elk moment uitschakelen.
- **Camera, microfoon en foto’s (foto’s en spraakopnamen in het dagboek)**: vrijwillig; de toegang is optioneel en vereist toestemming in het besturingssysteem. Foto’s en opnamen staan alleen op het apparaat en kunnen niet worden teruggehaald als u uw telefoon verliest of reset.
- **Analyse**: de app heeft geen toestemmingsscherm voor analyse en geen schakelaar voor analyse. De productanalyse, inclusief de persoonseigenschap `user_gender`, is gebaseerd op gerechtvaardigd belang (zie punt 3A). U kunt bezwaar maken of verzoeken om wissing van het persoonsprofiel in PostHog door contact op te nemen met de Verwerkingsverantwoordelijke (punt 8.1).

---

## 9B. Gegevens van kinderen

De app is niet gericht op kinderen. Als de Verwerkingsverantwoordelijke te weten komt dat hij gegevens van een kind zonder rechtsgrond verwerkt, neemt hij maatregelen om die te verwijderen.

E-mailupdates (marketing/nieuwsbrief) zijn uitsluitend bedoeld voor personen van 16 jaar of ouder. Door u aan te melden bevestigt u dat u ten minste 16 jaar bent. Als de Verwerkingsverantwoordelijke te weten komt dat een jonger persoon zich heeft aangemeld, verwijdert hij die persoon van de mailinglijst. Deze regel geldt vanaf de publicatie van versie 1.1.2 van de app.

---

## 10. Contact

Neem voor zaken over de bescherming van persoonsgegevens contact op met de Verwerkingsverantwoordelijke:

- **E-mail**: athomelabs.studio@gmail.com
