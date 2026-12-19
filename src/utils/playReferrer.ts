/**
 * Google Play passes the app only what is inside `referrer`; Play Console reads the plain utm_* params.
 * Store links therefore carry both. Imported by a browser script too, so keep this file free of config.
 */
export interface StoreUtm {
  utm_source: string;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_content?: string | null;
}

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const;

/** Write the same UTM values to a Play Store URL in both formats. */
export function setPlayStoreUtm(url: URL, utm: StoreUtm): void {
  const payload = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const value = utm[key];
    if (value) {
      payload.set(key, value);
      url.searchParams.set(key, value);
    } else {
      url.searchParams.delete(key);
    }
  }
  url.searchParams.set('referrer', payload.toString());
}

/**
 * When the visitor arrived through a tagged link, credit that source on the page's Play Store links
 * instead of `website`. The button's own utm_content (its placement) is kept.
 */
export function creditVisitSourceOnPlayLinks(): void {
  const visit = new URLSearchParams(window.location.search);
  const utm_source = visit.get('utm_source');
  if (!utm_source) return;

  const credit = (el: Element, attr: string) => {
    try {
      const url = new URL(el.getAttribute(attr) ?? '');
      if (url.searchParams.get('id') !== 'com.breakupreset') return;
      setPlayStoreUtm(url, {
        utm_source,
        utm_medium: visit.get('utm_medium'),
        utm_campaign: visit.get('utm_campaign'),
        utm_content: url.searchParams.get('utm_content'),
      });
      el.setAttribute(attr, url.toString());
    } catch {
      // Ignore malformed URLs.
    }
  };

  // `data-android` holds the link that BreakupHeader swaps into href on Android phones. Covering both
  // attributes means it does not matter which script runs first.
  for (const attr of ['href', 'data-android']) {
    document
      .querySelectorAll(`a[${attr}*="play.google.com/store/apps/details"]`)
      .forEach((el) => credit(el, attr));
  }
}
