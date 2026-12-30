import type { ReadyToDateQuizText } from '../../quizzes/ready-to-date-again';

export default {
  title: 'Sunt gata să ies din nou la întâlniri? Test gratuit',
  description:
    'Nu există regula celor trei luni. Patru întrebări ca să vezi dacă vrei să cunoști pe cineva sau doar să scapi de dor. Și dacă încă speri, creșteți copii sau ai cunoscut deja pe cineva.',
  schemaDescription:
    'Un test scurt care arată dacă vrei să cunoști pe cineva sau mai ales încerci să nu mai simți lipsa persoanei dinainte. Acoperă și despărțirile în care încă speri, creșteți copii împreună sau ai cunoscut deja pe cineva.',
  ogImageAlt: 'O persoană pe o bancă, privind de-a lungul unei alei cu stejari',
  faqItems: [
    {
      question: 'Există un timp potrivit de așteptat înainte de o nouă relație?',
      answer:
        'Niciun număr nu se potrivește tuturor. Unii au nevoie de luni. Alții se simt bine mai repede. Mai mult contează de ce vrei întâlniri: din curiozitate pentru cineva nou sau ca să scapi de dor.',
    },
    {
      question: 'Relațiile de consolare sunt mereu o idee proastă?',
      answer:
        'Nu mereu. Pentru unii, întâlnirile îi ajută să redevină ei înșiși și să se gândească mai rar la persoana dinainte. Pentru alții, sunt o cale de a ocoli suferința, care revine mai târziu. Testul arată în care dintre situații s-ar putea să fii acum.',
    },
    {
      question: 'Pot ieși la întâlniri dacă încă mi-e dor de persoana dinainte?',
      answer:
        'Dorul nu înseamnă automat stop. Înseamnă să observi dacă el îți mai conduce alegerile: pe cine alegi în aplicații, ce compari, dacă speri să te vadă persoana aceea.',
    },
    {
      question: 'Și dacă încă sper la o împăcare?',
      answer:
        'Speranța asta e omenească. Întâlnirile, cât timp te agăți de ea, te țin de obicei în suspans. Poți să vrei înapoi ce a fost și totuși să alegi o pauză de la întâlniri până știi ce vrei pentru tine.',
    },
    {
      question: 'Pot ieși la întâlniri dacă creștem copii împreună sau păstrăm legătura?',
      answer:
        'Da. Mulți fac asta. Ajută să ții lucrurile practice separate de viața amoroasă și să vorbești deschis cu noile persoane când vine momentul. Nu trebuie ca persoana dinainte să dispară cu totul din viața ta. Trebuie doar să nu mai fie povestea principală din mintea ta.',
    },
    {
      question: 'Deja ies cu cineva. Are rost testul?',
      answer:
        'Da. Întrebarea corectă este dacă ai un dialog sincer, cu tine și cu persoana cu care ieși, despre cât din inima ta e încă în altă parte.',
    },
    {
      question: 'Și dacă mi-era bine până am aflat că persoana dinainte are pe altcineva?',
      answer:
        'Vestea poate durea chiar și când îți merge bine. O zi proastă nu șterge progresul. Dacă te dă peste cap zile la rând și îți schimbă fiecare decizie, merită să observi.',
    },
    {
      question: 'Nu mă simt în siguranță lângă persoana aceea. Ajunge testul acesta?',
      answer:
        'Nu. Dacă nu te simți în siguranță, caută sprijin la oameni în care ai încredere sau la un specialist. Testul acesta e pentru zona încurcată de mijloc, nu pentru pericol.',
    },
  ],
  progress: { ariaLabel: 'Progresul testului', stepLabel: (n) => `Întrebarea ${n}` },
  landing: {
    heading: 'Vrei din nou întâlniri sau doar te apasă singurătatea?',
    illustrationAlt: 'Conturul unei flori pe tulpină',
    copy: 'Nu există un calendar perfect. Unii au nevoie de o pauză lungă. Alții se simt bine mai repede. Contează dacă vrei să cunoști pe cineva sau să nu mai simți ce simți după despărțire.',
    followCopy: 'Patru întrebări cu da sau nu, cu răspunsuri sincere. Fără cont.',
    startButton: 'Începe testul',
  },
  constraintPanel: {
    eyebrow: 'Mai întâi, situația ta',
    heading: 'Unde te afli acum?',
    copy: 'Alege varianta cea mai apropiată.',
    helper: 'Nu există răspuns perfect. Alege ce ți se pare adevărat azi. Poți reface testul luna viitoare.',
  },
  constraints: [
    { id: 'hope', label: 'Încă sper că ne vom împăca' },
    { id: 'fresh', label: 'S-a terminat de curând și încă doare tare' },
    { id: 'contact', label: 'Trebuie să păstrăm legătura (copii, serviciu etc.)' },
    { id: 'new', label: 'Deja vorbesc sau ies cu cineva' },
    { id: 'steady', label: 'A trecut ceva timp și explorez' },
  ],
  question4ByConstraint: {
    hope: 'Ieși la întâlniri și ca să trezești gelozia persoanei dinainte sau ca să arăți că ai trecut peste?',
    fresh: 'Ieși la întâlniri mai ales pentru că liniștea și suferința par de nesuportat, nu pentru că vrei să cunoști pe cineva?',
    contact: 'La primele întâlniri ajungi să vorbești despre relația trecută sau despre despărțire mai mult decât voiai?',
    new: 'Dacă persoana nouă te-ar întreba ce mai simți pentru persoana dinainte, ai intra în panică sau ai vrea să fugi?',
    steady: 'Ieși la întâlniri mai ales pentru că nu suporți singurătatea, nu din curiozitate pentru cineva nou?',
  },
  questionsShared: [
    'Speri ca o persoană nouă să te facă să nu mai simți dorul?',
    'Încă îi compari pe cei pe care îi întâlnești cu persoana dinainte?',
    'Dacă ai afla că persoana dinainte are o relație nouă, ți-ar strica toată ziua?',
  ],
  questionOf: (current, total) => `Întrebarea ${current} din ${total}`,
  answers: { groupLabel: (n) => `Răspunde la întrebarea ${n}`, yes: 'Da', no: 'Nu' },
  results: {
    slowDown: {
      imageAlt: 'Un telefon pus cu ecranul în jos pe o pătură maro, văzut de sus',
      heading: 'Poate e bine să încetinești deocamdată.',
      introParagraphs: [
        'E normal să vrei apropiere după o despărțire. Acesta nu e un verdict despre cât valorezi.',
        'Acum, întâlnirile ar putea fi un fel de a sări peste emoțiile grele, nu de a cunoaște pe cineva. Poate fi plăcut o vreme și totuși să te lase pe loc mai târziu.',
        'Nu e obligatoriu să fi trecut complet peste. Întrebarea este dacă persoana dinainte e încă motivul principal pentru care dai swipe.',
      ],
      closingParagraph:
        'Dacă poți, mai pune puțină distanță între tine și persoana aceea. Notează ce vrei de fapt de la întâlniri. Poți reface testul peste câteva săptămâni.',
    },
    goSlow: {
      heading: 'Semnale amestecate. Dacă ieși la întâlniri, ia-o ușor, fără presiune.',
      introParagraphs: [
        'O parte din atașament e încă acolo. Asta nu înseamnă automat stop.',
        'O cafea e în regulă. Un scenariu întreg de relație la a doua întâlnire e mult. Observă dacă simți curiozitate față de omul din fața ta, nu doar ușurare că cineva îți dă atenție.',
        'Un val de tristețe după o întâlnire reușită nu înseamnă că ai dat greș. Înseamnă că ești om.',
      ],
      closingParagraph:
        'După fiecare întâlnire întreabă-te: am vrut companie sau să îmi distrag atenția? Nu există răspuns greșit. Contează doar să știi adevărul.',
    },
    ready: {
      imageAlt: 'O fereastră de lemn deschisă într-un zid verde luminat de soare',
      heading: 'Poate ai acum mai multă liniște pentru întâlniri.',
      paragraphs: [
        'Asta nu e un îndemn la grabă și nici o promisiune că întâlnirile vor fi ușoare.',
        'Să fii gata e o direcție, nu o linie de sosire. Tot pot veni zile proaste, melodii care lovesc prost sau o zi de marți care doare.',
        'Observă cinstit dacă ceva reaprinde sentimente vechi. Nu datorezi nimănui impresia că rana s-a închis.',
        'Ieși la întâlniri într-un fel corect față de tine și față de cealaltă persoană. Curiozitatea e un semn bun. Nevoia de salvare nu e.',
      ],
    },
  },
  slowDownTips: {
    hope: 'Întâlnirile, cât timp o parte din tine speră la o împăcare, te țin de obicei pe loc. Doare, dar nu e nimic de rușine.',
    fresh: 'Când totul e încă viu, e de înțeles să vrei să înlocuiești ce simți. Nu înseamnă mereu că e momentul.',
    contact: 'Poți ieși la întâlniri și în timp ce creșteți copii sau vă coordonați. E mai greu dacă emoțional încă trăiești în relația veche.',
    new: 'Poate îți datorezi, și ție, și persoanei cu care ieși, o discuție sinceră despre unde îți e inima.',
    steady: 'Din răspunsuri reiese că persoana dinainte încă ocupă mult loc. Mai mult timp doar pentru tine te-ar putea ajuta înainte să investești în cineva nou.',
  },
  goSlowFreshTip:
    'O veste despre persoana dinainte probabil încă ar durea. E de așteptat atât de curând. Doar observă dacă întâlnirile te ajută să te vindeci sau să eviți.',
  cta: {
    tierSlowDown: 'Încă nu știi ce vrei de la întâlniri?',
    tierGoSlow: 'Încerci să ieși la întâlniri fără să te pierzi pe parcurs?',
    tierReady: 'Vrei să ai un dialog sincer cu tine cât timp ieși la întâlniri?',
    copy: 'Breakup Reset te ajută să observi cum te simți și să ai un jurnal privat. E gratuit.',
    button: 'Descarcă gratuit Breakup Reset',
  },
  announce: {
    pickWhereAreYou: 'Alege unde te afli acum.',
    gotItFourQuestions: 'Am înțeles. Urmează patru întrebări.',
    question: (n, total) => `Întrebarea ${n} din ${total}`,
    resultSlowDown: 'Rezultat: poate e bine să încetinești deocamdată.',
    resultGoSlow: 'Rezultat: semnale amestecate. Dacă ieși la întâlniri, ia-o ușor.',
    resultReady: 'Rezultat: poate ai acum mai multă liniște pentru întâlniri.',
  },
  related: {
    heading: 'Alte teste pentru tine',
    items: [
      { href: '/breakup-reset/blog/ro/friends-with-ex-quiz/', title: 'Se poate o prietenie după despărțire? Test gratuit' },
      { href: '/breakup-reset/blog/ro/should-i-do-no-contact-quiz/', title: 'Ar trebui să rup contactul? Test gratuit' },
    ],
    footerLabel: 'Descarcă gratuit Breakup Reset',
  },
} satisfies ReadyToDateQuizText;
