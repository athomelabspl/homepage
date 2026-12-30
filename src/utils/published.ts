// Breakup Reset posts that are live. A post dated in the future is left out of the build until that date
// (.github/workflows/publish-scheduled.yml triggers the rebuild). `npm run dev` shows everything.
// To preview the site as it will be on another day: PUBLISH_AS_OF=2026-12-20 npm run build
import { getCollection } from 'astro:content';
import { isSiteLocale } from '../config/locales';

export async function getPublishedBreakupPosts() {
  // Unreleased languages stay out in dev too, unless SHOW_UNRELEASED=1.
  const posts = (await getCollection('breakup-blog')).filter((p) => isSiteLocale(p.data.locale));
  if (import.meta.env.DEV) return posts;
  const asOf = process.env.PUBLISH_AS_OF;
  const now = asOf ? Date.parse(asOf) : Date.now();
  return posts.filter((p) => p.data.pubDate.valueOf() <= now);
}
