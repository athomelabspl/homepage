import type { NoContactQuizText } from '../../quizzes/no-contact';

export default {
  title: 'Moet ik het contact verbreken? Gratis quiz',
  description:
    'Weet je niet of je helemaal geen contact nodig hebt, of alleen strakkere grenzen? Vier korte vragen, ook als jullie kinderen, een huisdier of een huurcontract delen.',
  schemaDescription:
    'Een korte quiz om te zien of je helemaal geen contact nodig hebt, strakker beperkt contact, of minder contact dan nu, ook na een breuk met kinderen, huisdieren of gedeelde zaken.',
  ogImageAlt: 'Iemand op een splitsing in een bospad, van bovenaf gezien',
  faqItems: [
    {
      question: 'Moet iedereen na een breuk het contact verbreken?',
      answer:
        'Nee. Voor veel mensen helpt minder contact. Als jullie kinderen, een werkplek of een huurcontract delen, is volledige stilte misschien niet haalbaar. Het doel is meestal minder contact dan nu, met duidelijkere grenzen waar contact moet blijven.',
    },
    {
      question: 'Kan ik geen contact houden als we kinderen hebben?',
      answer:
        'Verdwijnen kan niet, maar je kunt het contact beperken tot wat geregeld moet worden: haaltijden, school, gezondheid. Houd het kort. Werk de relatie niet uit in de app-groep over de kinderen.',
    },
    {
      question: 'En als we een huisdier delen?',
      answer:
        'Hetzelfde idee: overdrachten, dierenartsbezoek, bij wie het dier deze week is. Geen dagelijkse foto’s om dichtbij te blijven. Als de gedeelde zorg de wond steeds opnieuw openrijt, mag je de afspraak heroverwegen.',
    },
    {
      question: 'Telt het als contact als ik de Instagram van mijn ex bekijk?',
      answer:
        'Voor je herstel meestal wel. Je lichaam reageert vaak hetzelfde, of je nu appt of scrolt. ‘Technisch gezien stuur ik niets’ terwijl je elke dag het profiel bekijkt, is niet echt een pauze.',
    },
    {
      question: 'Is geen contact gewoon een truc om mijn ex terug te krijgen?',
      answer:
        'Zo wordt het online verkocht. Afstand helpt het meest als je het voor je eigen herstel doet, niet als tactiek zodat je ex je gaat missen.',
    },
    {
      question: 'En als ik al een berichtje heb gestuurd?',
      answer: 'Schrijf op wat het uitlokte en ga door. Eén bericht betekent niet dat je weer op nul staat.',
    },
    {
      question: 'En als we voorlopig nog samenwonen?',
      answer:
        'Kies in de quiz Woning of spullen. Praat alleen over de verhuizing tot iemand een nieuwe plek heeft. Het zijn tijdelijke strakke grenzen, niet voor altijd.',
    },
    {
      question: 'Ik voel me niet veilig bij mijn ex. Is deze quiz genoeg?',
      answer:
        'Nee. Als je je niet veilig voelt, is afstand geen keuze maar een noodzaak. Zoek steun bij iemand die je vertrouwt of bij een professional. Deze quiz is voor het rommelige tussengebied, niet voor gevaar.',
    },
  ],
  progress: { ariaLabel: 'Voortgang van de quiz', stepLabel: (n) => `Vraag ${n}` },
  landing: {
    heading: 'Heb je volledige stilte nodig, of gewoon minder contact dan nu?',
    illustrationAlt: 'Een slagboom naast een kronkelend pad',
    copy: 'Iedereen zegt ‘verbreek het contact’. Dat is niet altijd haalbaar. Als jullie kinderen, een hond of een huurcontract delen, heb je misschien beperkt contact nodig: kort, praktisch, niet over de relatie.',
    followCopy: 'Vier eerlijke ja-neevragen. Geen account nodig.',
    startButton: 'Start de quiz',
  },
  constraintPanel: {
    eyebrow: 'Eerst je situatie',
    heading: 'Wat verbindt je nog met je ex?',
    copy: 'Kies wat het dichtst in de buurt komt. Dit verandert alleen welke vragen je krijgt, niet of je gevoelens tellen.',
    helper: 'Gezamenlijke vrienden tellen niet als ‘contact moeten houden’. Is dat de belangrijkste band, kies dan Niets praktisch.',
  },
  constraints: [
    { id: 'none', label: 'Niets praktisch' },
    { id: 'kids', label: 'Kinderen of co-ouderschap' },
    { id: 'pets', label: 'Een gedeeld huisdier' },
    { id: 'housing', label: 'Woning of spullen' },
    { id: 'work', label: 'Werk of studie' },
    { id: 'other', label: 'Andere praktische zaken' },
  ],
  constraintTips: {
    kids: 'Houd het bij ophalen, school en gezondheid. Kort en praktisch. Verwerk de breuk niet in het gesprek over de kinderen. Bewaar dat voor een vriend of je dagboek.',
    pets: 'Alleen overdrachten en de dierenarts. Sla de berichtjes als ‘wou even zeggen dat je gemist wordt’ over. Als elke wissel je sloopt, doet de gedeelde zorg je misschien meer kwaad dan goed. Dat één van jullie het dier houdt, of dat een vriend de overdracht doet, mag.',
    housing: 'Spreek tijden af om spullen op te halen. Geen ‘kunnen we over ons praten’ terwijl er nog wordt verhuisd.',
    work: 'Alleen werkzaken. Geen geklets na werktijd dat eigenlijk over jullie twee gaat.',
    other: 'Geld, juridisch, gedeelde rekeningen: alleen feiten. Geen extra berichtjes om de stilte te vullen.',
  },
  questionsPathA: [
    'Heb je je de afgelopen week na een bericht, telefoontje of ontmoeting urenlang slechter gevoeld, niet maar een paar minuten?',
    'Bekijk je de socials van je ex, herlees je oude berichten of vraag je gezamenlijke vrienden hoe het gaat?',
    'Hoopt een deel van je nog dat je ex van gedachten verandert of terugkomt?',
    'Als je contact zoekt, is dat dan meestal omdat je het gevoel van een antwoord mist, niet omdat je echt iets nodig hebt?',
  ],
  questionsPathB: [
    'Loopt praktisch contact (haaltijden, huur, huisdier, werk) vaak uit op gesprekken over de relatie of op ruzie?',
    'Stuur je vaker berichten over praktische zaken dan echt nodig is?',
    'Speel je na verplicht contact het gesprek opnieuw af, kijk je steeds of er antwoord is of voel je je urenlang slechter?',
    'Gebruik je ‘we moeten dingen regelen’ als reden om emotioneel dichtbij te blijven?',
  ],
  questionOf: (current, total) => `Vraag ${current} van ${total}`,
  answers: { groupLabel: (n) => `Beantwoord vraag ${n}`, yes: 'Ja', no: 'Nee' },
  results: {
    aMore: {
      imageAlt: 'Een smartphone met het scherm naar beneden op een bruine deken, van bovenaf gezien',
      heading: 'Je hebt nu waarschijnlijk meer afstand nodig.',
      paragraphs: [
        'Contact, of bijna-contact, kost je iets. Dat is nuttige informatie, geen karakterfout.',
        'Je hoeft niets aan te kondigen en geen toespraak te houden. Zet de meldingen van je ex uit. Stop met het profiel bekijken. Leg je telefoon weg als je ‘even wilt zien wat je ex aan het doen is’.',
        'Glipt er toch een berichtje uit, schrijf dan op wat het uitlokte en ga door. Eén bericht wist je vooruitgang niet uit.',
        'Afstand werkt het best als je het voor jezelf doet, niet zodat je ex je gaat missen.',
      ],
    },
    aOk: {
      imageAlt: 'Een houten raam dat openstaat in een groene muur vol zonlicht',
      heading: 'Helemaal geen contact is misschien nog niet nodig.',
      paragraphs: [
        'Uit je antwoorden blijkt dat het contact je nu niet onderuit haalt. Dat kan veranderen. Check over een week opnieuw bij jezelf in.',
        'Blijf eerlijk over waarom je contact zoekt: gewoonte, hoop of iets wat je echt nodig hebt.',
      ],
      friendQuizLink: {
        before: 'Denk je eerder aan vriendschap? ',
        linkText: 'Doe de quiz over vrienden zijn met je ex',
        href: '/breakup-reset/blog/nl/friends-with-ex-quiz/',
        after: '. Iemand missen en toe zijn aan vriendschap is niet hetzelfde.',
      },
    },
    bTighter: {
      imageAlt: 'Een smartphone met het scherm naar beneden op een bruine deken, van bovenaf gezien',
      heading: 'Het contact dat je niet kunt vermijden heeft strakkere grenzen nodig.',
      closingParagraphs: [
        'Je hoeft niet helemaal te zwijgen. Je hebt minder contact nodig dan nu, met duidelijkere grenzen voor onderwerp en tijdstip.',
        'Antwoord als het moet. Niet als je je eenzaam voelt.',
      ],
    },
    bOk: {
      imageAlt: 'Een houten raam dat openstaat in een groene muur vol zonlicht',
      heading: 'Het noodzakelijke contact lijkt grotendeels onder controle.',
      paragraphs: [
        'Je moet nog dingen regelen, en daarmee faal je niet in je herstel. Dit is de moeilijkere vorm van afstand: zakelijk, niet romantisch.',
        'Houd berichten praktisch. Drijft een gesprek richting de relatie, sluit het dan af.',
        'Als overdrachten of werkberichten je urenlang slechter gaan laten voelen, kom dan terug en trek de grenzen aan. Je kunt onderweg bijstellen.',
      ],
    },
  },
  cta: {
    headingPathA: 'Probeer je ruimte te scheppen tussen jou en je ex?',
    headingPathB: 'Wil je voorkomen dat praktische zaken weer pijn gaan doen?',
    copy: 'Breakup Reset helpt je om geen contact vol te houden, bij jezelf in te checken en een privédagboek bij te houden. Het is gratis.',
    button: 'Download Breakup Reset gratis',
  },
  announce: {
    pickConstraint: 'Kies wat je nog met je ex verbindt.',
    gotItFourQuestions: 'Duidelijk. Nu komen vier vragen.',
    question: (n, total) => `Vraag ${n} van ${total}`,
    resultAMore: 'Uitslag: je hebt nu waarschijnlijk meer afstand nodig.',
    resultAOk: 'Uitslag: helemaal geen contact is misschien nog niet nodig.',
    resultBTighter: 'Uitslag: het noodzakelijke contact heeft strakkere grenzen nodig.',
    resultBOk: 'Uitslag: het noodzakelijke contact lijkt grotendeels onder controle.',
  },
  related: {
    heading: 'Meer quizzen voor jou',
    items: [
      { href: '/breakup-reset/blog/nl/friends-with-ex-quiz/', title: 'Kan ik al vrienden zijn met mijn ex? Gratis quiz' },
      { href: '/breakup-reset/blog/nl/ready-to-date-again-quiz/', title: 'Ben ik klaar om weer te daten? Gratis quiz' },
    ],
    footerLabel: 'Download Breakup Reset gratis',
  },
} satisfies NoContactQuizText;
