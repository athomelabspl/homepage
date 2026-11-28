# T01 · Assets, strings and helpers

**Goal:** add the files every later ticket uses. No page changes yet, so the site renders exactly as before.

## Steps

1. **Fonts.** Copy the 8 `.woff2` files and the 3 `LICENSE-*.txt` files from `docs/breakup-reset-redesign/reference/fonts/` to `public/breakup-reset/fonts/`.
2. **App screenshots.** Copy the folder `docs/breakup-reset-redesign/reference/assets/screens/` to `public/breakup-reset/screens/` (result: `public/breakup-reset/screens/<lang>/<screen>-400.webp` and `-800.webp`, 72 files).
   Note: `pl/sky-sphere-*.webp` is the English capture on purpose (the Polish iOS capture is broken). Leave it.
3. **Illustrations.** Copy every file from `docs/breakup-reset-redesign/reference/repo/src/assets/breakup-art/` to `src/assets/breakup-art/`. They are imported as text with `?raw`, never linked by URL.
4. **Styles.** Create `src/styles/breakup/` and copy into it:
   - `reference/fonts/fonts.css`
   - `reference/css/site.css`
   - `reference/css/quiz-legacy.css`
   - `reference/css/quiz-skin.css`
5. **Strings.** Copy `docs/breakup-reset-redesign/strings.json` to `src/config/breakup-strings.json` unchanged.
6. **Helpers.** Copy from `docs/breakup-reset-redesign/reference/repo/`:
   - `src/utils/breakupStrings.ts` (`t(locale, key, vars)`)
   - `src/utils/breakupLanguageLinks.ts` (where each footer language link points)
7. **Blog in the nav for every language.** In `src/config/breakup-chrome.ts`, in `getBreakupChrome`, the non-English `nav` array has Home and Privacy only. Add Blog between them, so it becomes:
   ```ts
   nav: [
     { label: ui.homeLabel, href: breakupHomeHref(landing) },
     { label: 'Blog', href: `/breakup-reset/blog/${landing}/` },
     { label: ui.privacyLabel, href: getLegalPath('privacy', landing) },
   ],
   ```
   ("Blog" is the same word in all six languages, see `nav.blog` in strings.json.) This also adds the link to the legacy header of non-English pages, which is fine: those blog pages exist.
8. **Store placements.** In `src/utils/storeLinks.ts`, add three entries to `storePlacements` (keep the existing ones exactly as they are):
   ```ts
   homeDownloadIos: 'home_download_ios',
   homeDownloadAndroid: 'home_download_android',
   resetPassword: 'reset_password',
   ```
9. Build and check (PLAN.md, "The check routine"). Expected FAILs are unchanged from T00. New files under `breakup-reset/fonts/` and `breakup-reset/screens/` may show as WARN only if they are not on the allowed list; they are on it, so you should see none.

## Done when

- [ ] `public/breakup-reset/fonts/` has 8 `.woff2` and 3 licence files; `public/breakup-reset/screens/` has 6 folders × 12 files.
- [ ] `src/styles/breakup/` has `fonts.css`, `site.css`, `quiz-legacy.css`, `quiz-skin.css`, byte-identical to the reference.
- [ ] `src/config/breakup-strings.json`, `src/utils/breakupStrings.ts`, `src/utils/breakupLanguageLinks.ts`, `src/assets/breakup-art/*.svg` exist.
- [ ] `getBreakupChrome('de').nav` has three items: Start, Blog, Datenschutz.
- [ ] `storePlacements` has the three new keys and all old keys unchanged.
- [ ] `npm run build` passes; the check shows the same FAIL lines as T00 and nothing else.
- [ ] Commit: `reskin(T01): add fonts, screens, art, styles, strings and helpers`.
