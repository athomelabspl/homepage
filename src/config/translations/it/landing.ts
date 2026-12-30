import type { LandingText } from '../../breakup-landing';

export default {
  title: 'Home',
  description: 'Nessuna rottura è uguale a un’altra. Ricevi un sostegno che ti capisce.',
  heroHeading: 'Sei nel posto giusto.',
  heroSubtitle: 'Nessuna rottura è uguale a un’altra. Ricevi un sostegno che ti capisce.',
  androidCta: 'Android',
  iosCta: 'iOS',
  carouselLabel: 'Schermate dell’app Breakup Reset',
  prevScreen: 'Schermata precedente',
  nextScreen: 'Schermata successiva',
  chooseScreen: 'Scegli la schermata',
  showScreen: (n) => `Mostra la schermata ${n}`,
  statsLabel: 'L’app in breve',
  stats: [
    { value: '3', label: 'Sfide al giorno' },
    { value: '4', label: 'Percorsi di recupero' },
    { value: '100%', label: 'Al tuo ritmo' },
  ],
  quizzesHeading: 'Quiz gratuiti',
  quizzesIntro: 'Quando non sai cosa fare, rispondi prima a qualche domanda.',
  quizEyebrow: 'Quiz gratuito',
  takeQuiz: 'Fai il quiz →',
  articlesHeading: 'Articoli e spunti',
  faqHeading: 'Domande frequenti',
  faqItems: [
    {
      question: 'Quanto tempo ci vuole per superare una rottura?',
      answer: 'Non c’è una scadenza fissa. Alcuni giorni pesano più di altri, ed è normale.',
    },
    {
      question: 'Breakup Reset è un’app di terapia?',
      answer: 'No. È uno strumento di auto-aiuto per il benessere, non un trattamento clinico né una terapia.',
    },
    {
      question: 'Breakup Reset è gratis?',
      answer: 'Sì. Tutte le funzioni sono gratuite. Se vuoi, puoi fare una donazione per sostenere l’app.',
    },
  ],
  heroSlideAlts: [
    'Primi passi in Breakup Reset: notare cosa provi per l’ex',
    'Anteprima dell’app Breakup Reset 2',
    'Anteprima dell’app Breakup Reset 3',
    'Anteprima dell’app Breakup Reset 4',
    'Anteprima dell’app Breakup Reset 5',
  ],
  quizzes: [
    {
      title: 'È possibile un’amicizia con l’ex?',
      description: 'Quattro domande sì o no. Scopri se c’è ancora attaccamento o se l’amicizia può davvero funzionare.',
      imageAlt: 'Due sagome di cuore sovrapposte',
    },
    {
      title: 'Contatto zero: mi serve?',
      description: 'Vale anche se avete in comune figli, un animale o un affitto, non solo per le rotture nette.',
      imageAlt: 'Una sbarra accanto a un sentiero tortuoso',
    },
    {
      title: 'È il momento di tornare a uscire con qualcuno?',
      description: 'Niente regole sui tempi. Capisci se vuoi conoscere qualcuno o solo sfuggire alla nostalgia dell’ex.',
      imageAlt: 'La sagoma di un fiore sul suo stelo',
    },
  ],
} satisfies LandingText;
