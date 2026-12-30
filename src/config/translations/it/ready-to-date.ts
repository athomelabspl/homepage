import type { ReadyToDateQuizText } from '../../quizzes/ready-to-date-again';

export default {
  title: 'È il momento di tornare a uscire con qualcuno? Quiz gratuito',
  description:
    'Nessuna regola dei tre mesi. Quattro domande per capire se vuoi conoscere qualcuno o solo sfuggire alla mancanza dell’ex. Anche se speri ancora, cresci figli in comune o hai già incontrato qualcuno.',
  schemaDescription:
    'Un breve quiz per capire se vuoi frequentare una persona nuova o se cerchi soprattutto di non sentire la mancanza dell’ex. Vale anche se speri ancora, cresci figli in comune o hai già incontrato qualcuno.',
  ogImageAlt: 'Una persona da sola su una panchina, davanti a un viale di querce',
  faqItems: [
    {
      question: 'C’è un tempo giusto da aspettare prima di uscire di nuovo con qualcuno?',
      answer:
        'Nessun numero vale per tutti. Ad alcune persone servono mesi. Altre stanno bene prima. Conta di più il motivo per cui vuoi uscire: curiosità per una persona nuova o fuga dalla mancanza dell’ex.',
    },
    {
      question: 'Le storie di ripiego sono sempre una cattiva idea?',
      answer:
        'Non sempre. Ad alcune persone tornare a uscire aiuta a ritrovarsi e a pensare meno all’ex. Per altre è un modo di evitare un dolore che poi si ripresenta. Questo quiz riguarda in quale dei due casi potresti essere adesso.',
    },
    {
      question: 'Posso uscire con qualcuno se l’ex mi manca ancora?',
      answer:
        'La mancanza non vuol dire per forza fermarsi. Vuol dire fare attenzione a se guida ancora le tue scelte: chi scegli sulle app, cosa confronti, se speri che l’ex ti veda.',
    },
    {
      question: 'E se spero ancora di tornare insieme?',
      answer:
        'È una speranza umana. Uscire con qualcuno mentre ti ci aggrappi spesso ti tiene in sospeso. Puoi volere indietro l’ex e scegliere comunque una pausa dagli appuntamenti finché non sai cosa vuoi tu.',
    },
    {
      question: 'Posso uscire con qualcuno se cresciamo figli insieme o restiamo in contatto?',
      answer:
        'Sì. Lo fanno in tanti. Aiuta tenere le questioni pratiche separate dalla vita sentimentale ed essere sinceri con le persone nuove quando è il momento. Non serve che l’ex esca del tutto dalla tua vita. Serve che non sia più la storia principale nella tua testa.',
    },
    {
      question: 'Sto già uscendo con qualcuno. Il quiz fa per me?',
      answer:
        'Sì. La domanda onesta è se hai un dialogo sincero, con te e con l’altra persona, su quanta parte del tuo cuore è ancora altrove.',
    },
    {
      question: 'E se stavo bene finché ho saputo che l’ex esce con qualcuno?',
      answer:
        'Può far male anche quando stai andando bene. Una brutta giornata non cancella i progressi. Se ti butta giù per giorni e cambia ogni decisione, vale la pena notarlo.',
    },
    {
      question: 'Non mi sento al sicuro vicino all’ex. Basta questo quiz?',
      answer:
        'No. Se non ti senti al sicuro, punta sul sostegno di persone di cui ti fidi o di un professionista. Questo quiz è per la zona confusa di mezzo, non per il pericolo.',
    },
  ],
  progress: { ariaLabel: 'Avanzamento del quiz', stepLabel: (n) => `Domanda ${n}` },
  landing: {
    heading: 'Hai voglia di uscire di nuovo con qualcuno, o ti pesa la solitudine?',
    illustrationAlt: 'La sagoma di un fiore sul suo stelo',
    copy: 'Non esiste una tabella di marcia perfetta. Ad alcune persone serve una lunga pausa. Altre stanno bene prima. Conta se vuoi conoscere una persona nuova o smettere di sentire quello che senti per l’ex.',
    followCopy: 'Quattro domande sì o no, con risposte sincere. Senza account.',
    startButton: 'Inizia il quiz',
  },
  constraintPanel: {
    eyebrow: 'Prima di tutto, la tua situazione',
    heading: 'A che punto sei adesso?',
    copy: 'Scegli l’opzione più vicina.',
    helper: 'Non c’è una risposta perfetta. Scegli quella che oggi senti vera. Puoi rifare il quiz il mese prossimo.',
  },
  constraints: [
    { id: 'hope', label: 'Spero ancora che torneremo insieme' },
    { id: 'fresh', label: 'È finita da poco e brucia ancora' },
    { id: 'contact', label: 'Dobbiamo restare in contatto (figli, lavoro ecc.)' },
    { id: 'new', label: 'Sto già sentendo o frequentando qualcuno' },
    { id: 'steady', label: 'È passato un po’ e sto esplorando' },
  ],
  question4ByConstraint: {
    hope: 'Esci con qualcuno anche per ingelosire l’ex, o per dimostrare che hai voltato pagina?',
    fresh: 'Esci con qualcuno soprattutto perché il silenzio e il dolore sembrano insopportabili, non perché vuoi conoscere qualcuno?',
    contact: 'Ai primi appuntamenti finisci per parlare dell’ex o della rottura più di quanto volevi?',
    new: 'Se questa nuova persona ti chiedesse cosa provi ancora per l’ex, ti verrebbe il panico o la voglia di scappare?',
    steady: 'Esci con qualcuno soprattutto perché detesti la solitudine, non per curiosità verso una persona nuova?',
  },
  questionsShared: [
    'Speri che una persona nuova faccia passare la mancanza dell’ex?',
    'Confronti ancora con l’ex le persone che incontri?',
    'Se scoprissi che l’ex frequenta un’altra persona, ti rovinerebbe tutta la giornata?',
  ],
  questionOf: (current, total) => `Domanda ${current} di ${total}`,
  answers: { groupLabel: (n) => `Rispondi alla domanda ${n}`, yes: 'Sì', no: 'No' },
  results: {
    slowDown: {
      imageAlt: 'Uno smartphone a faccia in giù su una coperta marrone, visto dall’alto',
      heading: 'Forse per ora è meglio rallentare.',
      introParagraphs: [
        'Volere vicinanza dopo una rottura è normale. Questo non è un giudizio su quanto vali.',
        'In questo momento uscire con qualcuno potrebbe essere un modo di saltare le emozioni difficili, non di incontrare una persona. Può far stare bene per un po’ e lasciarti comunque in stallo più avanti.',
        'Non devi per forza aver superato la storia. La domanda è se l’ex è ancora il motivo principale per cui scorri le app.',
      ],
      closingParagraph:
        'Se puoi, metti un po’ più di spazio tra te e l’ex. Scrivi cosa vuoi davvero dagli appuntamenti. Puoi rifare il quiz tra qualche settimana.',
    },
    goSlow: {
      heading: 'Segnali contrastanti. Se esci con qualcuno, fallo senza pressioni.',
      introParagraphs: [
        'Un po’ di attaccamento all’ex c’è ancora. Questo non vuol dire per forza fermarsi.',
        'Un caffè va bene. Un’intera trama di coppia al secondo appuntamento è tanto. Nota se provi curiosità per la persona che hai davanti, non solo sollievo perché qualcuno ti dà attenzione.',
        'Un’ondata di tristezza dopo un bell’appuntamento non vuol dire che hai fallito. Vuol dire che sei un essere umano.',
      ],
      closingParagraph:
        'Dopo ogni appuntamento chiediti: volevo compagnia o volevo distrarmi? Non c’è una risposta sbagliata. Ti serve solo sapere la verità.',
    },
    ready: {
      imageAlt: 'Una finestra di legno spalancata su un muro verde pieno di sole',
      heading: 'Forse ora hai più stabilità per tornare a frequentare qualcuno.',
      paragraphs: [
        'Non è un invito ad avere fretta e non è una promessa che sarà facile.',
        'Il momento giusto è una direzione, non un traguardo. Possono ancora capitare brutte giornate, canzoni che colpiscono male o un martedì qualunque che fa soffrire.',
        'Ascoltati con sincerità se qualcosa riaccende vecchi sentimenti. Non devi a nessuno la recita di una guarigione completa.',
        'Frequenta qualcuno in un modo giusto per te e per l’altra persona. La curiosità è un buon segno. La ricerca di un salvataggio no.',
      ],
    },
  },
  slowDownTips: {
    hope: 'Uscire con qualcuno mentre una parte di te spera di tornare insieme di solito ti tiene in un limbo. Fa male, ma non c’è niente di cui vergognarsi.',
    fresh: 'Quando tutto brucia ancora, è comprensibile voler sostituire quello che senti. Non vuol dire sempre che è il momento.',
    contact: 'Puoi frequentare qualcuno mentre crescete figli o vi organizzate. È più difficile se emotivamente vivi ancora nella vecchia relazione.',
    new: 'Forse devi a te e a questa persona una conversazione sincera su dove si trova ancora il tuo cuore.',
    steady: 'Dalle risposte sembra che l’ex occupi ancora molto spazio. Un po’ più di tempo per te potrebbe aiutare, prima di investire in una persona nuova.',
  },
  goSlowFreshTip:
    'Una notizia sull’ex probabilmente farebbe ancora male. È prevedibile così presto. Nota solo se uscire con qualcuno ti aiuta a guarire o a evitare.',
  cta: {
    tierSlowDown: 'Non sai ancora cosa vuoi dagli appuntamenti?',
    tierGoSlow: 'Vuoi frequentare qualcuno senza perderti per strada?',
    tierReady: 'Vuoi continuare ad ascoltarti con sincerità mentre frequenti qualcuno?',
    copy: 'Breakup Reset ti aiuta ad ascoltarti e a tenere un diario privato. È gratis.',
    button: 'Scarica Breakup Reset gratis',
  },
  announce: {
    pickWhereAreYou: 'Scegli a che punto sei adesso.',
    gotItFourQuestions: 'Perfetto. Ora quattro domande.',
    question: (n, total) => `Domanda ${n} di ${total}`,
    resultSlowDown: 'Risultato: forse per ora è meglio rallentare.',
    resultGoSlow: 'Risultato: segnali contrastanti. Se esci con qualcuno, vai piano.',
    resultReady: 'Risultato: forse ora hai più stabilità per tornare a frequentare qualcuno.',
  },
  related: {
    heading: 'Altri quiz per te',
    items: [
      { href: '/breakup-reset/blog/it/friends-with-ex-quiz/', title: 'È possibile un’amicizia con l’ex? Quiz gratuito' },
      { href: '/breakup-reset/blog/it/should-i-do-no-contact-quiz/', title: 'Contatto zero: mi serve? Quiz gratuito' },
    ],
    footerLabel: 'Scarica Breakup Reset gratis',
  },
} satisfies ReadyToDateQuizText;
