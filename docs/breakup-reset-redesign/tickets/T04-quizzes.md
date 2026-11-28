# T04 · Quizzes

**Goal:** the three quizzes (no contact, friends with your ex, ready to date; 6 languages each, 18 pages) use the reskin and keep working exactly as before.

**Target:** `reference/screenshots/quiz-desktop.jpg`, `quiz-mobile.jpg`, `quiz-states-*.jpg`; markup `reference/pages/quiz.html`, `quiz-states.html`.

## How the quiz reskin works (read this first)

The quiz scripts find and toggle elements by their `fc-*` classes, `id`s and `data-*` attributes (`fc-panel--active`, `fc-answer-card--chosen`, `#fc-cta`, `[data-answer]` …). So the markup keeps every `fc-*` class, every `id` and every `data-*` attribute. The new look comes from two stylesheets imported by each quiz component:

- `quiz-legacy.css`: the quiz rules copied unchanged from the old stylesheet (panel show/hide, transitions, reduced motion). Never edit it.
- `quiz-skin.css`: the new look, layered on top. Edit only if a ticket step says so.

`src/components/quizzes/NoContactQuiz.astro` has been converted and tested (start → situation → four answers → result → call to action, desktop and phone, no console errors). Its finished version is `docs/breakup-reset-redesign/reference/repo/src/components/quizzes/NoContactQuiz.astro`. Use it as the pattern for the other two.

## The six edits (exactly what changed in NoContactQuiz)

1. **Imports.** Replace `import AppLayout from '../../layouts/AppLayout.astro';` and `import FAQ from '../../components/mdx/FAQ.astro';` with:
   ```astro
   import BreakupLayout from '../../layouts/BreakupLayout.astro';
   import BreakupFaq from '../breakup/BreakupFaq.astro';
   import Sky from '../breakup/Sky.astro';
   import '../../styles/breakup/quiz-legacy.css';
   import '../../styles/breakup/quiz-skin.css';
   import artStart from '../../assets/breakup-art/<START ART>.svg?raw';
   import art… from '../../assets/breakup-art/<RESULT ART>.svg?raw';   // one line per result art, see the table below
   ```
   Keep every other import (Canonical, OpenGraph, Hreflang, FAQPageSchema, PhosphorIcon, configs).
2. **Layout element.** Replace the opening `<AppLayout …>` tag (all its attribute lines) with the one below, and `</AppLayout>` with `</BreakupLayout>`. Keep the quiz's own `bodyClass` value. `nav`, `homeHref` and `downloadLabel` are dropped: the reskin header builds them itself.
   ```astro
   <BreakupLayout
     title={copy.title}
     description={copy.description}
     bodyClass="page <the quiz's existing body class>"
     showSmartBanner
     lang={locale}
     page={{ kind: 'quiz', slug }}
   >
   ```
   Check that the component defines `const slug = '<quiz slug>' as const;` (NoContactQuiz does). If a quiz has no `slug` constant, add one with its URL slug: `friends-with-ex-quiz` or `ready-to-date-again-quiz`.
3. **Start panel** (the `<section … data-panel="landing">`): add the class `qstart` to the section, delete the `<img class="fc-landing-illustration" …/>`, and arrange the rest like this (same elements, new wrappers):
   ```astro
   <section class="fc-panel fc-panel--active qstart" data-panel="landing" aria-labelledby="…">
     <div class="qstart-text">
       <h2 …class="fc-panel-heading">…</h2>
       <p class="fc-panel-copy">…</p>                          <!-- the main copy -->
       <div class="qstart-go">
         <button type="button" class="fc-btn fc-btn--primary" data-action="start">…</button>
         <p class="fc-panel-copy fc-panel-copy--follow">…</p>   <!-- the small print -->
       </div>
     </div>
     <div class="qart" aria-hidden="true"><Fragment set:html={artStart} /></div>
   </section>
   ```
4. **Result panels.** In each `<section … data-panel="result-…">`, replace the `<img class="fc-result-photo" …/>` element (from `<img` to its `/>`) with:
   ```astro
   <div class="result-art" aria-hidden="true"><Fragment set:html={<the art variable for that result>} /></div>
   ```
