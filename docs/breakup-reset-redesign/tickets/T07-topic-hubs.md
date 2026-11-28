# T07 · Topic hubs

**Goal:** the six English topic hubs (`/breakup-reset/blog/en/topics/<cluster>/`) use the reskin: breadcrumb, title and intro, the pillar article highlighted with the topic's quiz beside it, the other articles as cards, and links to every other topic.

**Target:** `reference/screenshots/hub-*.jpg`; markup `reference/pages/hub.html`.

## Data (all existing)

From the current `src/pages/breakup-reset/blog/en/topics/[cluster].astro`: `CLUSTER_META[cluster]` (`title`, `description`, `quizHref`, `quizLabel`), `getClusterPosts(allPosts, cluster, 'en')`, the pillar (`role === 'pillar'`), the rest, `readingTimeMinutes`, `postSlug`. Strings: `hub.eyebrow` ("Topic · {count} articles"), `hub.more`, `hub.back`, `hub.quizMeta`, `blog.featured.startHere`.

## Steps

1. Switch the page from `AppLayout` to `BreakupLayout` with `lang="en"` and `page={{ kind: 'hub', cluster }}`. Keep `title={meta.title}`, `description={meta.description}` and the `OpenGraph` element exactly as they are.
2. Rebuild the body from `reference/pages/hub.html`:
   - `section.wrap` with `nav.crumbs` (Blog → this topic), `h1.h1-page` = `meta.title`, `p.lead` = `meta.description`, `p.meta` = `t('en','hub.eyebrow',{count})`;
   - `div.hub-top`: the pillar as `article.card.br-card.post-card` with `span.start-tag` ("Start here"); beside it, when `meta.quizHref` exists, the dark `div.panel.br-dark` with `h2.h4` = `meta.quizLabel`, meta `hub.quizMeta` and the arrow link to `meta.quizHref`. Without a quiz, the pillar card takes the full width;
   - `div.post-grid` of the other posts (same card as T06);
   - `ul.chips` of the other topics (label `CLUSTER_META[c].title`, count, `topicHubPath(c)`), then the back link `hub.back` → `/breakup-reset/blog/en/`.
3. Reuse the card markup you wrote in T06 (put it in `src/components/breakup/PostCard.astro` if you have not already, and use it in both places).
4. Build and check. The six hub pages drop out of the Google Fonts FAILs; nothing else new.
5. Preview `/breakup-reset/blog/en/topics/no-contact/` (has a quiz) and `/breakup-reset/blog/en/topics/product/` (check whether it has a quiz; if not, the pillar card is full width) at 1440 and 390 px.

## Done when

- [ ] All six hubs render with the reskin; each one's title, description and Open Graph tags are unchanged.
- [ ] Check: no new FAIL.
- [ ] Commit: `reskin(T07): topic hubs`.
