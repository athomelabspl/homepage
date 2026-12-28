// Where each footer language link leads, per page type: the same page in that language when it exists,
// otherwise the closest page that does. Never redirects; these are plain links.
import { BREAKUP_LOCALES, type BreakupLocale } from './breakupStrings';
import { getLegalPath } from '../config/legal';
import type { LegalLocale } from '../config/locales';

export type LanguagePage =
  | { kind: 'landing' }
  | { kind: 'blog' }
  | { kind: 'hub'; cluster: string }
  | { kind: 'article'; translations: Partial<Record<BreakupLocale, string>> }
  | { kind: 'quiz'; slug: string }
  | { kind: 'privacy' }
  | { kind: 'terms' }
  | { kind: '404' };

export const LANGUAGE_NAMES: Record<LegalLocale, string> = {
  de: 'Deutsch',
  en: 'English',
  es: 'Español',
  fr: 'Français',
  pl: 'Polski',
  pt: 'Português',
  it: 'Italiano',
  ko: '한국어',
  nl: 'Nederlands',
  ro: 'Română',
};

/** Alphabetical by the language's own name: Deutsch, English, Español, Français, Polski, Português. */
export const LANGUAGE_ORDER: BreakupLocale[] = ['de', 'en', 'es', 'fr', 'pl', 'pt'];
/** Privacy and terms also exist in Italian, Dutch, Romanian and Korean. */
const LEGAL_LANGUAGE_ORDER: LegalLocale[] = ['de', 'en', 'es', 'fr', 'it', 'nl', 'pl', 'pt', 'ro', 'ko'];

const home = (l: BreakupLocale) => (l === 'en' ? '/breakup-reset/' : `/breakup-reset/${l}/`);
const blog = (l: BreakupLocale) => `/breakup-reset/blog/${l}/`;

export function languageHref(page: LanguagePage, l: LegalLocale): string {
  if (page.kind === 'privacy' || page.kind === 'terms') return getLegalPath(page.kind, l);
  // Every other page lists only the site languages, see languageLinks().
  const site = l as BreakupLocale;
  switch (page.kind) {
    case 'landing':
    case '404':
      return home(site);
    case 'blog':
      return blog(site);
    case 'hub':
      // Topic hubs exist in English only.
      return site === 'en' ? `/breakup-reset/blog/en/topics/${page.cluster}/` : blog(site);
    case 'article':
      // page.translations maps locale -> path of the post with the same translationKey.
      return page.translations[site] ?? blog(site);
    case 'quiz':
      return `/breakup-reset/blog/${site}/${page.slug}/`;
  }
}

export function languageLinks(page: LanguagePage): { locale: LegalLocale; name: string; href: string }[] {
  const order: LegalLocale[] =
    page.kind === 'privacy' || page.kind === 'terms'
      ? LEGAL_LANGUAGE_ORDER
      : LANGUAGE_ORDER.filter((l) => (BREAKUP_LOCALES as readonly string[]).includes(l));
  return order.map((l) => ({
    locale: l,
    name: LANGUAGE_NAMES[l],
    href: languageHref(page, l),
  }));
}
