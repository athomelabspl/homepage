import type { FriendsWithExQuizText } from '../../quizzes/friends-with-ex';

export default {
  title: 'Kan ik al vrienden zijn met mijn ex? Gratis quiz',
  description:
    'Denk je eraan om vrienden te blijven na de breuk? Doe deze korte quiz en zie of je er echt aan toe bent, of je ex vooral mist.',
  schemaDescription:
    'Een quiz van vier vragen om te zien of je toe bent aan vriendschap met je ex, of nog aan de relatie vastzit.',
  faqItems: [
    {
      question: 'Kan ik vrienden zijn met mijn ex?',
      answer:
        'Soms, maar pas als de romantische gehechtheid is weggeëbd. Als contact je hart nog laat bonzen, hoop wekt dat het weer goed komt of boosheid over de breuk oproept, dan verlengt vriendschap meestal de pijn in plaats van je te helpen herstellen.',
    },
    {
      question: 'Hoe weet ik of ik klaar ben om vrienden te zijn met mijn ex?',
      answer:
        'Waarschijnlijk ben je er klaar voor als je kunt horen dat je ex met iemand anders date zonder een harde klap, niet op excuses wacht en niet stiekem hoopt dat vriendschap tot een verzoening leidt.',
    },
    {
      question: 'Waarom is vrienden blijven na een relatiebreuk zo moeilijk?',
      answer:
        'Na een breuk gaat gehechtheid niet van de ene op de andere dag uit. Je zenuwstelsel kan je ex nog zien als bron van troost en veiligheid. Platonisch contact voordat die band losser wordt, kan je vasthouden in een kringetje van onrust, piekeren en valse hoop.',
    },
  ],
  progress: { ariaLabel: 'Voortgang van de quiz', stepLabel: (n) => `Vraag ${n}` },
  landing: {
    heading: 'Ben je echt toe aan vriendschap, of mis je je ex gewoon?',
    illustrationAlt: 'Twee overlappende hartvormen',
    copy: 'Je kunt iemand missen en toch nog niet toe zijn aan vriendschap.',
    followCopy: 'Beantwoord deze 4 vragen eerlijk en zie waar je echt staat.',
    startButton: 'Start de quiz',
  },
  questions: [
    'Als de naam van je ex nu op je scherm verscheen, zou je hart dan meteen sneller slaan of je maag samentrekken?',
    'Hoopt een klein deel van je diep vanbinnen dat je ex je uiteindelijk terug wil, zolang je maar in het leven van je ex blijft?',
    'Als je morgen hoorde dat je ex gelukkig met iemand anders date, zou dat je dan lichamelijk of emotioneel pijn doen?',
    'Ben je nog boos over hoe het is geëindigd, of merk je dat je stiekem op excuses wacht?',
  ],
  questionOf: (current, total) => `Vraag ${current} van ${total}`,
  answers: { groupLabel: (n) => `Beantwoord vraag ${n}`, yes: 'Ja', no: 'Nee' },
  results: {
    notReady: {
      imageAlt: 'Een smartphone met het scherm naar beneden op een bruine deken, van bovenaf gezien',
      heading: 'Je bent nog niet klaar om vrienden te zijn.',
      paragraphs: [
        'Je bent nog gehecht, en dat is volkomen normaal. Je doet niets verkeerd.',
        'Wat je nu wilt, is waarschijnlijk geen vriendschap. Het is de nabijheid die jullie hadden. Vrienden blijven terwijl het nog pijn doet, houdt de wond meestal open.',
        'Afstand nemen is niet je ex opgeven. Het is jezelf ruimte geven om te herstellen.',
      ],
    },
    ready: {
      imageAlt: 'Een houten raam dat openstaat in een groene muur vol zonlicht',
      heading: 'Misschien ben je er echt aan toe.',
      paragraphs: [
        'Het klinkt alsof je de romantische kant van deze band achter je hebt gelaten.',
        'Je wacht niet op excuses, hoopt niet dat het weer aan raakt en zet je niet schrap bij elke gedachte aan de toekomst van je ex.',
        'Als je als vriend contact wilt opnemen, sta je daar waarschijnlijk nu steviger voor. Houd wel je grenzen helder.',
      ],
    },
  },
  cta: {
    heading: 'Blijft het idee van ‘gewoon vrienden’ door je hoofd spelen?',
    copy: 'Breakup Reset helpt je om geen contact vol te houden, bij jezelf in te checken en een privédagboek bij te houden. Het is gratis.',
    button: 'Download Breakup Reset gratis',
  },
  announce: {
    start: (total) => `Vraag 1 van ${total}`,
    question: (n, total) => `Vraag ${n} van ${total}`,
    notReady: 'Uitslag: je bent nog niet klaar om vrienden te zijn.',
    ready: 'Uitslag: misschien ben je echt toe aan vriendschap.',
  },
  related: {
    heading: 'Meer quizzen voor jou',
    items: [
      { href: '/breakup-reset/blog/nl/should-i-do-no-contact-quiz/', title: 'Moet ik het contact verbreken? Gratis quiz' },
      { href: '/breakup-reset/blog/nl/ready-to-date-again-quiz/', title: 'Ben ik klaar om weer te daten? Gratis quiz' },
    ],
    footerLabel: 'Download Breakup Reset gratis',
  },
} satisfies FriendsWithExQuizText;
