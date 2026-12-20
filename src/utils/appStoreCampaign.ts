/**
 * App Store campaign links: `pt` (provider token), `ct` (campaign token), `mt=8`. Apple ignores utm_* values.
 * https://developer.apple.com/help/app-store-connect/acquisition/campaign-links
 * Imported by a browser script too, so keep this file free of config.
 */
const CT_MAX_LENGTH = 30;

/** Fit a value to Apple's rules for `ct`: up to 30 characters, no accents, no space at either end. */
export function toCampaignToken(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9 ._~-]+/g, '-')
    .trim()
    .slice(0, CT_MAX_LENGTH)
    .trim();
}

/**
 * When the visitor arrived through a tagged link, credit that source on the page's App Store links.
 * `ct` becomes `<utm_source>_<utm_campaign>`; without both values it keeps the button's placement.
 * The utm_* values are for our own click analytics; utm_content (the placement) is kept.
 */
export function creditVisitSourceOnAppStoreLinks(): void {
  const visit = new URLSearchParams(window.location.search);
  const source = visit.get('utm_source');
  if (!source) return;
  const campaign = visit.get('utm_campaign');
  const token = campaign ? toCampaignToken(`${source}_${campaign}`) : '';

  // `data-ios` holds the link that BreakupHeader swaps into href on iPhones. Covering both attributes
  // means it does not matter which script runs first.
  for (const attr of ['href', 'data-ios']) {
    document.querySelectorAll(`a[${attr}^="https://apps.apple.com/"]`).forEach((el) => {
      const url = new URL(el.getAttribute(attr)!);
      for (const key of ['utm_source', 'utm_medium', 'utm_campaign']) {
        const value = visit.get(key);
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      // No `pt` means the provider token is not set yet, and `ct` does nothing without it.
      if (token && url.searchParams.has('pt')) url.searchParams.set('ct', token);
      el.setAttribute(attr, url.toString());
    });
  }
}
