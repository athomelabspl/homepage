import { brands } from '../config/brands';
import { toCampaignToken } from './appStoreCampaign';
import { setPlayStoreUtm } from './playReferrer';

/** Stable placement ids for Play Console / analytics breakdowns. */
export const storePlacements = {
  homeHeaderDownload: 'home_header_download',
  homeHeroAndroid: 'home_hero_android',
  homeHeroIos: 'home_hero_ios',
  homeHeaderIos: 'home_header_ios',
  blogSidebarLaunch: 'blog_sidebar_launch',
  blogDownloadCta: 'blog_download_cta',
  blogPromo: 'blog_promo',
  quizFriendsWithEx: 'quiz_friends_with_ex',
  quizNoContact: 'quiz_no_contact',
  quizReadyToDate: 'quiz_ready_to_date',
  homeDownloadIos: 'home_download_ios',
  homeDownloadAndroid: 'home_download_android',
  resetPassword: 'reset_password',
} as const;

export type StorePlacement =
  (typeof storePlacements)[keyof typeof storePlacements];

const DEFAULT_UTM = {
  utm_source: 'website',
  utm_medium: 'web',
  utm_campaign: 'breakup_reset',
} as const;

function isPlayStoreUrl(url: string): boolean {
  try {
    return new URL(url).hostname.includes('play.google.com');
  } catch {
    return false;
  }
}

function isAppStoreUrl(url: string): boolean {
  try {
    return new URL(url).hostname.includes('apps.apple.com');
  } catch {
    return false;
  }
}

/**
 * Attach acquisition tracking to a store / CTA URL.
 * - Play Store: UTM params, plain (Play Console) and inside `referrer` (the app's install attribution)
 * - App Store: `pt`, `ct` (the placement) and `mt` for App Store Connect, once the provider token is set in
 *   brands.ts; plain UTM params for our own click analytics (Apple ignores them)
 * - Other URLs (waitlist): `source` only
 */
export function withStoreTracking(
  url: string,
  content: string | StorePlacement
): string {
  const parsed = new URL(url);

  if (isPlayStoreUrl(url)) {
    setPlayStoreUtm(parsed, { ...DEFAULT_UTM, utm_content: content });
  } else if (isAppStoreUrl(url)) {
    const providerToken = brands['breakup-reset'].stores?.ios.providerToken;
    if (providerToken) {
      parsed.searchParams.set('pt', providerToken);
      parsed.searchParams.set('ct', toCampaignToken(content));
      parsed.searchParams.set('mt', '8');
    }
    parsed.searchParams.set('utm_source', DEFAULT_UTM.utm_source);
    parsed.searchParams.set('utm_medium', DEFAULT_UTM.utm_medium);
    parsed.searchParams.set('utm_campaign', DEFAULT_UTM.utm_campaign);
    parsed.searchParams.set('utm_content', content);
  }

  parsed.searchParams.set('source', content);
  return parsed.toString();
}

/** Canonical Breakup Reset Play Store URL with placement tracking. */
export function getBreakupPlayStoreUrl(
  content: string | StorePlacement
): string {
  const stores = brands['breakup-reset'].stores;
  const base =
    stores?.android?.url ??
    `https://play.google.com/store/apps/details?id=${stores?.android?.packageId ?? 'com.breakupreset'}`;
  return withStoreTracking(base, content);
}

/**
 * Prefer iOS when configured; otherwise tracked Play Store URL.
 * Non-Play destinations still receive `source`.
 */
export function getBreakupDownloadUrl(
  content: string | StorePlacement
): string {
  const iosUrl = brands['breakup-reset'].stores?.ios?.url;
  if (iosUrl) return withStoreTracking(iosUrl, content);
  return getBreakupPlayStoreUrl(content);
}
