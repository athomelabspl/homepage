/**
 * Languages with their own app screenshots (public/breakup-reset/screens/<lang>/) and share image
 * (public/breakup-reset/og/landing-<lang>.jpg). Any other language shows the English images.
 * Add a language here after its 12 WebP files and its share image are in place
 * (tools/build-breakup-screens.mjs builds both).
 */
const SCREEN_LOCALES: readonly string[] = ['en', 'de', 'es', 'fr', 'pl', 'pt', 'ro', 'nl', 'it', 'ko'];

export function screenLocale(locale: string): string {
  return SCREEN_LOCALES.includes(locale) ? locale : 'en';
}
