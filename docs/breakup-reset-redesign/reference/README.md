# Reference package

Everything the tickets point to. Generated from the design spec on 27 Nov 2026. Start with `../PLAN.md`.

| Folder | Contents | Used in |
| --- | --- | --- |
| `repo/` | Finished files at their final repo paths, built and tested against this repo. Copy, do not rewrite. | T01–T05 |
| `css/` | `site.css` (all reskin styles), `quiz-legacy.css` (old quiz rules, unchanged, never edit), `quiz-skin.css` (new quiz look). | T01 |
| `fonts/` | Sora (variable), Bricolage Grotesque 400, Space Mono 400/700, Latin + Latin Extended WOFF2, `fonts.css`, OFL licences. | T01 |
| `assets/screens/` | App screenshots, `<lang>/<screen>-400.webp` and `-800.webp`. Polish `sky-sphere` is the English capture on purpose. | T01 |
| `art/` | SVG illustrations. The same files are in `repo/src/assets/breakup-art/`. | T01, T04, T05, T08 |
| `scripts/` | Page scripts as plain JS (already inside the `repo/` components; `youtube.js` is used in T08). | T08 |
| `pages/` | Clean markup of every spec page, rendered with scripts off. Class names and `data-*` hooks are authoritative; text is not (take it from `../strings.json` or the existing configs). | T06–T08 |
| `screenshots/` | The target: every page at 1440 px (`-desktop`) and 390 px (`-mobile`), the five tour steps, and the reset page states. | every ticket |

`../tools/verify.mjs` is the check run after every ticket. `../strings.json` holds every new visible string in six languages.
