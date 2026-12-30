import type { LandingText } from '../../breakup-landing';

export default {
  title: 'Acasă',
  description: 'Fiecare despărțire se simte altfel. Primești sprijin care ține cont de tine.',
  heroHeading: 'Ai ajuns unde trebuie.',
  heroSubtitle: 'Fiecare despărțire se simte altfel. Primești sprijin care ține cont de tine.',
  androidCta: 'Android',
  iosCta: 'iOS',
  carouselLabel: 'Ecrane din aplicația Breakup Reset',
  prevScreen: 'Ecranul anterior',
  nextScreen: 'Ecranul următor',
  chooseScreen: 'Alege ecranul',
  showScreen: (n) => `Arată ecranul ${n}`,
  statsLabel: 'Pe scurt despre aplicație',
  stats: [
    { value: '3', label: 'Provocări pe zi' },
    { value: '4', label: 'Căi de recuperare' },
    { value: '100%', label: 'În ritmul tău' },
  ],
  quizzesHeading: 'Teste gratuite',
  quizzesIntro: 'Când nu știi ce să faci mai departe, răspunde mai întâi la câteva întrebări.',
  quizEyebrow: 'Test gratuit',
  takeQuiz: 'Fă testul →',
  articlesHeading: 'Articole și idei',
  faqHeading: 'Întrebări frecvente',
  faqItems: [
    {
      question: 'Cât durează să treci peste o despărțire?',
      answer: 'Nu există un termen fix. Unele zile apasă mai greu decât altele și e normal.',
    },
    {
      question: 'Breakup Reset e o aplicație de terapie?',
      answer: 'Nu. Este un instrument de autoajutorare pentru starea de bine, nu un tratament clinic și nici terapie.',
    },
    {
      question: 'Breakup Reset e gratuită?',
      answer: 'Da. Toate funcțiile sunt gratuite. Poți dona opțional ca să susții aplicația.',
    },
  ],
  heroSlideAlts: [
    'Primii pași în Breakup Reset: observi ce simți față de persoana aceea',
    'Previzualizare a aplicației Breakup Reset 2',
    'Previzualizare a aplicației Breakup Reset 3',
    'Previzualizare a aplicației Breakup Reset 4',
    'Previzualizare a aplicației Breakup Reset 5',
  ],
  quizzes: [
    {
      title: 'Se poate o prietenie după despărțire?',
      description: 'Patru întrebări cu da sau nu. Vezi dacă atașamentul e încă acolo sau dacă chiar poate fi prietenie.',
      imageAlt: 'Două contururi de inimă suprapuse',
    },
    {
      title: 'Ar trebui să rup contactul?',
      description: 'Merge și dacă aveți în comun copii, un animal sau o chirie, nu doar când despărțirea e fără obligații.',
      imageAlt: 'O barieră lângă o potecă șerpuită',
    },
    {
      title: 'Sunt gata să ies din nou la întâlniri?',
      description: 'Fără reguli despre termene. Vezi dacă vrei să cunoști pe cineva sau doar să scapi de dor.',
      imageAlt: 'Conturul unei flori pe tulpină',
    },
  ],
} satisfies LandingText;
