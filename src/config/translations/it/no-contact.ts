import type { NoContactQuizText } from '../../quizzes/no-contact';

export default {
  title: 'Contatto zero: mi serve? Quiz gratuito',
  description:
    'Non sai se ti serve il silenzio totale o solo confini più netti? Quattro domande veloci, anche se avete in comune figli, un animale o un affitto.',
  schemaDescription:
    'Un breve quiz per capire se ti serve il contatto zero, un contatto ridotto con confini più netti o meno contatto di adesso, anche dopo rotture con figli, animali o questioni pratiche in comune.',
  ogImageAlt: 'Una persona a un bivio di un sentiero nel bosco, vista dall’alto',
  faqItems: [
    {
      question: 'Dopo una rottura serve a tutti il contatto zero?',
      answer:
        'No. A tante persone fa bene ridurre i contatti. Se avete in comune figli, un posto di lavoro o un affitto, il silenzio totale può non essere realistico. Di solito l’obiettivo è meno contatto di adesso, con confini più chiari dove il contatto deve restare.',
    },
    {
      question: 'Posso fare contatto zero se abbiamo figli?',
      answer:
        'Non puoi sparire, ma puoi limitarti alle questioni pratiche: orari, scuola, salute. Breve. Non discutete della relazione nella chat sui figli.',
    },
    {
      question: 'E se abbiamo un animale in comune?',
      answer:
        'Stessa idea: consegne, veterinario, con chi sta questa settimana. Niente foto quotidiane per tenere vivo il legame. Se l’affido condiviso continua a riaprire la ferita, va bene ripensare l’accordo.',
    },
    {
      question: 'Guardare l’Instagram dell’ex conta come contatto?',
      answer:
        'Per guarire, di solito sì. Il corpo spesso reagisce allo stesso modo, che tu scriva o che scorra. «Tecnicamente non scrivo» ma controllare il profilo ogni giorno non è una gran pausa.',
    },
    {
      question: 'Il contatto zero è solo un trucco per riconquistare l’ex?',
      answer:
        'Online lo vendono così. La distanza aiuta di più quando la prendi per la tua ripresa, non come tattica per farti desiderare.',
    },
    {
      question: 'E se ho già scritto?',
      answer: 'Segna cosa ha fatto scattare il messaggio e vai avanti. Un messaggio non vuol dire tornare a zero.',
    },
    {
      question: 'E se per ora viviamo ancora insieme?',
      answer:
        'Nel quiz scegli Casa o cose in comune. Parlate solo del trasloco finché una delle due persone non trova un altro posto. Sono confini stretti temporanei, non per sempre.',
    },
    {
      question: 'Non mi sento al sicuro vicino all’ex. Basta questo quiz?',
      answer:
        'No. Se non ti senti al sicuro, la distanza non è facoltativa. Cerca il sostegno di una persona di cui ti fidi o di un professionista. Questo quiz è per la zona confusa di mezzo, non per il pericolo.',
    },
  ],
  progress: { ariaLabel: 'Avanzamento del quiz', stepLabel: (n) => `Domanda ${n}` },
  landing: {
    heading: 'Ti serve il silenzio totale, o solo meno contatto di adesso?',
    illustrationAlt: 'Una sbarra accanto a un sentiero tortuoso',
    copy: 'Tutti dicono «fai contatto zero». Non sempre è realistico. Se avete in comune figli, un cane o un affitto, forse ti serve un contatto ridotto: breve, pratico, senza parlare della relazione.',
    followCopy: 'Quattro domande sì o no, con risposte sincere. Senza account.',
    startButton: 'Inizia il quiz',
  },
  constraintPanel: {
    eyebrow: 'Prima di tutto, la tua situazione',
    heading: 'Cosa ti lega ancora all’ex?',
    copy: 'Scegli l’opzione più vicina. Cambia solo le domande che ricevi, non il valore di quello che provi.',
    helper: 'Le amicizie in comune non contano come «dover restare in contatto». Se è il legame principale, scegli Niente di pratico.',
  },
  constraints: [
    { id: 'none', label: 'Niente di pratico' },
    { id: 'kids', label: 'Figli o genitorialità condivisa' },
    { id: 'pets', label: 'Un animale in comune' },
    { id: 'housing', label: 'Casa o cose in comune' },
    { id: 'work', label: 'Lavoro o studio' },
    { id: 'other', label: 'Altre questioni pratiche' },
  ],
  constraintTips: {
    kids: 'Limitati a orari, scuola e salute. Breve e pratico. Non elaborare la rottura nella chat sui figli. Tienilo per una persona amica o per il diario.',
    pets: 'Solo consegne e veterinario. Niente messaggi del tipo «volevo solo dirti che gli manchi». Se ogni scambio ti distrugge, forse l’affido condiviso ti fa più male che bene. È lecito che l’animale resti a una sola persona o che delle consegne si occupi qualcun altro.',
    housing: 'Accordatevi sugli orari per ritirare le cose. Niente «possiamo parlare di noi» mentre il trasloco è ancora in corso.',
    work: 'Solo lavoro. Niente chiacchiere fuori orario che in realtà riguardano voi due.',
    other: 'Soldi, pratiche legali, spese comuni: solo i fatti. Nessun messaggio in più per riempire il silenzio.',
  },
  questionsPathA: [
    'Nell’ultima settimana, dopo un messaggio, una chiamata o un incontro, il malessere è durato ore e non solo qualche minuto?',
    'Controlli i suoi social, rileggi vecchi messaggi o chiedi agli amici in comune come sta?',
    'Una parte di te spera ancora che cambi idea o che torni?',
    'Quando ti fai sentire, di solito è perché ti manca la sensazione di ricevere risposta, non perché ti serva davvero qualcosa?',
  ],
  questionsPathB: [
    'I messaggi pratici (orari, affitto, animale, lavoro) finiscono spesso in discorsi sulla relazione o in litigi?',
    'Scrivi per questioni pratiche più spesso di quanto serva davvero?',
    'Dopo un contatto obbligato, ripassi la conversazione in testa, controlli se è arrivata la risposta o stai male per ore?',
    'Usi il «dobbiamo organizzarci» come motivo per mantenere una vicinanza emotiva?',
  ],
  questionOf: (current, total) => `Domanda ${current} di ${total}`,
  answers: { groupLabel: (n) => `Rispondi alla domanda ${n}`, yes: 'Sì', no: 'No' },
  results: {
    aMore: {
      imageAlt: 'Uno smartphone a faccia in giù su una coperta marrone, visto dall’alto',
      heading: 'Probabilmente adesso ti serve più distanza.',
      paragraphs: [
        'Il contatto, o il quasi contatto, ti costa. È un’informazione utile, non un difetto di carattere.',
        'Non devi annunciare niente né fare discorsi. Silenzia le sue notifiche. Smetti di controllare il profilo. Posa il telefono quando ti viene voglia di «vedere solo cosa fa».',
        'Se ti scappa un messaggio, segna cosa l’ha fatto partire e vai avanti. Un messaggio non cancella i tuoi progressi.',
        'La distanza funziona meglio quando la prendi per te, non per farti desiderare.',
      ],
    },
    aOk: {
      imageAlt: 'Una finestra di legno spalancata su un muro verde pieno di sole',
      heading: 'Forse il contatto zero rigido non serve ancora.',
      paragraphs: [
        'Dalle risposte sembra che per ora il contatto non ti stia travolgendo. Può cambiare. Ricontrolla come va tra una settimana.',
        'Continua a chiederti con sincerità perché ti fai sentire: abitudine, speranza o qualcosa che ti serve davvero.',
      ],
      friendQuizLink: {
        before: 'Stai pensando piuttosto a un’amicizia? ',
        linkText: 'Fai il quiz sull’amicizia con l’ex',
        href: '/breakup-reset/blog/it/friends-with-ex-quiz/',
        after: '. La mancanza di una persona e il momento giusto per un’amicizia non sono la stessa cosa.',
      },
    },
    bTighter: {
      imageAlt: 'Uno smartphone a faccia in giù su una coperta marrone, visto dall’alto',
      heading: 'Ti servono confini più netti nel contatto che non puoi evitare.',
      closingParagraphs: [
        'Non serve il silenzio completo. Ti serve meno contatto di adesso, con limiti più chiari su argomenti e orari.',
        'Rispondi quando devi. Non quando senti la solitudine.',
      ],
    },
    bOk: {
      imageAlt: 'Una finestra di legno spalancata su un muro verde pieno di sole',
      heading: 'Il contatto necessario sembra in gran parte sotto controllo.',
      paragraphs: [
        'Dovete ancora organizzarvi, e questo non vuol dire che stai fallendo nel guarire. È la versione più difficile della distanza: pratica, non romantica.',
        'Tieni i messaggi sul pratico. Se una conversazione scivola verso la relazione, chiudila.',
        'Se le consegne o le chat di lavoro cominciano a farti stare male per ore, torna qui e stringi i confini. Puoi aggiustare strada facendo.',
      ],
    },
  },
  cta: {
    headingPathA: 'Stai cercando di mettere spazio tra te e l’ex?',
    headingPathB: 'Vuoi evitare che le questioni pratiche tornino a farti soffrire?',
    copy: 'Breakup Reset ti aiuta a tenere il contatto zero, ad ascoltarti e a tenere un diario privato. È gratis.',
    button: 'Scarica Breakup Reset gratis',
  },
  announce: {
    pickConstraint: 'Scegli cosa ti lega ancora all’ex.',
    gotItFourQuestions: 'Perfetto. Ora quattro domande.',
    question: (n, total) => `Domanda ${n} di ${total}`,
    resultAMore: 'Risultato: probabilmente adesso ti serve più distanza.',
    resultAOk: 'Risultato: forse il contatto zero rigido non serve ancora.',
    resultBTighter: 'Risultato: ti servono confini più netti nel contatto necessario.',
    resultBOk: 'Risultato: il contatto necessario sembra in gran parte sotto controllo.',
  },
  related: {
    heading: 'Altri quiz per te',
    items: [
      { href: '/breakup-reset/blog/it/friends-with-ex-quiz/', title: 'È possibile un’amicizia con l’ex? Quiz gratuito' },
      { href: '/breakup-reset/blog/it/ready-to-date-again-quiz/', title: 'È il momento di tornare a uscire con qualcuno? Quiz gratuito' },
    ],
    footerLabel: 'Scarica Breakup Reset gratis',
  },
} satisfies NoContactQuizText;
