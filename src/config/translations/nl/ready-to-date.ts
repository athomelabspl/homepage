import type { ReadyToDateQuizText } from '../../quizzes/ready-to-date-again';

export default {
  title: 'Ben ik klaar om weer te daten? Gratis quiz',
  description:
    'Geen driemaandenregel. Vier vragen om te zien of je iemand nieuws wilt, of alleen het missen van je ex wilt ontvluchten. Ook als je nog hoopt, co-ouder bent of al iemand hebt ontmoet.',
  schemaDescription:
    'Een korte quiz om te zien of je iemand nieuws wilt daten of vooral niets voor je ex wilt voelen. Ook voor wie nog hoopt, samen kinderen opvoedt of al iemand heeft ontmoet.',
  ogImageAlt: 'Iemand alleen op een bankje met uitzicht op een laan met eiken',
  faqItems: [
    {
      question: 'Hoelang moet je wachten voordat je weer gaat daten?',
      answer:
        'Er is geen getal dat voor iedereen klopt. Sommige mensen hebben maanden nodig. Anderen voelen zich eerder goed. Belangrijker is waarom je wilt daten: uit nieuwsgierigheid naar iemand nieuws, of om het missen van je ex te ontlopen.',
    },
    {
      question: 'Is een reboundrelatie altijd een slecht idee?',
      answer:
        'Niet altijd. Voor sommige mensen helpt daten om zich weer zichzelf te voelen en minder aan hun ex te denken. Voor anderen is het een manier om verdriet te ontwijken dat later alsnog komt. Deze quiz gaat over de vraag in welke groep je nu misschien zit.',
    },
    {
      question: 'Kan ik daten als ik mijn ex nog mis?',
      answer:
        'Iemand missen betekent niet automatisch stoppen. Het betekent opletten of het missen nog je keuzes stuurt: naar wie je swipet, wat je vergelijkt, of je hoopt dat je ex het ziet.',
    },
    {
      question: 'En als ik nog hoop dat we weer bij elkaar komen?',
      answer:
        'Die hoop is menselijk. Daten terwijl je eraan vasthoudt, houdt je vaak in het ongewisse. Je kunt je ex terug willen en er toch voor kiezen even niet te daten tot je weet wat je zelf wilt.',
    },
    {
      question: 'Kan ik daten als we samen kinderen opvoeden of contact houden?',
      answer:
        'Ja. Veel mensen doen dat. Het helpt om praktische zaken los te houden van de romantiek en open te zijn tegen nieuwe partners als de tijd rijp is. Je ex hoeft niet helemaal uit je leven. Je ex moet alleen niet meer het hoofdverhaal in je hoofd zijn.',
    },
    {
      question: 'Ik zie al iemand. Moet ik deze quiz doen?',
      answer:
        'Ja. De eerlijke vraag is of je open bent tegen jezelf en tegen die ander over hoeveel van je hart nog ergens anders is.',
    },
    {
      question: 'En als het goed ging tot ik hoorde dat mijn ex aan het daten is?',
      answer:
        'Dat kan pijn doen, ook als het goed met je gaat. Eén slechte dag wist je vooruitgang niet uit. Als het je dagenlang onderuit haalt en elke beslissing verandert, is dat iets om op te merken.',
    },
    {
      question: 'Ik voel me niet veilig bij mijn ex. Is deze quiz genoeg?',
      answer:
        'Nee. Als je je niet veilig voelt, richt je dan op steun van mensen die je vertrouwt of van een professional. Deze quiz is voor het rommelige tussengebied, niet voor gevaar.',
    },
  ],
  progress: { ariaLabel: 'Voortgang van de quiz', stepLabel: (n) => `Vraag ${n}` },
  landing: {
    heading: 'Toe aan daten, of gewoon klaar met alleen zijn?',
    illustrationAlt: 'De omtrek van een bloem op een steel',
    copy: 'Er is geen perfecte planning. Sommige mensen hebben een lange pauze nodig. Anderen zijn er eerder aan toe. Waar het om gaat: wil je iemand nieuws leren kennen, of wil je niet meer voelen wat je voor je ex voelt?',
    followCopy: 'Vier eerlijke ja-neevragen. Geen account nodig.',
    startButton: 'Start de quiz',
  },
  constraintPanel: {
    eyebrow: 'Eerst je situatie',
    heading: 'Waar sta je op dit moment?',
    copy: 'Kies wat het dichtst in de buurt komt.',
    helper: 'Er is geen perfect antwoord. Kies wat vandaag waar voelt. Je kunt de quiz volgende maand opnieuw doen.',
  },
  constraints: [
    { id: 'hope', label: 'Ik hoop nog dat we weer bij elkaar komen' },
    { id: 'fresh', label: 'Het is pas uit en het voelt nog rauw' },
    { id: 'contact', label: 'We moeten contact houden (kinderen, werk enz.)' },
    { id: 'new', label: 'Ik praat of date al met iemand' },
    { id: 'steady', label: 'Het is een tijd geleden en ik ben aan het verkennen' },
  ],
  question4ByConstraint: {
    hope: 'Date je deels om je ex jaloers te maken, of om te laten zien dat je verder bent?',
    fresh: 'Date je vooral omdat de stilte en het verdriet ondraaglijk voelen, niet omdat je iemand wilt leren kennen?',
    contact: 'Praat je op eerste dates vaker over je ex of de breuk dan je van plan was?',
    new: 'Als deze nieuwe persoon vroeg wat je nog voor je ex voelt, zou je dan in paniek raken of weg willen?',
    steady: 'Date je vooral omdat je niet tegen alleen zijn kunt, niet omdat je nieuwsgierig bent naar iemand nieuws?',
  },
  questionsShared: [
    'Hoop je dat iemand nieuws ervoor zorgt dat je je ex niet meer mist?',
    'Vergelijk je mensen die je ontmoet nog met je ex?',
    'Als je hoorde dat je ex iemand nieuws ziet, zou dat dan je hele dag verpesten?',
  ],
  questionOf: (current, total) => `Vraag ${current} van ${total}`,
  answers: { groupLabel: (n) => `Beantwoord vraag ${n}`, yes: 'Ja', no: 'Nee' },
  results: {
    slowDown: {
      imageAlt: 'Een smartphone met het scherm naar beneden op een bruine deken, van bovenaf gezien',
      heading: 'Misschien wil je het voorlopig rustiger aan doen.',
      introParagraphs: [
        'Na een breuk naar nabijheid verlangen is normaal. Dit is geen oordeel over wat je waard bent.',
        'Op dit moment is daten misschien een manier om de moeilijke gevoelens over te slaan, niet om iemand te ontmoeten. Dat kan een tijdje fijn zijn en je later toch laten vastzitten.',
        'Je hoeft niet ‘over’ je ex heen te zijn. De vraag is of je ex nog de belangrijkste reden is dat je swipet.',
      ],
      closingParagraph:
        'Schep als het kan wat meer ruimte tussen jou en je ex. Schrijf op wat je echt van daten wilt. Over een paar weken kun je de quiz opnieuw doen.',
    },
    goSlow: {
      heading: 'Gemengde signalen. Als je date, houd het dan luchtig.',
      introParagraphs: [
        'Er zit nog wat gehechtheid aan je ex. Dat betekent niet automatisch stoppen.',
        'Koffie is prima. Een heel relatieplan op de tweede date is veel. Let erop of je nieuwsgierig bent naar de persoon tegenover je, niet alleen opgelucht dat iemand aandacht voor je heeft.',
        'Een golf verdriet na een leuke date betekent niet dat je hebt gefaald. Het betekent dat je een mens bent.',
      ],
      closingParagraph:
        'Vraag jezelf na elke date: wilde ik gezelschap, of wilde ik afleiding? Een fout antwoord bestaat niet. Je wilt alleen de waarheid weten.',
    },
    ready: {
      imageAlt: 'Een houten raam dat openstaat in een groene muur vol zonlicht',
      heading: 'Misschien sta je nu steviger om te daten.',
      paragraphs: [
        'Dit is geen vrijbrief om te haasten en geen belofte dat daten makkelijk zal voelen.',
        'Ergens klaar voor zijn is een richting, geen eindstreep. Je kunt nog slechte dagen hebben, liedjes die verkeerd binnenkomen of een willekeurige dinsdag die pijn doet.',
        'Blijf eerlijk als iets oude gevoelens weer aanwakkert. Je bent niemand een toneelstukje schuldig alsof je al hersteld bent.',
        'Date op een manier die eerlijk is voor jou en de ander. Nieuwsgierigheid is een goed teken. Redding zoeken niet.',
      ],
    },
  },
  slowDownTips: {
    hope: 'Daten terwijl een deel van je nog op een hereniging hoopt, houdt je meestal in een tussenfase. Pijnlijk, niet zielig.',
    fresh: 'Als alles nog rauw is, is het logisch dat je het gevoel wilt vervangen. Dat betekent niet altijd dat je er klaar voor bent.',
    contact: 'Je kunt daten terwijl je samen kinderen opvoedt of dingen afstemt. Het is moeilijker als je gevoelsmatig nog in de oude relatie leeft.',
    new: 'Misschien ben je jezelf en deze persoon een eerlijk gesprek schuldig over waar je hart nog is.',
    steady: 'Uit je antwoorden blijkt dat je ex nog veel ruimte inneemt. Meer tijd voor jezelf kan helpen voordat je in iemand nieuws investeert.',
  },
  goSlowFreshTip:
    'Nieuws over je ex zou waarschijnlijk nog steken. Dat is te verwachten zo kort erna. Let er alleen op of daten je helpt herstellen of helpt ontwijken.',
  cta: {
    tierSlowDown: 'Weet je nog niet wat je van daten wilt?',
    tierGoSlow: 'Wil je daten zonder jezelf onderweg kwijt te raken?',
    tierReady: 'Wil je eerlijk blijven tegen jezelf terwijl je date?',
    copy: 'Breakup Reset helpt je om bij jezelf in te checken en een privédagboek bij te houden. Het is gratis.',
    button: 'Download Breakup Reset gratis',
  },
  announce: {
    pickWhereAreYou: 'Kies waar je nu staat.',
    gotItFourQuestions: 'Duidelijk. Nu komen vier vragen.',
    question: (n, total) => `Vraag ${n} van ${total}`,
    resultSlowDown: 'Uitslag: misschien wil je het voorlopig rustiger aan doen.',
    resultGoSlow: 'Uitslag: gemengde signalen. Als je date, doe het rustig aan.',
    resultReady: 'Uitslag: misschien sta je nu steviger om te daten.',
  },
  related: {
    heading: 'Meer quizzen voor jou',
    items: [
      { href: '/breakup-reset/blog/nl/friends-with-ex-quiz/', title: 'Kan ik al vrienden zijn met mijn ex? Gratis quiz' },
      { href: '/breakup-reset/blog/nl/should-i-do-no-contact-quiz/', title: 'Moet ik het contact verbreken? Gratis quiz' },
    ],
    footerLabel: 'Download Breakup Reset gratis',
  },
} satisfies ReadyToDateQuizText;
