import type { FriendsWithExQuizText } from '../../quizzes/friends-with-ex';

export default {
  title: 'È possibile un’amicizia con l’ex? Quiz gratuito',
  description:
    'Stai pensando a un’amicizia dopo la rottura? Fai questo breve quiz per capire se è il momento o se è solo la mancanza a parlare.',
  schemaDescription:
    'Un quiz di quattro domande per capire se è il momento di un’amicizia con l’ex o se c’è ancora attaccamento alla relazione.',
  faqItems: [
    {
      question: 'Posso avere un’amicizia con l’ex?',
      answer:
        'A volte sì, ma solo dopo che l’attaccamento romantico si è spento. Se un contatto ti fa ancora battere forte il cuore, riaccende la speranza di tornare insieme o risveglia la rabbia per la rottura, di solito l’amicizia prolunga il dolore invece di aiutarti a guarire.',
    },
    {
      question: 'Come capisco se è il momento di un’amicizia con l’ex?',
      answer:
        'Probabilmente è il momento quando puoi sentire che l’ex esce con un’altra persona senza un colpo secco, non aspetti delle scuse e non speri in segreto che l’amicizia porti a una riconciliazione.',
    },
    {
      question: 'Perché è così difficile restare in amicizia dopo una rottura?',
      answer:
        'L’attaccamento non si spegne da un giorno all’altro. Il tuo sistema nervoso può ancora vedere nell’ex una fonte di conforto e sicurezza. Un contatto da amici prima che quel legame si allenti può tenerti in un giro di ansia, rimuginio e false speranze.',
    },
  ],
  progress: { ariaLabel: 'Avanzamento del quiz', stepLabel: (n) => `Domanda ${n}` },
  landing: {
    heading: 'È davvero il momento di un’amicizia, o è solo nostalgia?',
    illustrationAlt: 'Due sagome di cuore sovrapposte',
    copy: 'Una persona può mancarti anche quando non è ancora il momento di un’amicizia.',
    followCopy: 'Rispondi con sincerità a queste 4 domande e guarda a che punto sei.',
    startButton: 'Inizia il quiz',
  },
  questions: [
    'Se ora sullo schermo del telefono comparisse il nome dell’ex, ti salirebbe subito il battito o sentiresti un vuoto allo stomaco?',
    'In fondo, una piccola parte di te spera che restando nella vita dell’ex prima o poi ti rivoglia?',
    'Se domani sapessi che l’ex esce felicemente con un’altra persona, ti farebbe male, nel corpo o nel cuore?',
    'Provi ancora rabbia per com’è finita, o ti accorgi di aspettare in segreto delle scuse?',
  ],
  questionOf: (current, total) => `Domanda ${current} di ${total}`,
  answers: { groupLabel: (n) => `Rispondi alla domanda ${n}`, yes: 'Sì', no: 'No' },
  results: {
    notReady: {
      imageAlt: 'Uno smartphone a faccia in giù su una coperta marrone, visto dall’alto',
      heading: 'Non è ancora il momento di un’amicizia.',
      paragraphs: [
        'L’attaccamento c’è ancora, ed è del tutto normale. Non stai sbagliando niente.',
        'Quello che vuoi adesso probabilmente non è amicizia. È la vicinanza di prima. Restare in amicizia mentre fa ancora male di solito tiene aperta la ferita.',
        'Prendere spazio non vuol dire arrendersi. Vuol dire darti il modo di guarire.',
      ],
    },
    ready: {
      imageAlt: 'Una finestra di legno spalancata su un muro verde pieno di sole',
      heading: 'Forse è davvero il momento.',
      paragraphs: [
        'Sembra che la parte romantica di questo legame sia ormai alle spalle.',
        'Non aspetti delle scuse, non speri di tornare insieme e non ti irrigidisci ogni volta che pensi al futuro dell’ex.',
        'Se vuoi farti vivo in amicizia, probabilmente ora hai più stabilità per farlo. Tieni solo chiari i tuoi confini.',
      ],
    },
  },
  cta: {
    heading: 'L’idea di restare «solo amici» ti gira ancora in testa?',
    copy: 'Breakup Reset ti aiuta a tenere il contatto zero, ad ascoltarti e a tenere un diario privato. È gratis.',
    button: 'Scarica Breakup Reset gratis',
  },
  announce: {
    start: (total) => `Domanda 1 di ${total}`,
    question: (n, total) => `Domanda ${n} di ${total}`,
    notReady: 'Risultato: non è ancora il momento di un’amicizia.',
    ready: 'Risultato: forse è davvero il momento di un’amicizia.',
  },
  related: {
    heading: 'Altri quiz per te',
    items: [
      { href: '/breakup-reset/blog/it/should-i-do-no-contact-quiz/', title: 'Contatto zero: mi serve? Quiz gratuito' },
      { href: '/breakup-reset/blog/it/ready-to-date-again-quiz/', title: 'È il momento di tornare a uscire con qualcuno? Quiz gratuito' },
    ],
    footerLabel: 'Scarica Breakup Reset gratis',
  },
} satisfies FriendsWithExQuizText;
