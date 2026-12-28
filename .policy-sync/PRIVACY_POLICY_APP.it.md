| Campo | Dettagli |
|---|---|
| **Data dell’ultimo aggiornamento** | 28 dicembre 2026 |

## 1. Informazioni generali

- **Nome dell’applicazione**: Breakup Reset
- **Titolare del trattamento**: CommunicateIT Agnieszka Twardosz, os. Piastów 5/41, 31-623 Kraków, NIP: 9512512357
- **E-mail di contatto**: athomelabs.studio@gmail.com

Il Titolare è il titolare del trattamento dei Suoi dati personali per quanto riguarda i dati che Lei fornisce volontariamente nell’app o che vengono trattati durante l’utilizzo dell’app.

Qualora il Titolare designi un Responsabile della protezione dei dati (DPO), i dati di contatto del DPO saranno indicati in un aggiornamento della presente informativa. Alla data indicata nell’intestazione del documento, i contatti in materia di dati personali avvengono tramite l’indirizzo e-mail sopra indicato.

Sul nostro sito web PostHog registra le visualizzazioni di pagina, i clic e la velocità di caricamento senza cookie. Se Lei accetta i cookie analitici, registra anche la Sua visita, compresi lo scorrimento e ciò che appariva sullo schermo. I cookie del nostro sito web sono descritti nella [cookie policy](https://athomelabs.eu/cookies/).

---

## 2. Quali dati trattiamo (in breve)

Di seguito descriviamo le categorie di dati e dove vengono di norma conservati (**sul server** o **localmente sul dispositivo**). A seconda delle funzioni che utilizza, alcune categorie potrebbero non riguardarLa.

### 2.1 Dati dell’account e di accesso

- indirizzo e-mail
- dati di autenticazione (password in forma non leggibile; il fornitore di autenticazione la conserva in forma cifrata/sottoposta a hash)
- dati relativi ad accessi e sessioni (ad es. marche temporali; nei log di sistema possono comparire anche informazioni tecniche come indirizzo IP e user agent)
- se utilizza l’accesso esterno (ad es. Google o Apple, ossia Sign in with Apple): identificativi e dati di profilo trasmessi dal fornitore di accesso tramite OAuth

**Dove li conserviamo**: sul server (Supabase Auth).

### 2.2 Dati del profilo nell’app e impostazioni

A seconda di ciò che compila nell’app, possono comprendere tra l’altro:

- nome o alias mostrato nell’app (se lo indica)
- lingua, fuso orario
- (facoltativo) il Suo genere (`user_gender`: `man`, `woman`, `non_binary` oppure `not_given`, se salta la domanda) e il genere della persona con cui ha chiuso la relazione (`ex_gender`). Entrambi i valori sono salvati nell’account per personalizzare le formulazioni nell’app. Dalla versione 1.1.1 `user_gender`, compreso `not_given`, viene inviato anche a PostHog come proprietà della persona (cfr. punto 2.7). `ex_gender` serve solo a personalizzare le formulazioni. Non viene inviato a PostHog né ad altri strumenti di analisi.

**Dove li conserviamo**: sul server (profilo e impostazioni) e in parte localmente (cache di impostazioni e stati).

### 2.3 Dati sui progressi nel programma

- punti, serie di giorni, date di attività e dei giorni completati
- sfide completate
- l’informazione se il quiz è stato completato e il risultato/tipo stesso (ad es. tipo di personalità e punteggi che lo compongono) `personality_type` è anche una proprietà della persona nel Suo profilo PostHog (cfr. punto 2.7).

**Dove li conserviamo**: sul server (progressi e risultato del quiz) e in parte localmente (cache di progressi/risultato).

### 2.3A Cronologia del check-in quotidiano delle emozioni (locale)

- etichetta dell’emozione scelta nel check-in quotidiano (ad es. sad, numb, okay)
- marche temporali e identificativi dei giorni utilizzati per mostrare la Sua cronologia nell’app

**Dove li conserviamo**: localmente sul Suo dispositivo (AsyncStorage). Questa cronologia serve a mostrare nell’app i Suoi ultimi giorni e non deve essere salvata nel Suo account nel backend.

### 2.4 Contenuti sensibili / contenuti inseriti dall’utente (se utilizza queste funzioni)

L’app può conservare i contenuti da Lei inseriti, in particolare:

- note alle sfide completate (campo “notes”)
- voci di diario/riflessioni (possono essere conservate localmente sul dispositivo, a seconda della funzione)
- foto (dalla fotocamera o dalla libreria fotografica) e registrazioni vocali (dal microfono) aggiunte al diario

Voci di questo tipo possono contenere dati sensibili nel senso comune del termine (ad es. la descrizione di una relazione, emozioni). Non La invitiamo a inserire dati che non desidera conservare.

**Dove li conserviamo**: le note alle sfide sono conservate esclusivamente in locale sul dispositivo e cifrate sul dispositivo (non si trovano sul server); il diario e le riflessioni possono essere conservati localmente sul dispositivo (a seconda della funzione) e le voci testuali del diario sono cifrate sul dispositivo; foto e registrazioni vocali sono salvate esclusivamente in locale sul dispositivo e non vengono inviate al server.

**Attenzione**: foto e registrazioni si trovano solo sul dispositivo. Non è possibile recuperarle se perde o ripristina il telefono.

### 2.5 Notifiche

Se attiva le notifiche, trattiamo:

- il token delle notifiche push del dispositivo (Expo push token)
- impostazioni e preferenze delle notifiche (attivazione/disattivazione, tipi, orario, fuso orario)

**Dove li conserviamo**: sul server (token e preferenze) e localmente sul dispositivo (notifiche programmate in locale).

### 2.6 (Facoltativo) Dati sui passi / sul movimento (riconoscimento di una passeggiata)

Se attiva la funzione di **riconoscimento gentile del movimento** (ad es. un messaggio come “Oggi hai fatto una passeggiata. Conta.”), l’app può leggere il **numero di passi dal dispositivo** (Motion & Fitness / Activity Recognition) al fine di:

- **riconoscere il movimento una sola volta (una volta al giorno)** nell’app,
- **(facoltativamente) contrassegnare in automatico** come completata una sfida legata alla camminata o al movimento, se l’app rileva che quel giorno Lei ha già camminato.

**Che cosa conserviamo esattamente**:

- le preferenze di questa funzione (attivazione/disattivazione, modalità di consegna: pop-up/push),
- un **indicatore “il riconoscimento del movimento è già stato mostrato oggi”** (il cosiddetto *once-per-day gating*),
- (facoltativo) un indicatore “l’applicazione automatica alle sfide è già stata eseguita oggi”.

**Non creiamo** nell’app un “pannello fitness” e di norma **non salviamo la cronologia dei passi** nel Suo account nel backend nell’ambito di questa funzione.

**Dove li conserviamo**: localmente sul dispositivo (AsyncStorage). I dati sui passi servono a calcolare il segnale “movimento oggi” e non devono essere inviati al server.

### 2.7 Dati analitici (di prodotto)

L’app può raccogliere dati analitici sul suo utilizzo (ad es. eventi, proprietà degli eventi, versione dell’app, piattaforma, lingua, giorni dall’installazione), al fine di sviluppare il prodotto e migliorare il funzionamento dell’app. A tal fine utilizziamo PostHog (dettagli di seguito).

Dalla versione 1.1.1 PostHog mantiene anche un Suo profilo, collegato a un identificativo pseudonimo del dispositivo e, dopo l’accesso, anche all’identificativo utente. L’app imposta su questo profilo le proprietà della persona indicate di seguito e non le allega ai singoli eventi:

- `user_gender` (`man`, `woman`, `non_binary` oppure `not_given`, se salta la domanda). Usiamo questo valore per capire in linea generale chi è il nostro pubblico, nelle decisioni su prodotto e contenuti. Non lo usiamo per offrirLe un supporto diverso da quello offerto ad altre persone.
- `personality_type` (risultato del quiz)

`ex_gender` non è una proprietà della persona in PostHog.

Nell’analisi possiamo includere **segnali d’uso non identificativi** come proprietà degli eventi (ad es. l’etichetta dell’emozione scelta nel check-in, come “sad” o “anxious”). **Non inviamo** agli strumenti di analisi **il contenuto del diario** né altri contenuti inseriti nei campi di testo.

Dopo l’eliminazione dell’account, l’app può inviare un unico evento PostHog anonimo (`account_delete_reason`), che contiene esclusivamente l’identificativo del motivo scelto, la versione dell’app e la lingua dell’interfaccia. Non contiene l’identificativo utente, l’indirizzo e-mail né l’identificativo del dispositivo. L’evento usa un identificativo casuale monouso e non crea un profilo della persona. La domanda è facoltativa (un solo tocco, senza campo di testo). L’app azzera l’analisi sul dispositivo. Non elimina il profilo della persona già salvato in PostHog (cfr. punto 7).

**Dove li trattiamo**: presso il fornitore di analisi (PostHog).

### 2.8 Acquisti (sostegno volontario all’app)

Se effettua l’acquisto “Support the App”, trattiamo le informazioni sul diritto acquisito (entitlement) e sullo stato di sostenitore tramite RevenueCat e gli store delle piattaforme (Apple App Store / Google Play).

**Dove li trattiamo**: presso il fornitore di pagamenti/abbonamenti (RevenueCat) e negli store delle piattaforme; l’app può conservare localmente nella cache lo stato di sostenitore.

---

## 3. Finalità del trattamento

Trattiamo i dati per le seguenti finalità:

- **creazione e gestione dell’account** (registrazione, accesso, reimpostazione della password, gestione della sessione)
- **fornitura delle funzioni dell’app** (progressi, quiz, personalizzazione dei contenuti, preferenze)
- **notifiche** (se le attiva): promemoria e messaggi su progressi e traguardi
- **analisi di prodotto**: comprendere il funzionamento dell’app e migliorarne la qualità (PostHog)
- **diagnostica degli errori e stabilità dell’app**: segnalazioni di arresti anomali (Sentry)
- **gestione del sostegno economico all’app** (se se ne avvale): verifica dei diritti acquisiti e dello stato di sostenitore (RevenueCat)
- **marketing / newsletter**: solo se **presta il consenso (opt-in)** e solo nella misura in cui la funzione è attiva

---

## 3A. Basi giuridiche del trattamento (art. 6 GDPR)

A seconda della finalità, trattiamo i dati in base:

- **all’art. 6, paragrafo 1, lettera b), GDPR (contratto / prestazione del servizio)**:
  - creazione e gestione dell’account
  - fornitura delle funzioni dell’app (progressi, quiz, personalizzazione nell’ambito del funzionamento dell’app)
  - notifiche, se derivano dalle impostazioni e dal funzionamento dell’app (fermo restando che l’attivazione delle notifiche sul dispositivo è volontaria)
