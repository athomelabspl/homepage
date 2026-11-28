# T02 · Foundation: layout, header, footer, 404

**Goal:** the reskin's page shell exists, and the first page uses it: a new Breakup Reset 404 page. These files were built and tested against this repo; copy them, do not rewrite them.

## Steps

1. Copy from `docs/breakup-reset-redesign/reference/repo/` to the same paths in the repo:
   - `src/layouts/BreakupBaseLayout.astro`: the document shell. A copy of `BaseLayout.astro` with two differences only: it loads `src/styles/breakup/*` instead of `global.css`, and fonts are self-hosted instead of Google Fonts. Title format, canonical, smart app banner, PostHog, Meta/TikTok pixels and the Play referrer script are the same as in `BaseLayout.astro`. Before copying, diff the head and the `<script>` of your current `src/layouts/BaseLayout.astro` against this file; if `BaseLayout.astro` has changed since 27 Nov 2026 (commit 55bcaa6), carry that change into `BreakupBaseLayout.astro` too.
   - `src/layouts/BreakupLayout.astro`: the page layout (header, `<main>`, footer; optional `close` slot for the landing's download band).
   - `src/components/breakup/BreakupHeader.astro`: logo, nav, "Get the app", mobile menu (script included).
   - `src/components/breakup/BreakupFooter.astro`: footer with legal links, support email and the language switcher.
   - `src/components/breakup/Sky.astro`: decorative night-sky SVG.
   - `src/components/breakup/BreakupFaq.astro`: the reskin FAQ (used from T04 on).
   - `src/pages/breakup-reset/404.astro`: the 404 page.
2. Append this at the **very end** of `public/_redirects`, after a blank line. Change no other line of the file:
   ```
   # Breakup Reset: any missing page under /breakup-reset/ shows the Breakup 404 (keep this the LAST line)
   /breakup-reset/*    /breakup-reset/404/    404
   ```
   Why it is safe: Netlify only applies a rule when no file exists at the requested path (the rule has no `!`), and the rules above it (`/reset-password`, `/breakup-reset/en`, the legacy privacy and terms addresses) are matched first because Netlify reads top to bottom.
3. Leave `src/pages/404.astro` (the site-wide 404) as it is.
4. Build and check. Expected FAILs are unchanged from T00. `/breakup-reset/404/index.html` must not appear in any FAIL line.
5. `npm run preview`, open `http://localhost:4321/breakup-reset/404/` at 1440 px and 390 px, and compare with `reference/screenshots/404-desktop.jpg` and `404-mobile.jpg`. Check:
   - fonts are Sora (UI) and Bricolage Grotesque (headings); DevTools > Network shows no request to `fonts.googleapis.com`;
   - at 390 px the header shows the round menu button; it opens a panel, Escape closes it and focus returns to the button;
   - the footer's language row lists Deutsch, English (current, with a dot), Español, Français, Polski, Português, each linking to that language's home.

## Done when

- [ ] The seven files above exist and match the reference (apart from any BaseLayout change you carried over, noted in the commit message).
- [ ] `public/_redirects` differs from `main` only by the appended comment and rule at the end (`git diff main -- public/_redirects` shows only added lines at the bottom).
- [ ] Build passes; the check shows only the T00 FAIL lines.
- [ ] The 404 page matches the screenshots at both widths.
- [ ] Commit: `reskin(T02): add Breakup layout, header, footer and 404`.
