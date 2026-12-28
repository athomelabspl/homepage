export const LOCALES = ['en', 'es', 'fr', 'de', 'pt', 'pl'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  pt: 'Português',
  pl: 'Polski',
};

/**
 * The Breakup Reset legal pages have more languages than the rest of the site. Use this list only for
 * those pages: the landing page, blog, quizzes and cookie policy exist in LOCALES alone.
 */
export const LEGAL_LOCALES = [...LOCALES, 'ro', 'nl', 'it', 'ko'] as const;

export type LegalLocale = (typeof LEGAL_LOCALES)[number];

export function isSiteLocale(locale: string): locale is Locale {
  return (LOCALES as readonly string[]).includes(locale);
}