- **all’art. 6, paragrafo 1, lettera f), GDPR (legittimo interesse del Titolare)**:
  - garantire la sicurezza, prevenire gli abusi, diagnosticare gli errori (comprese le segnalazioni di arresti anomali in Sentry), mantenere l’infrastruttura e far valere o difendere un diritto
  - analisi di prodotto per mantenere e migliorare l’app, comprese le proprietà della persona `user_gender` e `personality_type` in PostHog (cfr. punto 2.7). Il nostro legittimo interesse è comprendere in linea generale la composizione del pubblico nelle decisioni su prodotto e contenuti, e comprendere come viene utilizzata l’app. Non usiamo `user_gender` per offrire a singole persone un supporto diverso. Lei può opporsi in qualsiasi momento a questo trattamento, per motivi connessi alla Sua situazione particolare, contattando il Titolare (punto 8.1).
- **all’art. 6, paragrafo 1, lettera a), GDPR (consenso)**:
  - marketing/newsletter (se attivi), esclusivamente dopo il Suo opt-in volontario

Se il trattamento si basa sul consenso, Lei può revocarlo in qualsiasi momento, senza pregiudicare la liceità del trattamento effettuato prima della revoca.

---

## 4. Dove e come conserviamo i dati

### 4.1 Conservazione sul server (backend)

