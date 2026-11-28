# T10 · Release checks

**Goal:** prove the reskin is complete and that nothing important broke, then ship it with a ready rollback.

## 1. On the branch

- [ ] `npm ci && npm run build` succeeds with no warnings you did not have on `main`.
- [ ] `node docs/breakup-reset-redesign/tools/verify.mjs check docs/breakup-reset-redesign/baseline.json dist` prints `PASS`.
- [ ] `git diff main --stat -- src/content .policy-sync src/config/quizzes public/.well-known public/auth public/_headers src/layouts/BaseLayout.astro src/styles/global.css src/components/SiteHeader.astro src/components/SiteFooter.astro src/components/mdx/FAQ.astro src/components/mdx/AISummary.astro src/components/blog/BlogCover.astro src/components/blog/BlogFigure.astro src/utils/markdown.ts` prints nothing.
- [ ] `git diff main -- public/_redirects` shows only the two appended lines (comment + 404 rule).
- [ ] No `AppLayout` import remains under `src/pages/breakup-reset/` or in `BreakupLanding.astro` or the quiz components (`grep -rn "AppLayout" src/pages/breakup-reset src/components/BreakupLanding.astro src/components/quizzes`).
- [ ] Every page type matches its screenshot at 1440 and 390 px (landing en/de, blog en/de, a hub, an article, each quiz, privacy, terms pl, 404, reset).
- [ ] Keyboard only: Tab through the landing; every control shows a focus ring; the menu traps focus and Escape closes it; the tour tabs move with the arrow keys; FAQ rows open with Enter.
- [ ] With "reduce motion" on (OS setting): the tour does not animate its panels, the breathing card switches without growing.

## 2. On the Netlify deploy preview (open a pull request; Netlify builds it)

- [ ] `/breakup-reset/does-not-exist/` shows the Breakup 404 and DevTools > Network shows status 404.
- [ ] `/does-not-exist/` (outside Breakup) shows the studio 404, as before.
- [ ] Redirects still answer 301: `/reset-password` → `/breakup-reset/reset-password/`; `/breakup-reset/reset-password` → with slash; `/privacy-policy-en/` → `/breakup-reset/legal/privacy/en/`; `/terms-of-service-pl/` → `/breakup-reset/legal/terms/pl/`; `/breakup-reset/en/` → `/breakup-reset/`; `/breakup-reset/blog/` → `/breakup-reset/blog/en/`.
- [ ] `curl -sI https://<preview>/.well-known/apple-app-site-association` shows `content-type: application/json`; the body is unchanged. Same for `assetlinks.json`.
- [ ] `curl -sI https://<preview>/breakup-reset/reset-password/` shows `cache-control: no-store`.
- [ ] PostHog, Meta and TikTok requests fire on the landing (if the preview has the env keys) and do not fire on legal pages or on the reset page.

## 3. Release and phone tests (right after the production deploy)

Universal Links and App Links only work on `athomelabs.eu`, not on a preview URL, so these run on production. Deploy at a quiet time, and keep the Netlify "Deploys" page open: "Publish deploy" on the previous production deploy rolls everything back in one click.

- [ ] iPhone with the app installed: in the app, request a password reset; tap the email link: the app opens on the new-password screen.
- [ ] iPhone without the app (or open the link on a computer): the reset page shows, then after 2 seconds the button and the store links.
- [ ] Sign up with a new email; tap the confirmation link: the app opens (this is `/auth/callback`, which must be untouched).
- [ ] Android with the app: the same two links open the app.
- [ ] The landing, blog and one quiz load in Safari on iPhone with correct fonts (Polish page too), and the Smart App Banner still appears on the landing.

If any item in section 3 fails: roll back with "Publish deploy" on the previous deploy first, then investigate.

## Done when

- [ ] Every box above is ticked, and the pull request records who ran the phone tests and when.
