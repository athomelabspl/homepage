// Website strings for the Breakup Reset reskin, in all six site languages.
// Source of truth: src/config/breakup-strings.json (copied from docs/breakup-reset-redesign/strings.json; reviewed
// by native speakers). Change wording there, never inline in a component.
import data from '../config/breakup-strings.json';
import legalData from '../config/breakup-legal-strings.json';

export const BREAKUP_LOCALES = ['en', 'de', 'es', 'fr', 'pl', 'pt'] as const;
export type BreakupLocale = (typeof BREAKUP_LOCALES)[number];
export type StringKey = Exclude<keyof typeof data.en, '_meta'>;

const tables = {
  ...(legalData as unknown as Record<string, Record<string, string>>),
  ...(data as unknown as Record<BreakupLocale, Record<string, string>>),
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