Utilizziamo Supabase come backend dell’app (autenticazione, database, funzioni server, notifiche).

Dall’audit tecnico:

- il progetto Supabase si trova nella regione **`eu-central-1`**
- Supabase Storage (file) è attualmente vuoto (nessun bucket/oggetto al momento dell’audit)

### 4.2 Conservazione sul dispositivo (locale)

L’app conserva parte dei dati localmente sul dispositivo (AsyncStorage), ad es. i progressi, il risultato del quiz e (a seconda delle funzioni utilizzate) le voci di diario/riflessioni e altri dati di supporto.

Se attiva la funzione di riconoscimento gentile del movimento (passi), l’app conserva localmente **esclusivamente le preferenze di questa funzione** e **indicatori giornalieri** che impediscono di ripetere il messaggio più di una volta al giorno (senza bisogno di salvare la cronologia dei passi).

Le foto e le registrazioni vocali aggiunte al diario sono salvate esclusivamente in locale sul dispositivo. Non vengono inviate al server, sono escluse dal backup iCloud su iOS (su Android `allowBackup` è disattivato) e vengono eliminate con l’eliminazione dell’account. Le voci testuali del diario sono cifrate sul dispositivo. **Non è possibile recuperare foto e registrazioni se perde o ripristina il telefono.**

