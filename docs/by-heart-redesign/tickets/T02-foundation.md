# T02 · Foundation: layout, menu and footer

**Goal:** the frame every new page uses. Old pages keep the old layout until their own ticket.

## New files

| File | What it does |
| --- | --- |
| `src/styles/by-heart/site.css` | Color variables, type, buttons, wrap, links, focus ring, menu, footer. From `mock/site.css`. |
| `src/layouts/ByHeartBaseLayout.astro` | Page shell. A copy of `BaseLayout.astro` with the changes below. |
| `src/layouts/ByHeartLayout.astro` | Header, main, footer. Same props as `ByHeartAppLayout.astro`. |
| `src/components/by-heart/ByHeartHeader.astro` | Logo and menu, with a slot for what sits under it in the petrol area. |
| `src/components/by-heart/ByHeartFooter.astro` | Footer, with a `credits` slot. |
| `src/components/by-heart/Heart.astro` | Draws the heart at build time. |

## Steps

1. **Styles.** Take the values from `mock/site.css`, but start every rule with a `byh-` class. No rules on bare `section`, `input`, `nav`, `h2`, `p`, `a` or `button`. The cookie banner sits on the same page and would pick them up. The body gets the class `byh-site`; `verify.mjs` uses it to spot new pages.
2. **Shell.** Start from `BaseLayout.astro` and keep the Google tag, `p:domain_verify`, canonical, title format, `head` slot, Analytics, MarketingPixels, ConsentBanner and `data-brand="by-heart"`. Change only:
   - import `by-heart/fonts.css` and `by-heart/site.css` instead of `global.css`, and drop `/fonts/site.css`
   - preload the two latin font files
   - add the tab icon (`/by-heart/favicon.png`), `apple-touch-icon` (`/by-heart/icon-512.png`) and `theme-color` `#175F66`
3. **Menu.** Logo (`logo-on-dark.svg`, 38 px) with "By Heart", then How it works (`/by-heart/#how`), Learn (`#learn`), Privacy (`#private`), Blog. Under 640 px only the logo and Blog show, as in the mock. Mark the blog link with `aria-current="page"` on the index. Add a "Skip to content" link that appears on keyboard focus (**New copy**).
4. **Footer.** © 2026 CommunicateIT, Contact (`mailto:athomelabs.studio@gmail.com`), Privacy policy, Terms, Cookies (`/cookies/`), Cookie settings, At Home Labs (`/`). The settings button needs `data-cc="show-preferencesModal"`, as in `SiteFooter.astro`.
5. **Heart.** `Heart.astro` draws the 24 pieces from the JSON in the build, so the browser doesn't download the data. Props: `level` (close, steady, distant, strained), `glow`, `arrive`. Always `aria-hidden="true"`. Keep the fade-in from the mock's CSS inside `prefers-reduced-motion: no-preference`.
6. **Cookie banner colors.** Add one block to `ConsentBanner.astro`, next to the Breakup Reset one, for `body.byh-site #cc-main`: `--ck-bg #fff`, `--ck-ink #0F3A40`, `--ck-line #C3D3D0`, `--ck-fill #175F66`, `--ck-on-fill #fff`.
7. **Share tags.** In `ByHeartOpenGraph.astro` change the default picture to `/by-heart/share.png` and `twitter:card` to `summary_large_image`. Old pages benefit too.

Test the layout on a temporary page and delete it before committing.

## Done when

- [ ] On the temporary page, the banner and its settings window look right, the switches work, and Cookie settings reopens it.
- [ ] Text contrast is at least 4.5:1 everywhere in the header and footer.
- [ ] The menu fits on one line at 320 px.
- [ ] Every link can be reached and seen with the keyboard.
- [ ] The check prints `PASS`, still listing all By Heart pages as not migrated.
- [ ] Commit: `reskin(by-heart T02): layout, menu, footer and heart`
