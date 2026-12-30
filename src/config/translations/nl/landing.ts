import type { LandingText } from '../../breakup-landing';

export default {
  title: 'Home',
  description: 'Geen twee relatiebreuken voelen hetzelfde. Krijg steun die bij je past.',
  heroHeading: 'Je bent op de juiste plek.',
  heroSubtitle: 'Geen twee relatiebreuken voelen hetzelfde. Krijg steun die bij je past.',
  androidCta: 'Android',
  iosCta: 'iOS',
  carouselLabel: 'Schermen van de app Breakup Reset',
  prevScreen: 'Vorig scherm',
  nextScreen: 'Volgend scherm',
  chooseScreen: 'Kies een scherm',
  showScreen: (n) => `Toon scherm ${n}`,
  statsLabel: 'De app in het kort',
  stats: [
    { value: '3', label: 'Uitdagingen per dag' },
    { value: '4', label: 'Herstelroutes' },
    { value: '100%', label: 'In je eigen tempo' },
  ],
  quizzesHeading: 'Gratis quizzen',
  quizzesIntro: 'Weet je niet wat je nu moet doen? Beantwoord dan eerst een paar vragen.',
  quizEyebrow: 'Gratis quiz',
  takeQuiz: 'Doe de quiz →',
  articlesHeading: 'Artikelen en inzichten',
  faqHeading: 'Veelgestelde vragen',
  faqItems: [
    {
      question: 'Hoelang duurt het om over een relatiebreuk heen te komen?',
      answer: 'Er is geen vaste termijn. Sommige dagen voelen zwaarder dan andere, en dat is normaal.',
    },
    {
      question: 'Is Breakup Reset een therapie-app?',
      answer: 'Nee. Het is een zelfhulptool voor je welzijn, geen klinische behandeling en geen therapie.',
    },
    {
      question: 'Is Breakup Reset gratis?',
      answer: 'Ja. Alle functies zijn gratis. Je kunt vrijwillig doneren om de app te steunen.',
    },
  ],
  heroSlideAlts: [
    'Kennismaking met Breakup Reset: stilstaan bij wat je voor je ex voelt',
    'Voorbeeld van de app Breakup Reset 2',
    'Voorbeeld van de app Breakup Reset 3',
    'Voorbeeld van de app Breakup Reset 4',
    'Voorbeeld van de app Breakup Reset 5',
  ],
  quizzes: [
    {
      title: 'Kan ik al vrienden zijn met mijn ex?',
      description: 'Vier ja-neevragen. Zie of je nog gehecht bent of er echt aan toe bent.',
      imageAlt: 'Twee overlappende hartvormen',
    },
    {
      title: 'Moet ik het contact verbreken?',
      description: 'Werkt ook als jullie kinderen, een huisdier of een huurcontract delen, niet alleen bij een schone breuk.',
      imageAlt: 'Een slagboom naast een kronkelend pad',
    },
    {
      title: 'Ben ik klaar om weer te daten?',
      description: 'Geen trucs met termijnen. Check of je iemand nieuws wilt, of alleen het missen wilt ontvluchten.',
      imageAlt: 'De omtrek van een bloem op een steel',
    },
  ],
} satisfies LandingText;
