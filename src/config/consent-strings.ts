import type { Locale } from './locales';

export interface ConsentStrings {
  bannerAccept: string;
  bannerReject: string;
  body: string;
  accept: string;
  reject: string;
  choose: string;
  save: string;
  close: string;
  settings: string;
  more: string;
  necessary: string;
  necessaryBody: string;
  analytics: string;
  analyticsBody: string;
  marketing: string;
  marketingBody: string;
}

export const consentStrings: Record<Locale, ConsentStrings> = {
  en: {
    body: 'We use cookies to see how the site is used and to measure our ads.',
    accept: 'Accept all',
    reject: 'Reject all',
    bannerAccept: 'Accept',
    bannerReject: 'Reject',
    choose: 'Options',
    save: 'Save my choice',
    close: 'Close',
    settings: 'Cookie settings',
    more: 'Learn more',
    necessary: 'Necessary',
    necessaryBody: 'Remembers your cookie choice. The site needs this, so it is always on.',
    analytics: 'Analytics',
    analyticsBody: 'Help us see which pages people use.',
    marketing: 'Advertising',
    marketingBody: 'Measure our ads and can show you ads on other sites.',
  },
  pl: {
    body: 'Używamy plików cookie, aby sprawdzać, jak działa strona, i mierzyć nasze reklamy.',
    accept: 'Akceptuj wszystkie',
    reject: 'Odrzuć wszystkie',
    bannerAccept: 'Akceptuję',
    bannerReject: 'Odrzucam',
    choose: 'Opcje',
    save: 'Zapisz wybór',
    close: 'Zamknij',
    settings: 'Ustawienia cookie',
    more: 'Więcej',
    necessary: 'Niezbędne',
    necessaryBody: 'Zapamiętuje Twój wybór dotyczący cookie. Strona tego potrzebuje, więc jest zawsze włączone.',
    analytics: 'Analityczne',
    analyticsBody: 'Pokazują nam, z których stron korzystają odwiedzający.',
    marketing: 'Reklamowe',
    marketingBody: 'Mierzą nasze reklamy i mogą wyświetlać Ci reklamy na innych stronach.',
  },
  de: {
    body: 'Wir nutzen Cookies, um zu sehen, wie die Website genutzt wird, und um unsere Werbung zu messen.',
    accept: 'Alle akzeptieren',
    reject: 'Alle ablehnen',
    bannerAccept: 'Akzeptieren',
    bannerReject: 'Ablehnen',
    choose: 'Optionen',
    save: 'Auswahl speichern',
    close: 'Schließen',
    settings: 'Cookie-Einstellungen',
    more: 'Mehr erfahren',
    necessary: 'Notwendig',
    necessaryBody: 'Merkt sich deine Cookie-Auswahl. Die Website braucht das, deshalb ist es immer aktiv.',
    analytics: 'Analyse',
    analyticsBody: 'Zeigen uns, welche Seiten genutzt werden.',
    marketing: 'Werbung',
    marketingBody: 'Messen unsere Werbung und können dir Werbung auf anderen Websites zeigen.',
  },
  es: {
    body: 'Usamos cookies para ver cómo se usa el sitio y medir nuestros anuncios.',
    accept: 'Aceptar todo',
    reject: 'Rechazar todo',
    bannerAccept: 'Aceptar',
    bannerReject: 'Rechazar',
    choose: 'Opciones',
    save: 'Guardar mi elección',
    close: 'Cerrar',
    settings: 'Ajustes de cookies',
    more: 'Más información',
    necessary: 'Necesarias',
    necessaryBody: 'Recuerda tu elección sobre las cookies. El sitio la necesita, así que siempre está activa.',
    analytics: 'Analíticas',
    analyticsBody: 'Nos muestran qué páginas se usan.',
    marketing: 'Publicidad',
    marketingBody: 'Miden nuestros anuncios y pueden mostrarte anuncios en otros sitios.',
  },
  fr: {
    body: 'Nous utilisons des cookies pour voir comment le site est utilisé et mesurer nos publicités.',
    accept: 'Tout accepter',
    reject: 'Tout refuser',
    bannerAccept: 'Accepter',
    bannerReject: 'Refuser',
    choose: 'Options',
    save: 'Enregistrer mon choix',
    close: 'Fermer',
    settings: 'Paramètres des cookies',
    more: 'En savoir plus',
    necessary: 'Nécessaires',
    necessaryBody: 'Mémorise votre choix concernant les cookies. Le site en a besoin, il est donc toujours activé.',
    analytics: 'Mesure d’audience',
    analyticsBody: 'Nous montrent quelles pages sont utilisées.',
    marketing: 'Publicité',
    marketingBody: 'Mesurent nos publicités et peuvent vous en montrer sur d’autres sites.',
  },
  pt: {
    body: 'Usamos cookies para ver como o site é usado e medir os nossos anúncios.',
    accept: 'Aceitar tudo',
    reject: 'Rejeitar tudo',
    bannerAccept: 'Aceitar',
    bannerReject: 'Rejeitar',
    choose: 'Opções',
    save: 'Guardar a minha escolha',
    close: 'Fechar',
    settings: 'Definições de cookies',
    more: 'Saber mais',
    necessary: 'Necessários',
    necessaryBody: 'Guarda a tua escolha sobre cookies. O site precisa disto, por isso está sempre ativo.',
    analytics: 'Análise',
    analyticsBody: 'Mostram-nos que páginas são usadas.',
    marketing: 'Publicidade',
    marketingBody: 'Medem os nossos anúncios e podem mostrar-te anúncios noutros sítios.',
  },
};