5. **Call to action.** Before moving anything, find in the component's `<script>` how it gets the CTA. If it is `document.getElementById('fc-cta')` (true for NoContactQuiz), cut the whole `<section class="fc-cta" id="fc-cta" …> … </section>` out of the quiz card and paste it directly after the card's closing `</div>` (the `</div>` right after `<div class="fc-live" …></div>`), and add `<Sky />` as its first child. If the script finds the CTA through the card element instead (for example `root.querySelector('.fc-cta')`), leave the CTA where it is and only add `<Sky />`.
6. **FAQ.** Replace the `<FAQ …/>` element (match `<FAQ ` followed by a space or a newline, not `<FAQPageSchema`) with:
   ```astro
   <BreakupFaq items={copy.faqItems} heading={chrome.faqHeading} id="quiz-faq" />
   ```
   Leave `<FAQPageSchema … slot="head" />` exactly as it is.

## Art per quiz

| Quiz component | Start art (`artStart`) | Result panels → art |
| --- | --- | --- |
| `NoContactQuiz.astro` | `quiz-fork-dark.svg` | `result-a-more` → `distance.svg`; `result-a-ok` → `open.svg`; `result-b-tighter` → `fence.svg`; `result-b-ok` → `open.svg` |
| `FriendsWithExQuiz.astro` | `quiz-friends-dark.svg` | `result-ready` → `quiz-friends-dark.svg`; `result-not-ready` → `distance.svg` |
| `ReadyToDateAgainQuiz.astro` | `quiz-sprout-dark.svg` | `result-ready` → `quiz-sprout-dark.svg`; `result-slow-down` → `open.svg`; `result-go-slow` → `fence.svg` |

`result-go-slow` has no photo today. Insert its `<div class="result-art" …>` as the first element inside that `<section>`, so all results look alike. ReadyToDateAgainQuiz also picks its CTA heading with `[data-cta-tier]` instead of `[data-cta-path]`; that is handled by its script and needs no change. All three quizzes get the CTA with `document.getElementById('fc-cta')` (checked on 27 Nov 2026), so in all three the CTA moves below the card; still confirm it in step 5 of the edits.

## Steps

1. Copy `reference/repo/src/components/quizzes/NoContactQuiz.astro` over `src/components/quizzes/NoContactQuiz.astro`. Before that, run `git diff main -- src/components/quizzes/NoContactQuiz.astro`: if the file changed on `main` after 27 Nov 2026 (commit 55bcaa6), do not copy; apply the six edits by hand instead.
2. Apply the six edits to `FriendsWithExQuiz.astro` and `ReadyToDateAgainQuiz.astro` with the art from the table.
3. Do not edit `src/config/quizzes/*.ts`, the `<script>` blocks of the quiz components, or the quiz page files in `src/pages/breakup-reset/blog/<lang>/*-quiz.astro`.
4. Build and check. The 18 quiz pages drop out of the Google Fonts FAILs. No other new FAIL (in particular no `<title> changed`, `ld+json dropped`, `hreflang links dropped`).
5. Click through each quiz in English at 1440 px and 390 px, and one non-English language each (de, pl, pt), with the browser console open:
   - start panel: text on the left, art on the right on desktop; art on top on the phone;
   - every path reaches a result: the right art, the result text left-aligned, the tip box where the quiz has one;
   - the call to action appears below the card as a dark panel with the heading that matches the path, and its button is a tracked store link;
   - "Back" and "Start again" work; the progress bars fill;
   - the FAQ rows open and close; opening one closes the other;
   - zero console errors.

## Done when

- [ ] All three quiz components use `BreakupLayout`, `quiz-legacy.css`, `quiz-skin.css`, `BreakupFaq`, SVG art; no `AppLayout`, no `fc-landing-illustration`, no `fc-result-photo` left.
- [ ] `git diff main` shows no change to any `<script>` block, `data-*` attribute, `id` or `fc-*` class in the quiz components (only the six edits).
- [ ] Every path of every quiz reaches its result and CTA in the browser, desktop and phone, with no console errors.
- [ ] Check: no new FAIL; quiz pages absent from Google Fonts FAILs.
- [ ] Commit: `reskin(T04): quizzes`.
