# T05 · Landing

**Goal:** the landing (`/breakup-reset/` and `/breakup-reset/{de,es,fr,pl,pt}/`) uses the reskin: hero with phone, the pinned feature tour with the breathing card, quiz rows, blog section, FAQ, and the download band that shares the ink field with the footer. All of it was built and tested against this repo (English and German, desktop and phone, no console errors, `verify.mjs` clean).

**Target:** `reference/screenshots/landing-*.jpg`, `landing-de-*.jpg`, `landing-tour-step-1…5-desktop.jpg`.

## Steps

1. Copy from `docs/breakup-reset-redesign/reference/repo/`:
   - `src/components/breakup/IPhone.astro`: the CSS phone frame.
   - `src/components/breakup/Screen.astro`: one app screenshot (`/breakup-reset/screens/<lang>/<name>-400|800.webp`).
   - `src/components/breakup/BreatheCard.astro`: "Breathe with me" (canvas + script).
   - `src/components/breakup/BreakupTour.astro`: the night-band feature tour (script included).
   - `src/components/BreakupLanding.astro`: replaces the current file.

   Before replacing `BreakupLanding.astro`, run `git diff main -- src/components/BreakupLanding.astro src/config/breakup-landing.ts`. If either changed after 27 Nov 2026 (commit 55bcaa6), stop and report.
2. Do not change `src/pages/breakup-reset/index.astro` or `src/pages/breakup-reset/[locale]/index.astro`; they already render `<BreakupLanding locale=… />`.
3. What the new landing keeps, so check it is still true after you copy: `<title>` and meta description from `getBreakupLandingCopy(locale)` (`copy.title`, `copy.description`); `Hreflang`, `OpenGraph`, `SoftwareApplicationSchema`, `FAQPageSchema` in the head; the smart app banner. The FAQ schema now lists the same four questions the page shows (from strings.json), which is correct. The quiz rows use `copy.featuredQuizzes` (titles, descriptions, links) from the existing config.
4. Leave `src/config/breakup-landing.ts` as it is. Its hero carousel, stats and old FAQ entries are simply no longer rendered.
5. Build and check. The six landing pages drop out of the Google Fonts FAILs; nothing else new.
6. Preview `/breakup-reset/` and `/breakup-reset/de/` and `/breakup-reset/pl/`:
   - 1440 × 900: scroll through the tour. The band pins, one step at a time, the tab bar fills, the phone screen changes with the text. Click "Help me right now" and press Start on the breathing card: the dots grow and the word reads Inhale… (Polish: Wdech…).
   - 1280 × 620 (a short laptop): every tour step fits on screen, tabs included.
   - 390 × 844: the tour is a plain list with one phone per step; nothing scrolls sideways.
   - The download band and the footer share one dark field; "Get the app" in the header jumps to it on desktop.
   - On an iPhone or with an iPhone user agent, "Get the app" opens the App Store link (tracked: `utm_content=home_header_ios`).
   - Console: no errors (a missing `/favicon.ico` is not from this work).

## Done when

- [ ] Five files copied; `git diff` of `BreakupLanding.astro` against the reference is empty.
- [ ] Check: no new FAIL; landing pages absent from Google Fonts FAILs.
- [ ] The landing matches the screenshots in English and German at 1440 and 390 px; the tour and the breathing card work as described.
- [ ] Commit: `reskin(T05): landing`.
