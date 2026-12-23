# By Heart redesign: implementation plan

Written 23 December 2026. Status: built (T00 to T10, and T11's local checks), not released. Waiting for the owner's go-ahead. See CLAIMS_CHECK.md first. The saved baseline is from 23 December, so Breakup Reset posts published since then make `verify.mjs` report changed pages.

This moves the approved By Heart mock onto the real site (`/by-heart/**`). Work through the tickets in order, one commit per ticket. A ticket is finished when every box in its "Done when" list is ticked.

## Scope

**Changes:** the landing page, blog index, 15 published articles (and every later one), privacy policy, terms, share pictures, tab icon, and a new "page not found" page.

**Stays the same:** every address, all article and legal wording, the studio pages, Breakup Reset, and the two pages the app opens (`by-heart/auth/callback`, `by-heart/reset-password`).

**Not in this plan:** the email waitlist's database and functions. Those are in `docs/BY_HEART_WAITLIST_PLAN.md`. This plan builds the form and keeps it switched off until they are live.

## What you have

Everything is under `docs/by-heart-redesign/`.

| Path | What it is |
| --- | --- |
| `reference/mock/` | The approved mock: `landing.html`, `blog.html`, `article.html`, `site.css`, `heart.js`. **The source for layout, sizes and copy.** Serve the folder over HTTP to view it. |
| `reference/screenshots/` | What each page should look like at 1440 and 390 px. |
| `reference/heart/` | The app's heart and note drawings as data, and the script that exports them from the app. |
| `reference/logo/`, `reference/fonts/` | The app's logo files and tab icon; Lora and Manrope with licenses. |
| `reference/repo/` | The photo-resizing file, tried in a full build. Copy it as is. |
| `tools/verify.mjs` | Compares a build with the site as it was. |

## Tickets

| # | Ticket | Pages it changes | Needs |
| --- | --- | --- | --- |
| T00 | [Setup and baseline](tickets/T00-setup.md) | none | your go-ahead |
| T01 | [Fonts, logos, heart, share picture](tickets/T01-assets.md) | none | T00 |
| T02 | [Foundation: layout, menu, footer](tickets/T02-foundation.md) | share tags only | T01 |
| T03 | [Legal pages](tickets/T03-legal.md) | privacy, terms | T02 |
| T04 | [Signup form](tickets/T04-signup.md) | none | T02 |
| T05 | [Resized photos](tickets/T05-photos.md) | none | T00 |
| T06 | [Landing page](tickets/T06-landing.md) | landing | T02, T04, T05 |
| T07 | [Landing: note demo and heart motion](tickets/T07-landing-demo.md) | landing | T06 |
| T08 | [Blog index](tickets/T08-blog-index.md) | blog index | T02, T04, T05 |
| T09 | [Articles and the local editor's preview](tickets/T09-articles.md) | every article | T08 |
| T10 | [Loose ends and cleanup](tickets/T10-cleanup.md) | studio home logo, new 404 | T03 to T09 |
| T11 | [Final checks and release](tickets/T11-release.md) | goes live | T10 |

T03, T04 and T05 don't depend on each other.

## Decisions already made

- Headline: "Be a better partner, day by day."
- Button: "Keep me posted". Small print: "We'll send launch news, plus the odd tip or offer. Unsubscribe any time."
- The four check-in answers show small hearts. The hero heart fits whole on every screen.
- The Today screen stays drawn in code until real screenshots exist.
- No reviews or user numbers, and no "free", until the store listing is live.

## Where the site must differ from the mock

The mock left these out or got them slightly wrong for a live site.

| Mock | Site | Why |
| --- | --- | --- |
| No cookie settings in the footer | Keep the "Cookie settings" button | Visitors must be able to change their choice. It exists today. |
| Small print has no link | Add a "Privacy policy" link | The waitlist plan asks for it. |
| Styles like `section{}`, `input{}`, `p{}` | Every rule starts with a `.byh-` class | Plain rules would also hit the cookie banner and break its switches. |
| No tables, small headings or numbered lists | Style all of them | Existing posts and drafts use them. |
| Fixed list of posts, filled in by script | Built from the real posts, present in the HTML | Search engines and readers without scripts see every article. |
| Photo credits as plain text | Credits keep their links, and name the right library | The new covers come from Burst, not Unsplash. |
| Google Fonts | Fonts from our own site | Already the rule on this site. |
| Hero shows only the email form | A "coming soon" version too | The form can't work until the waitlist is live. |

## Ground rules

1. **Protected files.** `public/by-heart/auth/callback/index.html` and `public/by-heart/reset-password/index.html` stay byte-identical. The app depends on them, and their colors are already within a shade of the new ones.
2. **Shared files stay as they are:** `BaseLayout.astro`, `SiteHeader.astro`, `SiteFooter.astro`, `BlogCover.astro`, `BlogFigure.astro`, `components/mdx/*`. By Heart gets its own versions in `src/components/by-heart/`. The two exceptions are one added block in `ConsentBanner.astro` (T02) and two removed lines in `global.css` (T10).
3. **No wording changes** in `src/content/by-heart-blog/`, `docs/by-heart-drafts/` or `.policy-sync/`.
4. **Copy comes from the mock,** word for word. New text needed for the site is written out in its ticket and marked **New copy**. No em dashes. US English.
5. **Work on `main`,** one commit per ticket, naming files explicitly (never `git add -A`). Don't push before T11 without the owner's OK: a push goes live.
6. **Every commit can go live.** If a post has to be published midway, the site works, with old and new pages side by side.
7. **The `by-heart` repo is read-only.**
8. **If the repo differs from what a ticket says, stop and ask.**

## The check, after every ticket

```bash
npm run build
node docs/by-heart-redesign/tools/verify.mjs check docs/by-heart-redesign/baseline.json dist
```

It must print `PASS`. It fails if:

- an address, file, redirect or sitemap entry disappears, or a protected file changes
- any studio or Breakup Reset page, or its styles, change
- an article or legal page loses wording, a heading link, its title, description, structured data or analytics
- a page in the new look has a broken link, more than one `h1`, no cookie settings button, an SVG share picture, a picture without alt text, or Google Fonts

If you edit an existing post yourself while this is running, take a new baseline of that state, or its wording check will fail.

Then compare the changed pages with `reference/screenshots/` at 1440 and 390 px. Also check 768 px, which has no reference picture.

## Tried before writing this

- `verify.mjs`: passes on today's site, and caught each kind of break I introduced on purpose: a lost sentence, a changed protected file, a changed shared style, a lost redirect, dead links.
- Photo resizing: a full build worked. The 28 cover photos go from 5.3 MB to 0.4 MB (480 px) or 1 MB (800 px).
- Removing the old By Heart styles from `global.css`: all 108 other pages stayed identical.

## Watch out for

- **Valentine's posts start on 8 January 2027.** They work in either look. Finishing T09 first means they launch in the new one.
- **By Heart posts have no date check.** Anything in `src/content/by-heart-blog/` goes live at the next build, whatever its date. The daily publishing job only looks at Breakup Reset posts.

## Later

| Item | Waits for |
| --- | --- |
| Turn on the signup form | The waitlist plan: functions live and privacy policy updated. Then set `PUBLIC_BYHEART_WAITLIST_URL` in Netlify and redeploy. |
| Today screen in the hero | Real app screenshots |
| Store buttons in place of the form | Store listings |
| Topic pages for the blog | The SEO plan's clusters. They can replace the filter buttons from T08. |
| A named author with a short bio | Your decision. The SEO plan recommends it. |
