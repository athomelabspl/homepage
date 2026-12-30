import type { FriendsWithExQuizText } from '../../quizzes/friends-with-ex';

export default {
  title: 'Se poate o prietenie după despărțire? Test gratuit',
  description:
    'Te gândești la o prietenie cu persoana de care te-ai despărțit? Fă testul scurt și vezi dacă e momentul sau dacă, de fapt, îți lipsește persoana aceea.',
  schemaDescription:
    'Un test cu patru întrebări care arată dacă e loc pentru o prietenie cu persoana de care te-ai despărțit sau dacă atașamentul e încă acolo.',
  faqItems: [
    {
      question: 'Pot avea o prietenie cu persoana de care m-am despărțit?',
      answer:
        'Uneori, dar numai după ce atașamentul romantic s-a stins. Dacă un mesaj încă îți accelerează pulsul, îți trezește speranța unei împăcări sau îți aduce furia legată de despărțire, o prietenie de obicei prelungește durerea în loc să te ajute să te vindeci.',
    },
    {
      question: 'Cum știu dacă e momentul pentru o prietenie?',
      answer:
        'Probabil e momentul când poți auzi că persoana aceea iese cu altcineva fără să te lovească puternic, nu aștepți scuze și nu speri în secret că prietenia va duce la împăcare.',
    },
    {
      question: 'De ce e atât de greu să rămâi în prietenie după o despărțire?',
      answer:
        'Atașamentul nu se stinge peste noapte. Sistemul tău nervos poate încă să vadă persoana aceea ca pe o sursă de alinare și siguranță. O legătură doar prietenească, înainte ca acel atașament să slăbească, te poate ține într-un cerc de anxietate, gânduri repetitive și speranțe false.',
    },
  ],
  progress: { ariaLabel: 'Progresul testului', stepLabel: (n) => `Întrebarea ${n}` },
  landing: {
    heading: 'Chiar e momentul pentru o prietenie sau doar îți lipsește persoana aceea?',
    illustrationAlt: 'Două contururi de inimă suprapuse',
    copy: 'Poți să simți dor de cineva și totuși să nu fie încă momentul pentru prietenie.',
    followCopy: 'Răspunde sincer la aceste 4 întrebări și vezi unde te afli de fapt.',
    startButton: 'Începe testul',
  },
  questions: [
    'Dacă numele acelei persoane ar apărea acum pe ecranul telefonului, ți-ar sări inima din piept sau ți s-ar strânge stomacul?',
    'În adâncul sufletului, o mică parte din tine speră că, dacă rămâi în viața acelei persoane, într-un final va înțelege că te vrea înapoi?',
    'Dacă mâine ți-ar spune că are o relație nouă și e fericire mare, te-ar durea, fizic sau sufletește?',
    'Încă simți furie pentru felul în care s-a terminat sau te surprinzi așteptând în secret niște scuze?',
  ],
  questionOf: (current, total) => `Întrebarea ${current} din ${total}`,
  answers: { groupLabel: (n) => `Răspunde la întrebarea ${n}`, yes: 'Da', no: 'Nu' },
  results: {
    notReady: {
      imageAlt: 'Un telefon pus cu ecranul în jos pe o pătură maro, văzut de sus',
      heading: 'Încă nu e momentul pentru prietenie.',
      paragraphs: [
        'Atașamentul e încă acolo și e perfect normal. Nu faci nimic greșit.',
        'Ce vrei acum probabil nu e prietenie. E apropierea pe care o aveați înainte. O prietenie cât încă te doare ține de obicei rana deschisă.',
        'Distanța nu înseamnă că renunți la cineva. Înseamnă că îți faci loc să te vindeci.',
      ],
    },
    ready: {
      imageAlt: 'O fereastră de lemn deschisă într-un zid verde luminat de soare',
      heading: 'S-ar putea să fie loc pentru prietenie.',
      paragraphs: [
        'Se pare că ai depășit partea romantică a acestei legături.',
        'Nu aștepți scuze, nu speri la o împăcare și nu te încordezi de fiecare dată când te gândești la viitorul acelei persoane.',
        'Dacă vrei să dai un semn ca în prietenie, probabil ai acum mai multă liniște pentru asta. Doar păstrează limitele clare.',
      ],
    },
  },
  cta: {
    heading: 'Încă te ții de ideea „doar prieteni”?',
    copy: 'Breakup Reset te ajută să ții evidența zilelor fără contact, să observi cum te simți și să ai un jurnal privat. E gratuit.',
    button: 'Descarcă gratuit Breakup Reset',
  },
  announce: {
    start: (total) => `Întrebarea 1 din ${total}`,
    question: (n, total) => `Întrebarea ${n} din ${total}`,
    notReady: 'Rezultat: încă nu e momentul pentru prietenie.',
    ready: 'Rezultat: s-ar putea să fie loc pentru prietenie.',
  },
  related: {
    heading: 'Alte teste pentru tine',
    items: [
      { href: '/breakup-reset/blog/ro/should-i-do-no-contact-quiz/', title: 'Ar trebui să rup contactul? Test gratuit' },
      { href: '/breakup-reset/blog/ro/ready-to-date-again-quiz/', title: 'Sunt gata să ies din nou la întâlniri? Test gratuit' },
    ],
    footerLabel: 'Descarcă gratuit Breakup Reset',
  },
} satisfies FriendsWithExQuizText;