Il meccanismo di cancellazione dei dati locali in caso di eliminazione dell’account è implementato nell’app. In pratica comprende la rimozione, tra l’altro, dei dati locali sui progressi, della cronologia e dei contenuti salvati nella memoria dell’app (l’ambito può variare a seconda delle funzioni utilizzate e della versione dell’app).

---

## 5. Con chi condividiamo i dati (destinatari / responsabili del trattamento)

A seconda delle funzioni utilizzate, i dati possono essere trattati dai seguenti fornitori:

### 5.1 Supabase (hosting di backend e database, autenticazione)

- Supabase tratta i dati dell’account e della sessione e i dati dell’applicazione salvati nel database (ad es. progressi, profilo, preferenze). Le note alle sfide non si trovano sul server, sono conservate localmente sul dispositivo.

### 5.2 PostHog (analisi di prodotto)

- PostHog tratta i dati analitici degli eventi e le proprietà degli eventi. Dalla versione 1.1.1 salva anche le proprietà della persona (`user_gender`, `personality_type`) in un profilo collegato a un identificativo pseudonimo del dispositivo e, dopo l’accesso, anche all’identificativo utente. Queste proprietà non vengono allegate ai singoli eventi. `ex_gender` non viene inviato a PostHog. L’evento `account_delete_reason` di cui al punto 2.7 è distinto: usa un identificativo casuale monouso e non crea un profilo della persona. L’eliminazione dell’account non elimina il profilo della persona già salvato (cfr. punto 7).
- Nella configurazione attuale dell’app, l’acquisizione dei dati analitici è impostata sull’endpoint UE `https://eu.i.posthog.com`. A seconda della configurazione del fornitore, il trattamento dei dati analitici può comunque comportare il trasferimento di dati al di fuori del SEE.

### 5.2A Sentry (segnalazioni di arresti anomali)

- Su iOS e Android l’app invia a Sentry (@sentry/react-native) segnalazioni di arresti anomali. La segnalazione contiene esclusivamente dati tecnici sull’errore e sul dispositivo e l’identificativo dell’utente.
- I messaggi di errore vengono ripuliti da indirizzi e-mail, identificativi e token. I dati delle richieste e i campi aggiuntivi vengono rimossi. Il contenuto delle Sue voci di diario non viene inviato.
- I dati delle segnalazioni sono conservati nella regione UE.
- Con Sentry è stato stipulato un accordo sul trattamento dei dati (DPA).
- Le segnalazioni sono conservate per 30 giorni.

### 5.3 Fornitori di pagamento / store

- Apple App Store / Google Play e RevenueCat per l’esecuzione dei pagamenti e la verifica dei diritti acquisiti.

