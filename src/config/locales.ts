const ALL_LOCALES = ['en', 'es', 'fr', 'de', 'pt', 'pl', 'ro', 'nl', 'it', 'ko'] as const;

export type Locale = (typeof ALL_LOCALES)[number];

/**
 * Languages the app has not been released in yet. Their Breakup Reset landing page, article, quizzes, blog and
 * cookie policy are left out of the public site. Releasing a language is one edit: remove its code from this list.
 * To preview them: SHOW_UNRELEASED=1 npm run dev (or npm run build). The legal pages always exist.
 */
export const UNRELEASED_LOCALES: readonly Locale[] = ['ro', 'nl', 'it', 'ko'];

// Set in astro.config.mjs from the environment. The typeof guard lets plain Node scripts import this file.
declare const __SHOW_UNRELEASED__: boolean;
const showUnreleased = typeof __SHOW_UNRELEASED__ !== 'undefined' && __SHOW_UNRELEASED__;

/** The given languages without the unreleased ones (all of them when previewing). */
export function released<T extends string>(locales: readonly T[]): T[] {
  return locales.filter((l) => showUnreleased || !(UNRELEASED_LOCALES as readonly string[]).includes(l));
}

/** The languages the public site is built in. */
export const LOCALES: Locale[] = released(ALL_LOCALES);

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  pt: 'Português',
  pl: 'Polski',
  ro: 'Română',
  nl: 'Nederlands',
  it: 'Italiano',
  ko: '한국어',
};

/**
 * The Breakup Reset legal pages exist in every language, released or not. Use this list only for those pages:
 * the landing page, blog, quizzes and cookie policy follow LOCALES.
 */
export const LEGAL_LOCALES: readonly Locale[] = ALL_LOCALES;

export type LegalLocale = Locale;

export function isSiteLocale(locale: string): locale is Locale {
  return (LOCALES as readonly string[]).includes(locale);
}
