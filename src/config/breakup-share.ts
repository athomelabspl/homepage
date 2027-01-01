import type { Locale } from './locales';
import { screenLocale } from './breakup-screens';
import { SHARE_IMAGE } from './blog-photos';

// Alt text of the share images in public/breakup-reset/og (made by tools/build-breakup-screens.mjs).
const ALT: Record<Locale, string> = {
  en: 'Breakup Reset logo next to two app screens: What helps right now? and Your sky, with 6 of 13 constellations found',
  de: 'Logo von Breakup Reset neben zwei App-Bildschirmen: Was hilft gerade? und Dein Himmel mit 6 von 13 gefundenen Sternbildern',
  es: 'Logo de Breakup Reset junto a dos pantallas de la app: ¿Qué te ayuda ahora mismo? y Tu cielo, con 6 de 13 constelaciones encontradas',
  fr: "Logo de Breakup Reset à côté de deux écrans de l'appli : Qu'est-ce qui t'aide, là, maintenant ? et Ton ciel, avec 6 constellations trouvées sur 13",
  pl: 'Logo Breakup Reset obok dwóch ekranów aplikacji: Co mogłoby Ci teraz pomóc? i Twoje niebo, na którym znaleziono 6 z 13 gwiazdozbiorów',
  pt: 'Logo do Breakup Reset ao lado de duas telas do app: O que ajuda agora? e Seu céu, com 6 de 13 constelações encontradas',
  ro: 'Sigla Breakup Reset lângă două ecrane din aplicație: Ce te-ar ajuta acum? și Cerul tău, cu 6 din 13 constelații găsite',
  nl: 'Logo van Breakup Reset naast twee appschermen: Wat helpt er nu? en Jouw hemel, met 6 van de 13 sterrenbeelden gevonden',
  it: 'Logo di Breakup Reset accanto a due schermate dell’app: Cosa può aiutare adesso? e Il tuo cielo, con 6 costellazioni trovate su 13',
  ko: 'Breakup Reset 로고와 앱 화면 두 개: 지금 무엇이 도움이 될까요?, 그리고 별자리 13개 중 6개를 찾은 나의 하늘',
};

/** The Breakup Reset share image in the page's language, as props for components/seo/OpenGraph.astro. */
export function breakupShareImage(locale: Locale) {
  return {
    image: `/breakup-reset/og/landing-${screenLocale(locale)}.jpg`,
    imageWidth: SHARE_IMAGE.width,
    imageHeight: SHARE_IMAGE.height,
    imageAlt: ALT[locale],
  };
}