### 5.4 Fornitori di notifiche

- Expo/Apple/Google per la realizzazione tecnica delle notifiche push (token del dispositivo e consegna).

### 5.4A Resend (invio delle e-mail)

- Resend (Plus Five Five, Inc., USA) invia le e-mail relative all’account (ad es. conferma dell’indirizzo, reimpostazione della password) e, se si è iscritto, gli aggiornamenti via e-mail. Tratta il Suo indirizzo e-mail, il contenuto dei messaggi e i dati di consegna.

### 5.5 Persone autorizzate

- Le persone autorizzate che operano per conto del Titolare possono accedere ai dati nella misura necessaria alla manutenzione e allo sviluppo dell’app.

---

## 6. Sicurezza

Adottiamo misure tecniche e organizzative adeguate ai rischi del trattamento.

In base alle tecnologie utilizzate:

- la trasmissione dei dati ai servizi di backend avviene tramite un canale cifrato (TLS/HTTPS)
- i dati di autenticazione sono trattati da Supabase Auth (le password sono conservate in forma non leggibile; in Supabase è visibile la colonna `encrypted_password`)
- i fornitori dell’infrastruttura possono tenere log tecnici (ad es. per sicurezza e diagnostica)

---

## 7. Conservazione dei dati

Conserviamo:

- **i dati dell’account e del profilo**: per tutta la durata dell’account e poi fino all’eliminazione dell’account o all’evasione di una valida richiesta di cancellazione (fatte salve le eccezioni di legge)
- **il profilo della persona in PostHog** (`user_gender`, `personality_type`, identificativo pseudonimo del dispositivo e, se aveva effettuato l’accesso, identificativo utente): l’eliminazione dell’account non elimina questo profilo. L’app si limita ad azzerare l’analisi sul dispositivo. Può chiedere via e-mail al Titolare di eliminare il profilo PostHog (punto 8.1).
- **i dati sui progressi e sui risultati nell’app**: per tutta la durata dell’account o fino all’eliminazione dell’account
- **le notifiche**: token push e preferenze, fino alla disattivazione delle notifiche, alla revoca dell’autorizzazione alle notifiche nel sistema operativo o all’eliminazione dell’account
- **i dati di marketing (se la funzione è attiva e se è stato prestato il consenso)**: fino alla revoca del consenso o alla disiscrizione dalle comunicazioni di marketing, oppure fino a quando i dati non siano più necessari alla finalità per cui sono stati raccolti
- **i log tecnici e i dati di sicurezza**: per il periodo necessario a garantire la sicurezza, rilevare gli abusi ed eseguire la diagnostica (i periodi di conservazione possono variare a seconda del fornitore dell’infrastruttura)

Qualora vengano definiti periodi di conservazione specifici (ad es. per i log), il Titolare li indicherà in un aggiornamento dell’informativa.

---

## 8. I Suoi diritti

Lei ha diritto:

- di accesso ai dati
- di rettifica dei dati
- alla cancellazione dei dati
- di limitazione del trattamento
- alla portabilità dei dati
- di opposizione (nei limiti previsti dalla legge)

Lei ha il diritto di proporre reclamo al Presidente dell’Ufficio per la protezione dei dati personali (Prezes Urzędu Ochrony Danych Osobowych).

### 8.1 Come esercitare i Suoi diritti

Per esercitare i Suoi diritti, contatti il Titolare via e-mail: **athomelabs.studio@gmail.com**.

Per agevolare l’evasione della richiesta, indichi quale diritto intende esercitare (ad es. accesso, cancellazione) e fornisca l’identificativo dell’account (ad es. l’e-mail usata nell’app). Il Titolare può chiedere informazioni aggiuntive esclusivamente nella misura necessaria a verificare l’identità.

---

## 8A. Profilazione e processo decisionale automatizzato (art. 22 GDPR)

L’app può utilizzare i dati sull’uso dell’app e i risultati del quiz per **personalizzare contenuti e suggerimenti** (ad es. adattare i contenuti al tipo di personalità o ai progressi). `personality_type` è salvato anche come proprietà della persona in PostHog per l’analisi di prodotto (cfr. punto 2.7).

