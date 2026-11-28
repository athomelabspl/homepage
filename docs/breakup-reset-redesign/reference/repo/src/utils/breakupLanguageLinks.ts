// Where each footer language link leads, per page type: the same page in that language when it exists,
// otherwise the closest page that does. Never redirects; these are plain links.
import { BREAKUP_LOCALES, type BreakupLocale } from './breakupStrings';
import { getLegalPath } from '../config/legal';

export type LanguagePage =
  | { kind: 'landing' }
  | { kind: 'blog' }
  | { kind: 'hub'; cluster: string }
  | { kind: 'article'; translations: Partial<Record<BreakupLocale, string>> }
  | { kind: 'quiz'; slug: string }
  | { kind: 'privacy' }
  | { kind: 'terms' }
  | { kind: '404' };

export const LANGUAGE_NAMES: Record<BreakupLocale, string> = {
  de: 'Deutsch',
  en: 'English',
  es: 'Español',
  fr: 'Français',
  pl: 'Polski',
  pt: 'Português',
};

/** Alphabetical by the language's own name: Deutsch, English, Español, Français, Polski, Português. */
export const LANGUAGE_ORDER: BreakupLocale[] = ['de', 'en', 'es', 'fr', 'pl', 'pt'];

const home = (l: BreakupLocale) => (l === 'en' ? '/breakup-reset/' : `/breakup-reset/${l}/`);
const blog = (l: BreakupLocale) => `/breakup-reset/blog/${l}/`;

export function languageHref(page: LanguagePage, l: BreakupLocale): string {
  switch (page.kind) {
    case 'landing':
    case '404':
      return home(l);
    case 'blog':
      return blog(l);
    case 'hub':
      // Topic hubs exist in English only.
      return l === 'en' ? `/breakup-reset/blog/en/topics/${page.cluster}/` : blog(l);
    case 'article':
      // page.translations maps locale -> path of the post with the same translationKey.
      return page.translations[l] ?? blog(l);
    case 'quiz':
      return `/breakup-reset/blog/${l}/${page.slug}/`;
    case 'privacy':
      return getLegalPath('privacy', l);
    case 'terms':
      return getLegalPath('terms', l);
  }
}

export function languageLinks(page: LanguagePage): { locale: BreakupLocale; name: string; href: string }[] {
  return LANGUAGE_ORDER.filter((l) => (BREAKUP_LOCALES as readonly string[]).includes(l)).map((l) => ({
    locale: l,
    name: LANGUAGE_NAMES[l],
    href: languageHref(page, l),
  }));
}
