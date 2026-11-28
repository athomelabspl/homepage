# T03 · Legal pages

**Goal:** privacy and terms (6 languages each, 12 pages) use the reskin: title, a table of contents ("On this page"), and the policy text. Fixes the duplicate `<h1>` on the terms pages. Built and tested against this repo.

**Target:** `reference/screenshots/legal-desktop.jpg`, `legal-mobile.jpg`; markup `reference/pages/legal.html`.

## Steps

1. Copy from `docs/breakup-reset-redesign/reference/repo/`:
   - `src/utils/breakupLegal.ts`: `prepareLegalHtml(html)` drops the document's own leading `<h1>` (terms files start with `# Terms of Service — Breakup Reset`), gives each `<h2>` an id and returns the TOC list, and wraps tables in `div.table-wrap` so they scroll sideways on phones.
   - `src/pages/breakup-reset/legal/privacy/[locale].astro`
   - `src/pages/breakup-reset/legal/terms/[locale].astro`

   These replace the current files. Before copying, diff your current files against `main`: if either page changed after 27 Nov 2026 (commit 55bcaa6), stop and report.
2. What stays the same (already true in the copied files, check it): `disableAnalytics` (no PostHog or pixels on legal pages), the `Hreflang` component with all six languages, the title from `getLegalTitle`, the description `${title} for Breakup Reset.`, the text from `loadLegalHtml`.
3. Do not edit `.policy-sync/**`, `src/utils/legal.ts` or `src/utils/markdown.ts`. The "Last updated" date is the first row of each document's own table, so the page does not repeat it.
4. Build and check. The six `has 2 <h1> elements` lines are gone; the 12 legal pages no longer appear in `still loads Google Fonts` lines. Nothing else new.
5. Preview `/breakup-reset/legal/privacy/en/` at 1440 px and `/breakup-reset/legal/terms/pl/` at 390 px:
   - desktop: TOC in a sticky left column, text on the right, one horizontal rule above each section heading (not two);
   - phone: TOC collapses into an "On this page" / "Na tej stronie" row that opens; the first table scrolls sideways inside its rounded box; the page itself never scrolls sideways;
   - every TOC link jumps to its section; Polish characters (ą, ł, ś) render in the same font as the rest.

## Done when

- [ ] The three files match the reference.
- [ ] Check: no `<h1>` FAILs; legal pages absent from Google Fonts FAILs; no new FAIL of any other kind.
- [ ] `view-source:` of `/breakup-reset/legal/terms/en/` has exactly one `<h1>`, and every `<h2>` in the policy has an `id`.
- [ ] Commit: `reskin(T03): legal pages with table of contents`.
