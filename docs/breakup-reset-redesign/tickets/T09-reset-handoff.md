# T09 · Password reset hand-off

**Goal:** the page people land on from the password reset email gets the reskin, and keeps working exactly as before. It was tested in Chrome: the token in the query string and the hash reaches the app link unchanged; English, German (dark mode), Polish, and a Japanese phone (falls back to English).

**This page is critical.** It is the browser fallback for the iOS Universal Link and the Android App Link `https://athomelabs.eu/breakup-reset/reset-password/`. If it breaks, people cannot reset their password. Treat every step literally.

## What stays exactly as it is

- The file path: `public/breakup-reset/reset-password/index.html`. A static file, outside the Astro layout: no analytics, no pixels, no third-party requests.
- `public/_headers` (`Cache-Control: no-store`, `X-Frame-Options: DENY`) and the legacy `/reset-password` redirects in `public/_redirects`.
- `public/.well-known/*` and `public/auth/callback/index.html`.
- The behaviour, line for line: build `breakupreset://reset-password` + `location.search` + `location.hash`, put it on the button, `window.location.replace(appUrl)` straight away, show the button and the fallback text after 2000 ms.

## What changes

The look (brand mark, fonts, colours in light and dark), the text in the phone's language (six languages, English otherwise; nothing is sent anywhere), and store links for people without the app (tracked, `utm_content=reset_password`).

## Steps

1. Replace the content of `public/breakup-reset/reset-password/index.html` with `docs/breakup-reset-redesign/reset-password/index.html`, byte for byte (copy the file; do not retype or reformat it).
2. Confirm the fonts from T01 are in `public/breakup-reset/fonts/` (the page uses `sora-latin*-wght-normal.woff2` and `bricolage-grotesque-latin*-400-normal.woff2`; without them it falls back to system fonts and still works).
3. Build and check. The `reset-password page differs` FAIL is gone. **The check must now print `PASS`.**
4. Open `dist/breakup-reset/reset-password/index.html?code=test#access_token=x` in a browser:
   - the address bar tries to open `breakupreset://reset-password?code=test#access_token=x` (the browser may ask or show nothing on a computer);
   - after 2 seconds the button, the "Still here?" text and two store buttons appear;
   - hover the button: its link ends with `?code=test#access_token=x`.
5. Do not change `src/pages/404.astro`, `public/auth/callback/index.html` or anything under `.well-known`.

## Done when

- [ ] `diff public/breakup-reset/reset-password/index.html docs/breakup-reset-redesign/reset-password/index.html` prints nothing.
- [ ] `verify.mjs check` prints `PASS`.
- [ ] Step 4 behaves as described.
- [ ] Commit: `reskin(T09): password reset hand-off restyled in place`.
