# T08 · Articles

**Goal:** every blog post (`/breakup-reset/blog/<lang>/<slug>/`, 39 pages) uses the reskin: header with breadcrumb and meta, cover with credit, the article body with the reskin's article components, FAQ, and the sidebar. No `.md`/`.mdx` file changes: the components inside posts are swapped where the page passes them to `<Content components={…}>`.

**Target:** `reference/screenshots/article-*.jpg`; markup `reference/pages/article.html` (it contains one of every article element); component states in `reference/pages/components.html` ("Takeaways box", "Promo blocks", "Quiz promo cards", "Download block").

## New components (all in `src/components/breakup/`, copy markup and classes from `article.html`)

| New component | Replaces, only on Breakup pages | Props (same as the old one) | Markup in `article.html` |
| --- | --- | --- | --- |
| `BreakupTakeaways.astro` | `mdx/AISummary.astro` (shared with By Heart) | slot | `section.takeaways`, heading `t(locale,'article.keyTakeaways')` |
| `BreakupFigure.astro` | `blog/BlogFigure.astro` (shared) | `photo` (src, alt, credit, creditUrl, photoUrl) | `figure.figure` + `span.credit` "Photo by {name} on Unsplash" with both links, from `article.photoCredit` |
| `BreakupArticlePromo.astro` | `mdx/ArticlePromo.astro` | none; derive `locale` and `slug` from `Astro.url.pathname` exactly as `ArticlePromo.astro` does | `aside.panel.br-dark.promo-full`: title `getPromoCopy(locale).title` (`p.h3-lg`), `ul.checks` of `getPromoCopy(locale).features`, iOS + Android buttons tracked with source `blog-${slug}` (same as today), `<Sky />` |
| `BreakupQuizPromo.astro` | `mdx/NoContactQuizPromo`, `FriendsWithExQuizPromo`, `ReadyToDateQuizPromo` | `quiz: 'no-contact' \| 'friends' \| 'ready'` | `aside.card.br-card.quiz-promo` with `div.art` (the quiz's `-orb.svg` art), title, text and link copied word for word from the old component |
| `BreakupDownloadCta.astro` | `mdx/DownloadCTA.astro` | `source?` (default `storePlacements.blogDownloadCta`) | `section.card.dl-cta` without the `div.qr` element (the spec's QR is a placeholder) |
| `BreakupYouTube.astro` | `mdx/YouTubeEmbed.astro` | `id`, `title` | `div.yt` with `data-yt-id={id}` `data-yt-title={title}`, the play button label `t(locale,'video.play',{title})`, note `video.consent`, and `reference/scripts/youtube.js` as its `<script>`. Nothing from YouTube loads until the button is pressed. |
| `BreakupArticleHeader.astro` | `blog/BlogArticleHeader.astro` | same props | `header.article-head` (crumbs, `h1.h1-page`, `p.lead`, `div.article-meta`) and `figure.cover-fig` with `figcaption.credit`. Render the cover `<img>` here directly; do not use `BlogCover.astro` (shared). |
| `BreakupSidebar.astro` | `TopicNav` + `RelatedPosts` in the sidebar | `locale`, `topicNav`, `relatedPosts` | `aside.aside` with `section.card`, `a.hub-link`, `ul.side-list` |

The old components stay in the repo unchanged (By Heart and unmigrated code may use them).

## Steps

1. Create the components above. For the quiz promos, open each old file and copy its heading, text, link and button label exactly.
2. In `src/pages/breakup-reset/blog/[locale]/[...slug].astro`:
   - switch `AppLayout` to `BreakupLayout` with `lang={locale}` and `page={{ kind: 'article', translations }}`, where `translations` maps each sibling's locale to its path (the page already builds `hreflangPaths` from the siblings with the same `translationKey`; reuse it);
   - keep every head element as it is: `Hreflang`, `OpenGraph`, `BlogPostingSchema`, `FAQPageSchema`, `SoftwareApplicationSchema` (product cluster);
   - replace the body with the `article.html` structure: `BreakupArticleHeader`, then `div.wrap.article-layout` with `div.prose` (the `<Content>`) and `BreakupSidebar`;
   - change only the values of the `components` mapping, keeping the keys, so posts need no edit:
     ```astro
     <Content components={{
       AISummary: BreakupTakeaways,
       ArticlePromo: BreakupArticlePromo,
       BlogFigure: BreakupFigure,
       DownloadCTA: BreakupDownloadCta,
       FriendsWithExQuizPromo: BreakupFriendsQuizPromo,
       NoContactQuizPromo: BreakupNoContactQuizPromo,
       ReadyToDateQuizPromo: BreakupReadyQuizPromo,
       YouTubeEmbed: BreakupYouTube,
     }} />
     ```
     The three quiz-promo entries are one-line wrapper components in `src/components/breakup/` (Astro frontmatter cannot hold inline JSX), each just `<BreakupQuizPromo quiz="…" />`;
   - replace `<FAQ items={faqItems} />` with `<BreakupFaq items={faqItems} heading={…} id="article-faq" />`, heading `t(locale,'article.faq.title',{ topic: post.data.title })`. Leave `<FAQPageSchema …>` alone.
3. **Tables.** Markdown tables in posts render as bare `<table>`. Add a small script to the page (or a rehype step) that wraps each `.prose table` in `<div class="table-wrap" tabindex="0" role="region" aria-label="…">` and appends `<p class="scroll-hint">` with `t(locale,'article.tableHint')` after it, as in `article.html`. Without it, wide tables push the page sideways on phones.
4. Build and check. All article pages drop out of the Google Fonts FAILs, so after this ticket there must be **no** Google Fonts FAIL at all. Nothing else new; in particular `ld+json dropped`, `Open Graph tags dropped` and `hreflang links dropped` must not appear.
5. Preview at 1440 and 390 px, with the console open:
   - `/breakup-reset/blog/en/urge-to-text-ex-how-to-stop/` (takeaways, promo, figure);
   - the post that embeds 19 YouTube videos (search `YouTubeEmbed` in `src/content/breakup-blog/en/`): the page loads nothing from youtube.com until you press a play button (DevTools > Network), then that one video plays in place;
   - a post with a table, at 390 px: the table scrolls inside its box, the page does not;
   - `/breakup-reset/blog/de/kostenlose-app-liebeskummer-trennung-ios-android/`: German labels, the footer language switcher sends English to the English version of the same article when one exists.

## Done when

- [ ] All 8 components exist; the article page imports none of `AISummary`, `BlogFigure`, `ArticlePromo`, `DownloadCTA`, the three quiz promos, `YouTubeEmbed`, `FAQ`, `BlogArticleHeader`, `TopicNav`, `RelatedPosts`.
- [ ] No file in `src/content/` changed.
- [ ] Check: no new FAIL, and zero `still loads Google Fonts` lines.
- [ ] The preview checks above pass.
- [ ] Commit: `reskin(T08): articles`.
