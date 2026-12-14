// Blog listing data for the Breakup Reset reskin: which posts a language shows, the "Start here" feature, and paging.
import { type CollectionEntry } from 'astro:content';
import { getPublishedBreakupPosts } from './published';
import type { Locale } from '../config/locales';
import { FEATURED_TRANSLATION_KEY } from './blog';

export type BreakupPost = CollectionEntry<'breakup-blog'>;

/** Cards per blog page (the feature on page 1 is not counted). */
export const BLOG_PAGE_SIZE = 12;

export async function getLocalePosts(locale: Locale): Promise<BreakupPost[]> {
  return (await getPublishedBreakupPosts())
    .filter((p) => p.data.locale === locale)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export interface BlogListingData {
  posts: BreakupPost[];
  /** English only: the "Start here" post, shown above the grid on page 1. */
  featured?: BreakupPost;
  /** Posts that go into the paged grid. */
  listed: BreakupPost[];
  totalPages: number;
}

export async function getBlogListing(locale: Locale): Promise<BlogListingData> {
  const posts = await getLocalePosts(locale);
  // Non-English blogs have a handful of posts: show them all as cards, no feature.
  const featured =
    locale === 'en' ? posts.find((p) => p.data.translationKey === FEATURED_TRANSLATION_KEY) : undefined;
  const listed = featured ? posts.filter((p) => p !== featured) : posts;
  const totalPages = Math.max(1, Math.ceil(listed.length / BLOG_PAGE_SIZE));
  return { posts, featured, listed, totalPages };
}

export function blogPageHref(locale: string, page: number): string {
  return page <= 1 ? `/breakup-reset/blog/${locale}/` : `/breakup-reset/blog/${locale}/page/${page}/`;
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Locale and slug of a blog article from its URL (for MDX components, which get no props from the page). */
export function articleFromPath(pathname: string): { locale: Locale; slug: string } {
  const match = pathname.match(/\/breakup-reset\/blog\/([^/]+)\/([^/]+)/);
  const candidate = match?.[1];
  const known = ['en', 'de', 'es', 'fr', 'pl', 'pt'];
  const locale = (candidate && known.includes(candidate) ? candidate : 'en') as Locale;
  return { locale, slug: match?.[2] ?? 'blog' };
}
