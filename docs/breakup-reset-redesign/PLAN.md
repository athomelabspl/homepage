# Breakup Reset reskin: implementation plan

You are implementing an approved visual redesign of the Breakup Reset pages of this Astro site (`/breakup-reset/**`). The design is final. Your job is to make the live pages match it **without breaking anything that already works**. Work through the tickets in `tickets/` in order, one ticket per commit, and do not start a ticket before the previous one meets its "Done when" list.

## What you have

| Path (under `docs/breakup-reset-redesign/`) | What it is |
| --- | --- |
| `breakup-reset-website.html` | The full design spec. Open it in a browser to see every page and state. |
| `reference/screenshots/*.jpg` | The target, page by page, desktop (1440 px) and mobile (390 px). Your result should look like these. |
| `reference/pages/*.html` | Clean markup of each spec page (no scripts run, notes removed). Copy structure, class names and `data-*` hooks from here. |
| `reference/css/` | `site.css` (all reskin styles), `quiz-legacy.css` + `quiz-skin.css` (quizzes). Copy as they are. |
| `reference/fonts/` | Self-hosted fonts (8 WOFF2 + `fonts.css` + OFL licences). |
| `reference/assets/screens/` | App screenshots as WebP, 6 languages × 6 screens × 2 widths. |
| `reference/art/` | SVG illustrations (quiz art, result art, 404, sky, logo). |
| `reference/scripts/` | The page scripts (menu, tour, breathing card, store link, YouTube). |
| `reference/repo/` | **Ready, tested files** at their final repo paths. Copy them in when a ticket says so. |
| `strings.json` | Every new visible string in en, de, es, fr, pl, pt. Reviewed by native speakers. Never retype or reword these. |
| `reset-password/index.html` | The finished password-reset hand-off page. |
| `tools/verify.mjs` | The safety net. Run it after every ticket. |

## Ground rules

1. **Protected links.** These keep email confirmation, password reset and app links working. They stay byte-identical, always: `public/.well-known/apple-app-site-association`, `public/.well-known/assetlinks.json`, `public/auth/callback/index.html`, `public/_headers`, `public/robots.txt`, `public/bimi.svg`. Every existing line of `public/_redirects` stays exactly as it is (T02 appends one rule at the very end). The app sends people to `https://athomelabs.eu/auth/callback`, `/breakup-reset/reset-password/` and the legacy `/reset-password` and `/privacy-policy-*/` / `/terms-of-service-*/` addresses; `verify.mjs` fails if any of them stops resolving.
2. **Other brands stay identical.** The studio home (`/`, `/about/`, `/404.html`) and By Heart (`/by-heart/**`) must render exactly as before. That is why the reskin uses its own layout (`BreakupLayout`) and its own components in `src/components/breakup/`. Files shared with other brands stay untouched: `src/layouts/BaseLayout.astro`, `src/styles/global.css` and everything it imports, `SiteHeader.astro`, `SiteFooter.astro`, `components/mdx/FAQ.astro`, `components/mdx/AISummary.astro`, `components/blog/BlogCover.astro`, `components/blog/BlogFigure.astro`, `src/utils/markdown.ts`.
3. **Nothing is deleted or renamed** in `public/` or in `src/pages/`. Every URL that exists today exists afterwards. Old components a migrated page no longer imports stay in the repo.
4. **Content stays as it is.** Do not edit `src/content/**`, `.policy-sync/**` (legal texts synced from elsewhere) or the quiz copy in `src/config/quizzes/*.ts`. Page `<title>` and meta description stay the same (`verify.mjs` checks).
5. **Every commit is shippable.** A page moves to the reskin by switching its layout import from `AppLayout` to `BreakupLayout`. Pages not yet migrated keep the old look and keep working.
6. **Line endings.** Many files use CRLF. Edit with your editor or edit tool and keep each file's line endings. A multi-line regex or `\n`-based search-and-replace will silently miss in a CRLF file.
7. **Exact element matches.** When a ticket says "replace the `<FAQ>` element", match `<FAQ ` or `<FAQ\n`, never the prefix `<FAQ` (it also matches `<FAQPageSchema`).
8. **Copy, then adapt.** Where `reference/repo/` has a file, copy it rather than rewriting it. Where a ticket gives code, use it as written.
9. **When unsure, stop and ask.** If something in the repo differs from what a ticket describes (a file moved, a prop renamed), stop and report it instead of guessing.

## The check routine (after every ticket)

```bash
npm run build
node docs/breakup-reset-redesign/tools/verify.mjs check docs/breakup-reset-redesign/baseline.json dist
```

Build with the same environment every time (same `.env`, or none). `verify.mjs` prints `FAIL` lines and exits 1 on any failure. Some failures are expected until the ticket that fixes them:

| FAIL line | Expected until |
| --- | --- |
| `… still loads Google Fonts` | Each page's own migration ticket. After T08 there are none. |
| `/breakup-reset/legal/terms/*/index.html has 2 <h1> elements` | T03 |
| `reset-password page differs from docs/…/reset-password/index.html` | T09 |

After T09 the check must print `PASS`.

Any other FAIL line means the ticket is not done. Fix it before you commit. In particular, these must never appear: `MISSING ROUTE/FILE`, `PROTECTED FILE CHANGED`, `_redirects CHANGED`, `OTHER BRAND PAGE CHANGED`, `<title> changed`, `meta description changed`, `hreflang links dropped`, `canonical dropped`, `… removed from` (analytics, pixels, smart banner), `links to …, which does not exist`, `untracked store link`.

Then look at the pages you touched with `npm run preview` at 1440 px and 390 px wide and compare them with `reference/screenshots/`.

## Tickets

| # | Ticket | Pages it changes | Ready-made files |
| --- | --- | --- | --- |
| T00 | [Setup and baseline](tickets/T00-setup-and-baseline.md) | none | |
| T01 | [Assets, strings and helpers](tickets/T01-assets-strings-helpers.md) | none (adds files) | all |
| T02 | [Foundation: layout, header, footer, 404](tickets/T02-foundation-and-404.md) | new `/breakup-reset/404/` | all, tested |
| T03 | [Legal pages](tickets/T03-legal.md) | privacy + terms, 6 languages | all, tested |
| T04 | [Quizzes](tickets/T04-quizzes.md) | 3 quizzes × 6 languages | no-contact quiz tested; apply the same edits to the other two |
| T05 | [Landing](tickets/T05-landing.md) | landing, 6 languages | all, tested |
| T06 | [Blog index and pagination](tickets/T06-blog-index.md) | blog index, 6 languages | build from reference markup |
| T07 | [Topic hubs](tickets/T07-topic-hubs.md) | 6 English hubs | build from reference markup |
| T08 | [Articles](tickets/T08-articles.md) | every blog post | build from reference markup |
| T09 | [Password reset hand-off](tickets/T09-reset-handoff.md) | `/breakup-reset/reset-password/` | the finished file, tested |
| T10 | [Release checks](tickets/T10-release.md) | none | |

## Glossary

- **Reskin**: the new design. **Legacy**: the current one.
- **Migrated page**: a page that imports `BreakupLayout` instead of `AppLayout`.
- **Strings**: `src/config/breakup-strings.json` (a copy of `strings.json`), read with `t(locale, key, vars)` from `src/utils/breakupStrings.ts`.
- **Tracked store URL**: a store link built with `getBreakupDownloadUrl(placement)` or `getBreakupPlayStoreUrl(placement)` from `src/utils/storeLinks.ts`. Every store link on the site is one; never write a bare `apps.apple.com` or `play.google.com` URL.
