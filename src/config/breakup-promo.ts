import type { Locale } from './locales';
import { DEFAULT_LOCALE } from './locales';

export type PromoMode = 'coming-soon' | 'waitlist' | 'live';

export interface PromoCopy {
  title: string;
  subtitle: string;
  features: string[];
  comingSoonLabel: string;
  waitlistCtaLabel: string;
  liveCtaLabel: string;
  imageAlt: string;
}

export const breakupPromo = {
  mode: 'live' satisfies PromoMode,
  waitlistUrl: '',
  image: '/breakup-reset/promo/iphone-promo.png',
  copies: {
    en: {
      title: 'Free support for the week ahead',
      subtitle: '',
      features: [
        'Completely free',
        'Three challenges a day',
        'At your own pace',
      ],
      comingSoonLabel: 'Coming soon',
      waitlistCtaLabel: 'Join the waitlist',
      liveCtaLabel: 'Get started',
      imageAlt:
        'Breakup Reset app on iPhone showing a calm daily support screen.',
    },
    ro: {
      title: 'Sprijin gratuit pentru săptămâna care vine',
      subtitle: '',
      features: ['Complet gratuit', 'Trei provocări pe zi', 'În ritmul tău'],
      comingSoonLabel: 'În curând',
      waitlistCtaLabel: 'Intră pe lista de așteptare',
      liveCtaLabel: 'Începe',
      imageAlt: 'Aplicația Breakup Reset pe iPhone, cu un ecran liniștit de sprijin zilnic.',
    },
    nl: {
      title: 'Gratis steun voor de komende week',
      subtitle: '',
      features: ['Helemaal gratis', 'Drie uitdagingen per dag', 'In je eigen tempo'],
      comingSoonLabel: 'Binnenkort',
      waitlistCtaLabel: 'Zet me op de wachtlijst',
      liveCtaLabel: 'Aan de slag',
      imageAlt: 'De app Breakup Reset op een iPhone met een rustig scherm voor dagelijkse steun.',
    },
    it: {
      title: 'Un sostegno gratuito per la settimana che viene',
      subtitle: '',
      features: ['Completamente gratis', 'Tre sfide al giorno', 'Al tuo ritmo'],
      comingSoonLabel: 'In arrivo',
      waitlistCtaLabel: 'Entra in lista d’attesa',
      liveCtaLabel: 'Inizia',
      imageAlt: 'L’app Breakup Reset su iPhone con una tranquilla schermata di sostegno quotidiano.',
    },
    ko: {
      title: '다가오는 한 주를 위한 무료 도움',
      subtitle: '',
      features: ['완전 무료', '하루 챌린지 세 개', '내 속도대로'],
      comingSoonLabel: '출시 예정',
      waitlistCtaLabel: '대기 명단에 등록하기',
      liveCtaLabel: '시작하기',
      imageAlt: '차분한 일일 도움 화면이 보이는 iPhone의 Breakup Reset 앱.',
    },
  } satisfies Partial<Record<Locale, PromoCopy>>,
} as const;

export function getPromoCopy(locale: Locale): PromoCopy {
  return breakupPromo.copies[locale] ?? breakupPromo.copies[DEFAULT_LOCALE]!;
}
