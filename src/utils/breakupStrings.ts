// Website strings for the Breakup Reset reskin, in all six site languages.
// Source of truth: src/config/breakup-strings.json (copied from docs/breakup-reset-redesign/strings.json; reviewed
// by native speakers). Change wording there, never inline in a component.
import data from '../config/breakup-strings.json';
import legalData from '../config/breakup-legal-strings.json';
import { isSiteLocale, released, type Locale } from '../config/locales';

export const BREAKUP_LOCALES = released(['en', 'de', 'es', 'fr', 'pl', 'pt', 'it', 'nl', 'ro', 'ko'] as const);
export type BreakupLocale = Locale;
export type StringKey = Exclude<keyof typeof data.en, '_meta'>;

// An unreleased language keeps only the few strings its legal pages use (legalData), so those pages do not change.
const tables = {
  ...(legalData as unknown as Record<string, Record<string, string>>),
  ...Object.fromEntries(
    Object.entries(data as unknown as Record<string, Record<string, string>>).filter(([l]) => isSiteLocale(l))
  ),
} as Record<string, Record<string, string>>;

/** t('de', 'blog.pager.pageOf', { n: 2, total: 3 }) -> "Seite 2 von 3 · neueste zuerst". Falls back to English. */
export function t(locale: string, key: StringKey, vars: Record<string, string | number> = {}): string {
  const table = tables[locale] ?? tables.en;
  const raw = table[key] ?? tables.en[key];
  if (raw === undefined) throw new Error(`Missing Breakup Reset string: ${key}`);
  return raw.replace(/\{(\w+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match));
}

export function isBreakupLocale(value: string): value is BreakupLocale {
  return (BREAKUP_LOCALES as readonly string[]).includes(value);
}
