# T06 · Blog index and pagination

**Goal:** `/breakup-reset/blog/<lang>/` uses the reskin: title, topic chips, a dark "Start here" feature, a grid of article cards with one app promo in the grid, and numbered pages (12 cards per page) when a language has more posts than fit.

**Target:** `reference/screenshots/blog-*.jpg` (English, with pager) and `blog-other-*.jpg` (German with one post, and the empty state). Markup: `reference/pages/blog.html`, `blog-other.html`. Read both before you start; class names and structure come from there.

## Data (all existing, reuse it)

- Posts: `getCollection('breakup-blog')` filtered by `post.data.locale === locale`, newest first (what the page does today).
- Feature: the post with `translationKey === FEATURED_TRANSLATION_KEY` (`src/utils/blog.ts`), only on page 1. Its label is `t(locale, 'blog.featured.startHere')`.
- Cards: `title`, `description`, `cover.src` (alt `""`, the title is next to it), date `formatBlogDate(pubDate, locale)`, `t(locale, 'article.readTime', { n: readingTimeMinutes(post.body) })`, topic name from `CLUSTER_META[post.data.cluster]`, link `postHref(post.id)`.
- Chips (English only, where hubs exist): one per `BREAKUP_CLUSTERS` entry, label `CLUSTER_META[cluster].title` (as the current page does), count = English posts in that cluster, link `topicHubPath(cluster, locale)`. First chip "All articles" (`t(locale, 'blog.chips.all')`) is the current page.
- In-grid promo: after the 6th card, the dark compact promo from `blog.html` (`aside.panel.br-dark.promo-compact`), copy `t(locale, 'promo.subtitle')`, buttons tracked with `storePlacements.blogPromo` (iOS: `getBreakupDownloadUrl`, Android: `getBreakupPlayStoreUrl`).
- `<title>`, description and the `noindex, follow` rule for a language with no posts stay exactly as in the current file.

## Steps

1. Switch `src/pages/breakup-reset/blog/[locale]/index.astro` from `AppLayout` to `BreakupLayout` (`page={{ kind: 'blog' }}`, `lang={locale}`, same `title` and `description`). Remove the `LaunchBanner` import and element (the promo replaces it). Do not delete `LaunchBanner.astro`.
2. Make the article card a component, `src/components/breakup/PostCard.astro` (props: `locale`, `post`, `startHere?: boolean`), copying `article.card.br-card.post-card` from `blog.html`; T07 and T08 reuse it. Then build the page from `reference/pages/blog.html`: `section.wrap` header (h1 `t(locale,'blog.index.title')`, lead `t(locale,'blog.index.lead')`), `ul.chips.chips--scroll`, `article.panel.br-dark.featured`, `h2.vh` (visually hidden "All articles"), `div.post-grid` of `article.card.br-card.post-card`, `nav.pager`.
3. **Pagination.** Put the card-and-pager rendering in a new component `src/components/breakup/BlogListing.astro` (props: `locale`, `posts` for this page, `page`, `totalPages`, `totalPosts`, `featured` or `undefined`). Page 1 stays at `/breakup-reset/blog/<lang>/` (12 cards after the feature). Pages 2+ come from a new file `src/pages/breakup-reset/blog/[locale]/page/[page].astro` whose `getStaticPaths` returns `{ locale, page: String(n) }` for n = 2…totalPages of each language, and only for languages with more than one page (English today: 33 posts after the feature → pages 1, 2, 3). Pages 2+ have no feature and no chips, `rel="prev"`/`rel="next"` links in the head, a self canonical (the layout's `Canonical` does this) and the same title with ` · ` + `t(locale,'blog.pager.pageOf',{n,total})` appended. Pager text: `blog.pager.newer`, `blog.pager.older`, `blog.pager.pageOf`, `blog.pager.showing`, `blog.pager.end`.
4. **Empty state** (a language with zero posts): the markup of the "Empty" state in `blog-other.html`, text `blog.empty.title`, `blog.empty.body` (count = English posts), buttons `blog.empty.englishCta` → `/breakup-reset/blog/en/` and `blog.empty.homeCta` → that language's home.
5. **Non-English with posts** (all five today, one post each): the German version in `blog-other.html`: no chips, the post as the feature labelled `blog.featured.latest`, then the English-blog link row (`landing.blog.englishOnly` with the English count, button `landing.blog.englishCta`).
6. **Sitemap.** In `src/pages/breakup-reset/sitemap.xml.ts`, where blog indexes are listed ("Only list blog indexes that have published posts"), also add `/breakup-reset/blog/<lang>/page/<n>/` for every generated page 2+.
7. Build and check. Expected: the six blog index pages drop out of the Google Fonts FAILs; `breakup-reset/blog/en/page/2/` and `/3/` appear as new files without warnings. No other new FAIL.
8. Preview at 1440 and 390 px: chips scroll sideways on the phone without moving the page; cards are 3 / 2 / 1 per row as the window narrows; the promo sits after the sixth card; the pager links work both ways and the last page shows `blog.pager.end`.

## Done when

- [ ] Page 1 of every language matches the screenshots; English has pages 2 and 3; German, Spanish, French, Polish and Portuguese show their one post plus the English link.
- [ ] `/breakup-reset/blog/` still redirects to `/breakup-reset/blog/en/` (the redirect stub is untouched).
- [ ] Sitemap lists the new pages; every link in the pager resolves (the check reports none missing).
- [ ] Check: no new FAIL.
- [ ] Commit: `reskin(T06): blog index with pages`.
