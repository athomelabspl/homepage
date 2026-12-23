# T01 · Fonts, logos, heart and share picture

**Goal:** add the files later tickets use. No page changes.

## Steps

1. **Fonts.** Copy `reference/fonts/*` to `public/by-heart/fonts/`. Create `src/styles/by-heart/fonts.css` with four `@font-face` rules, `font-display: swap`:

   | Family | File | Weight |
   | --- | --- | --- |
   | `Lora` | `lora-latin-…`, `lora-latin-ext-…` | `400 700` |
   | `Manrope` | `manrope-latin-…`, `manrope-latin-ext-…` | `200 800` |

   Copy the `unicode-range` values for latin and latin-ext from the Lora rules in `public/fonts/site.css`.
2. **Logos.** Copy from `reference/logo/` to `public/by-heart/`: `logo-on-dark.svg`, `logo-on-light.svg`, `favicon.png`, `icon-512.png`. Leave the existing `logo.svg` alone until T10.
3. **Heart.** Copy `reference/heart/heart-data.json` to `src/components/by-heart/heart-data.json`, and `reference/mock/img/heart-glow.png` to `public/by-heart/heart-glow.png`.
4. **Check the heart is still current.** From the `by-heart` repo (read only), run `export.ts` with the output going to a temp folder, then compare it with the JSON. If the app's heart changed, use the new export and tell the owner.
   ```bash
   npx --no-install tsx <homepage>/docs/by-heart-redesign/reference/heart/export.ts <by-heart> <temp>/heart-data.js
   ```
   The export is wrapped in `const HEART_DATA=…;`. Strip that before comparing.
5. **Share picture.** Make `public/by-heart/share.png`, 1200 x 630: the heart about 420 px wide, centered, on a gradient from `#175F66` (top) to `#0F3A40` (bottom). No text. Build it as an SVG from the heart data and turn it into a PNG with `sharp`. Aim for under 200 KB.

## Done when

- [ ] All files are in place and the font files load from `/by-heart/fonts/`.
- [ ] The heart data matches the app's current export.
- [ ] `share.png` is exactly 1200 x 630. Open it and look.
- [ ] The check prints `PASS`.
- [ ] Commit: `reskin(by-heart T01): fonts, logos, heart data and share picture`
