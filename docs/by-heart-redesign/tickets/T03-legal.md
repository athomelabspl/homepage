# T03 · Legal pages

**Goal:** privacy policy and terms in the new look. The simplest pages, so they prove the foundation.

**Files:** `src/pages/by-heart/legal/privacy/index.astro`, `src/pages/by-heart/legal/terms/index.astro`, new `src/styles/by-heart/legal.css`.

The mock has no legal page. Use the article mock's text styles.

## Steps

1. Switch both pages to `ByHeartLayout`. Keep `disableAnalytics`, the title, the description and the "Last updated" date.
2. Title and date go in the petrol header. The text sits below on white, 680 px wide, 17 px, in the article's heading and link styles.
3. Style everything `renderMarkdown` produces: headings, lists, bold, rules, links. Long addresses and emails must wrap on a phone.

Don't edit `.policy-sync/`. It's copied in from the app repo.

## Done when

- [ ] Both pages have one `h1` and no sideways scroll at 320 px.
- [ ] Neither page loads PostHog or the Google tag, as today.
- [ ] The check prints `PASS`, with two fewer pages left to migrate.
- [ ] Commit: `reskin(by-heart T03): legal pages`
