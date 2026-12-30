import type { NoContactQuizText } from '../../quizzes/no-contact';

export default {
  title: 'Ar trebui să rup contactul? Test gratuit',
  description:
    'Nu știi dacă ai nevoie de tăcere totală sau doar de limite mai ferme? Patru întrebări rapide, inclusiv dacă aveți în comun copii, un animal sau o chirie.',
  schemaDescription:
    'Un test scurt care arată dacă ai nevoie de ruperea totală a contactului, de un contact redus cu limite mai ferme sau de mai puțin contact decât acum, inclusiv după despărțiri cu copii, animale sau treburi comune.',
  ogImageAlt: 'O persoană la o bifurcație pe o potecă din pădure, văzută de sus',
  faqItems: [
    {
      question: 'Trebuie să rupă toată lumea contactul după o despărțire?',
      answer:
        'Nu. Multor oameni le prinde bine mai puțin contact. Dacă aveți în comun copii, un loc de muncă sau o chirie, tăcerea totală poate să nu fie realistă. De obicei scopul e mai puțin contact decât acum, cu limite mai clare acolo unde contactul trebuie să rămână.',
    },
    {
      question: 'Pot să rup contactul dacă avem copii?',
      answer:
        'Nu poți dispărea, dar poți vorbi doar despre lucruri practice: ora la care iei copiii, școala, sănătatea. Scurt. Nu discutați relația în conversația despre copii.',
    },
    {
      question: 'Dacă avem un animal în comun?',
      answer:
        'La fel: predat și preluat, vizite la veterinar, la cine stă săptămâna asta. Nu poze zilnice ca să rămâneți aproape. Dacă custodia comună tot redeschide rana, e în regulă să regândiți aranjamentul.',
    },
    {
      question: 'Se pune drept contact dacă îi verific Instagramul?',
      answer:
        'Pentru vindecare, de obicei da. Corpul reacționează adesea la fel, fie că scrii, fie că dai scroll. „Tehnic nu scriu”, dar verifici profilul zilnic, nu e o pauză prea mare.',
    },
    {
      question: 'Ruperea contactului e doar un truc ca să recâștig persoana aceea?',
      answer:
        'Așa se vinde pe internet. Distanța ajută cel mai mult când o faci pentru vindecarea ta, nu ca tactică prin care să i se facă dor de tine.',
    },
    {
      question: 'Și dacă deja i-am scris?',
      answer: 'Notează ce a declanșat mesajul și mergi mai departe. Un singur mesaj nu înseamnă că te-ai întors la zero.',
    },
    {
      question: 'Și dacă deocamdată locuim tot împreună?',
      answer:
        'În test alege Locuința sau lucrurile. Vorbiți doar despre mutare până când cineva are un loc nou. Sunt limite stricte temporare, nu pentru totdeauna.',
    },
    {
      question: 'Nu mă simt în siguranță lângă persoana aceea. Ajunge testul acesta?',
      answer:
        'Nu. Dacă nu te simți în siguranță, distanța nu e opțională. Cere sprijin de la cineva în care ai încredere sau de la un specialist. Testul acesta e pentru zona încurcată de mijloc, nu pentru pericol.',
    },
  ],
  progress: { ariaLabel: 'Progresul testului', stepLabel: (n) => `Întrebarea ${n}` },
  landing: {
    heading: 'Ai nevoie de tăcere totală sau doar de mai puțin contact decât acum?',
    illustrationAlt: 'O barieră lângă o potecă șerpuită',
    copy: 'Toată lumea spune „rupe contactul”. Nu e mereu realist. Dacă aveți în comun copii, un câine sau o chirie, poate ai nevoie de contact redus: scurt, practic, fără discuții despre relație.',
    followCopy: 'Patru întrebări cu da sau nu, cu răspunsuri sincere. Fără cont.',
    startButton: 'Începe testul',
  },
  constraintPanel: {
    eyebrow: 'Mai întâi, situația ta',
    heading: 'Ce vă mai leagă?',
    copy: 'Alege varianta cea mai apropiată. Schimbă doar întrebările pe care le primești, nu cât contează ce simți.',
    helper: 'Prietenii comuni nu înseamnă că „trebuie să păstrați legătura”. Dacă asta e principala legătură, alege Nimic practic.',
  },
  constraints: [
    { id: 'none', label: 'Nimic practic' },
    { id: 'kids', label: 'Copii sau creșterea lor în comun' },
    { id: 'pets', label: 'Un animal în comun' },
    { id: 'housing', label: 'Locuința sau lucrurile' },
    { id: 'work', label: 'Serviciul sau facultatea' },
    { id: 'other', label: 'Alte treburi practice' },
  ],
  constraintTips: {
    kids: 'Rezumă-te la preluare, școală și sănătate. Scurt și practic. Nu procesa despărțirea în conversația despre copii. Păstreaz-o pentru cineva apropiat sau pentru jurnal.',
    pets: 'Doar predare, preluare și veterinar. Fără mesaje de genul „voiam doar să-ți spun că îi e dor de tine”. Dacă fiecare schimb te dărâmă, poate custodia comună îți face mai mult rău decât bine. E permis ca animalul să rămână la o singură persoană sau ca altcineva să se ocupe de predare.',
    housing: 'Stabiliți când se iau lucrurile. Fără „putem vorbi despre noi” cât timp mutarea e în curs.',
    work: 'Doar subiecte de serviciu. Fără conversații după program care sunt de fapt despre voi.',
    other: 'Bani, acte, facturi comune: doar fapte. Fără mesaje în plus care să umple tăcerea.',
  },
  questionsPathA: [
    'În ultima săptămână, după ce ai scris, ai sunat sau v-ați văzut, ți-a fost mai rău ore în șir, nu doar câteva minute?',
    'Îi verifici rețelele sociale, recitești mesaje vechi sau întrebi prieteni comuni ce mai face?',
    'O parte din tine încă speră că se va răzgândi sau se va întoarce?',
    'Când dai un semn, e de obicei pentru că îți lipsește senzația de a primi răspuns, nu pentru că ai nevoie de ceva anume?',
  ],
  questionsPathB: [
    'Mesajele practice (ora de preluare, chiria, animalul, serviciul) se transformă des în discuții despre relație sau în certuri?',
    'Scrii despre chestiuni practice mai des decât e cu adevărat nevoie?',
    'După un contact obligatoriu, reiei conversația în minte, tot verifici dacă a venit răspunsul sau ți-e mai rău ore în șir?',
    'Folosești „trebuie să ne coordonăm” ca motiv să rămâneți aproape emoțional?',
  ],
  questionOf: (current, total) => `Întrebarea ${current} din ${total}`,
  answers: { groupLabel: (n) => `Răspunde la întrebarea ${n}`, yes: 'Da', no: 'Nu' },
  results: {
    aMore: {
      imageAlt: 'Un telefon pus cu ecranul în jos pe o pătură maro, văzut de sus',
      heading: 'Probabil ai nevoie de mai multă distanță acum.',
      paragraphs: [
        'Contactul, sau aproape-contactul, te costă. E o informație utilă, nu un defect de caracter.',
        'Nu trebuie să anunți nimic și nici să ții un discurs. Oprește notificările de la persoana aceea. Nu îi mai verifica profilul. Lasă telefonul jos când îți vine „doar să vezi ce mai face”.',
        'Dacă îți scapă un mesaj, notează ce l-a declanșat și mergi mai departe. Un singur mesaj nu îți șterge progresul.',
        'Distanța funcționează cel mai bine când o faci pentru tine, nu ca să i se facă dor de tine.',
      ],
    },
    aOk: {
      imageAlt: 'O fereastră de lemn deschisă într-un zid verde luminat de soare',
      heading: 'S-ar putea să nu fie nevoie încă de ruperea strictă a contactului.',
      paragraphs: [
        'Din răspunsuri reiese că, pentru moment, contactul nu te dă peste cap. Asta se poate schimba. Întreabă-te din nou peste o săptămână.',
        'Fă-ți un bilanț sincer al motivului pentru care dai un semn: obișnuință, speranță sau ceva de care chiar ai nevoie.',
      ],
      friendQuizLink: {
        before: 'Te gândești mai degrabă la prietenie? ',
        linkText: 'Fă testul despre prietenie',
        href: '/breakup-reset/blog/ro/friends-with-ex-quiz/',
        after: '. Dorul de cineva și momentul potrivit pentru prietenie nu sunt același lucru.',
      },
    },
    bTighter: {
      imageAlt: 'Un telefon pus cu ecranul în jos pe o pătură maro, văzut de sus',
      heading: 'Ai nevoie de limite mai ferme în contactul pe care nu îl poți evita.',
      closingParagraphs: [
        'Nu trebuie să taci cu totul. Ai nevoie de mai puțin contact decât acum, cu limite mai clare la subiecte și ore.',
        'Răspunde când e necesar. Nu când te apasă singurătatea.',
      ],
    },
    bOk: {
      imageAlt: 'O fereastră de lemn deschisă într-un zid verde luminat de soare',
      heading: 'Contactul necesar pare în mare parte sub control.',
      paragraphs: [
        'Tot trebuie să vă coordonați și asta nu înseamnă că dai greș cu vindecarea. E varianta mai grea a distanței: practică, nu romantică.',
        'Păstrează mesajele practice. Dacă o conversație alunecă spre relație, încheie-o.',
        'Dacă predările sau discuțiile de serviciu încep să te lase cu o stare proastă ore în șir, revino și strânge limitele. Poți ajusta din mers.',
      ],
    },
  },
  cta: {
    headingPathA: 'Încerci să pui distanță între tine și persoana aceea?',
    headingPathB: 'Încerci ca treburile practice să nu se transforme în suferință?',
    copy: 'Breakup Reset te ajută să ții evidența zilelor fără contact, să observi cum te simți și să ai un jurnal privat. E gratuit.',
    button: 'Descarcă gratuit Breakup Reset',
  },
  announce: {
    pickConstraint: 'Alege ce vă mai leagă.',
    gotItFourQuestions: 'Am înțeles. Urmează patru întrebări.',
    question: (n, total) => `Întrebarea ${n} din ${total}`,
    resultAMore: 'Rezultat: probabil ai nevoie de mai multă distanță acum.',
    resultAOk: 'Rezultat: s-ar putea să nu fie nevoie încă de ruperea strictă a contactului.',
    resultBTighter: 'Rezultat: ai nevoie de limite mai ferme în contactul necesar.',
    resultBOk: 'Rezultat: contactul necesar pare în mare parte sub control.',
  },
  related: {
    heading: 'Alte teste pentru tine',
    items: [
      { href: '/breakup-reset/blog/ro/friends-with-ex-quiz/', title: 'Se poate o prietenie după despărțire? Test gratuit' },
      { href: '/breakup-reset/blog/ro/ready-to-date-again-quiz/', title: 'Sunt gata să ies din nou la întâlniri? Test gratuit' },
    ],
    footerLabel: 'Descarcă gratuit Breakup Reset',
  },
} satisfies NoContactQuizText;