Il Titolare **non adotta** nei Suoi confronti decisioni basate unicamente sul trattamento automatizzato che producano effetti giuridici o che incidano in modo analogo significativamente sulla Sua persona (ai sensi dell’art. 22 GDPR).

---

## 9. Trasferimento di dati al di fuori del SEE / verso paesi terzi

A seconda della configurazione dei fornitori e delle funzioni che utilizza:

- Supabase, nella configurazione sottoposta ad audit, opera in una regione dell’UE (`eu-central-1`).
- PostHog: l’acquisizione dei dati analitici è impostata su `https://eu.i.posthog.com`. A seconda della configurazione del fornitore e dell’uso delle funzioni, il trattamento può comunque comportare il trasferimento di dati al di fuori del SEE.
- Sentry: le segnalazioni di arresti anomali sono conservate nella regione UE. A seconda della configurazione del fornitore, il trattamento può comunque comportare il trasferimento di dati al di fuori del SEE. Ai trasferimenti a Sentry (Functional Software, Inc., USA) si applica il Data Privacy Framework UE-USA e, qualora non sia applicabile, le clausole contrattuali tipo contenute nell’accordo sul trattamento dei dati.
- Resend: i dati relativi alle e-mail inviate sono conservati negli Stati Uniti.
- Gli store (Apple/Google) e i fornitori di notifiche possono trattare dati in diverse giurisdizioni.

In caso di trasferimenti al di fuori del SEE si applicano i meccanismi di conformità messi a disposizione dai fornitori (ad es. clausole contrattuali tipo), nella misura in cui sono richiesti.

---

## 9A. Se il conferimento dei dati è obbligatorio

- **Dati dell’account (e-mail, dati di accesso)**: necessari per creare e gestire l’account nell’app.
- **Dati del profilo (ad es. alias, `user_gender`, `ex_gender`)**: di norma facoltativi; la loro mancanza può limitare la personalizzazione linguistica. Dalla versione 1.1.1 `user_gender` (compreso `not_given`, se salta la domanda) viene inviato anche al Suo profilo PostHog (cfr. punto 2.7). `ex_gender` è salvato nell’account per personalizzare le formulazioni e non viene inviato agli strumenti di analisi.
- **Notifiche**: facoltative; senza l’autorizzazione nel sistema operativo non riceve notifiche push.
- **Dati sui passi/sul movimento (riconoscimento di una passeggiata)**: facoltativi; la funzione opera solo dopo essere stata attivata nell’app e autorizzata nel sistema operativo. Può disattivarla in qualsiasi momento.
- **Fotocamera, microfono e foto (foto e registrazioni vocali nel diario)**: facoltativi; l’accesso è opzionale e richiede l’autorizzazione nel sistema operativo. Foto e registrazioni si trovano solo sul dispositivo e non è possibile recuperarle se perde o ripristina il telefono.
- **Analisi**: l’app non ha una schermata di consenso per l’analisi né un interruttore per l’analisi. L’analisi di prodotto, compresa la proprietà della persona `user_gender`, si basa sul legittimo interesse (cfr. punto 3A). Può opporsi oppure chiedere la cancellazione del profilo della persona in PostHog contattando il Titolare (punto 8.1).

---

## 9B. Dati dei minori

L’app non è rivolta ai bambini. Qualora il Titolare venga a conoscenza del fatto che tratta i dati di un bambino senza una base giuridica, provvederà a cancellarli.

Gli aggiornamenti via e-mail (marketing/newsletter) sono riservati alle persone che hanno almeno 16 anni. Iscrivendosi, Lei conferma di avere almeno 16 anni. Qualora il Titolare venga a sapere che si è iscritta una persona più giovane, la rimuoverà dalla mailing list. Questa regola si applica dalla pubblicazione della versione 1.1.2 dell’app.

---

## 10. Contatti

Per le questioni relative alla protezione dei dati personali, contatti il Titolare:

- **E-mail**: athomelabs.studio@gmail.com
