// By Heart's blog has no locales, unlike Breakup Reset's — so this stays a
// small, single-language counterpart to utils/blog.ts rather than adding a
// locale parameter to that file's locale-keyed helpers. Pure, locale-agnostic
// helpers (readingTimeMinutes, postSlug) are reused directly from there.

/** Newest first. Ties are settled by id, so the order never changes between builds. */
export function sortPosts<T extends { id: string; data: { pubDate: Date } }>(posts: T[]): T[] {
  return [...posts].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id));
}

export function formatByHeartBlogDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

/** Posts to read next: the same category first, then the newest. Never the current one. */
export function relatedPosts<T extends { id: string; data: { pubDate: Date; category: string } }>(posts: T[], current: T, count = 3): T[] {
  const others = sortPosts(posts.filter((post) => post.id !== current.id));
  const same = (post: T) => post.data.category === current.data.category;
  return [...others.filter(same), ...others.filter((post) => !same(post))].slice(0, count);
}
