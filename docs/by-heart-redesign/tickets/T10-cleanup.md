# T10 · Loose ends and cleanup

**Goal:** nothing old left behind.

## Steps

1. **Logo.** Replace the contents of `public/by-heart/logo.svg` with `logo-on-light.svg`, keeping the file name. The studio home shows it at 46 px, so look at `/` at both widths. In `ByHeartBlogPostingSchema.astro`, use `/by-heart/icon-512.png`.
2. **Page not found.** Missing By Heart addresses show the studio's plain error page today. Add `src/pages/by-heart/404.astro` in the new layout, marked `noindex`. **New copy:**
   - "We can't find that page."
   - "The link may be old, or the address mistyped."
   - Two links: "Go to By Heart" and "Read the blog"

   In `public/_redirects`, add `/by-heart/*    /by-heart/404/    404` on its own line above the Breakup Reset 404 line. Leave the other lines alone. Leave the page out of the sitemap in `astro.config.mjs`.
3. **Menu config.** Update `nav` for `by-heart` in `src/config/brands.ts` to match the new menu, or have the new header read from it. One source, not two.
4. **Remove what nothing uses.** Search for each one first:
   - `src/layouts/ByHeartAppLayout.astro`, `src/components/blog/ByHeartBlogCard.astro`
   - `src/styles/by-heart.css`, `src/styles/tokens/by-heart.css`, and their two `@import` lines in `global.css`
5. **Landing notes in the waitlist plan.** Update the copy or status lines that no longer match.

## Done when

- [ ] `verify.mjs check … --final` prints `PASS`: no page has the old look, and no other brand's page or styles changed.
- [ ] The studio home logo looks right.
- [ ] `/by-heart/auth/callback/` and `/by-heart/reset-password/` still load their own pages, not the 404. Check on a Netlify preview if possible, since redirects don't run locally.
- [ ] The local editor's preview still has its styling.
- [ ] Commit: `reskin(by-heart T10): logo, 404 page and cleanup`
