# T06 · Landing page

**Goal:** the full new landing page, without the interactive parts (T07).

**Files:** `src/pages/by-heart/index.astro`, new `src/styles/by-heart/landing.css`, new components in `src/components/by-heart/landing/` where a section is long.
**Source:** `mock/landing.html`. **Target:** `screenshots/landing-1440.jpg`, `landing-390.jpg`.

## Sections, in order

| # | Section | Notes |
| --- | --- | --- |
| 1 | Hero: "Be a better partner, day by day." | Heart up to 540 px, shown whole. Signup `hero`. |
| 2 | "You care. It doesn't always show." | The sample idea card and the four worries. Quotation marks only, no italics. |
| 3 | "Remember the little things." `id="how"` | Six notes and the example for Alex, not clickable yet. |
| 4 | "Know what to do today." | Phone drawn in HTML, the steady heart in its header, four check-in answers with hearts. |
| 5 | "Nobody teaches you this part." `id="learn"` | One Food for thought card. |
| 6 | "Private, so you can be honest." `id="private"` | |
| 7 | "You might be wondering" | Four questions, always open. |
| 8 | "From the blog" | The three newest real posts, through `Photo.astro`. |
| 9 | "Know your partner by heart." | Signup `end`, heart on the right, hidden on small phones. |

## Steps

1. Build the sections with the mock's text and sizes. "Alex" appears only in section 3.
2. Move the note texts and drawings out of the mock's script into the page, so everything shows without JavaScript.
3. In section 3, leave out "Try one." until T07 makes it true.
4. **Title and description.** Today's title comes out as "By Heart | By Heart". **New copy:**
   - Title: `Be a better partner, day by day` (the layout adds `| By Heart`)
   - Description: `By Heart is a private app that helps you show the person you love how much you care, with three small ideas a day. Coming soon to iPhone and Android.`
5. **Check each claim against the app again** before finishing: three ideas a day, the four check-in answers, 60 days of check-ins, the last-minute birthday plan, App Lock with face, fingerprint or PIN, discreet reminders, and what stays on the phone. The app has changed since the mock was written. Compare the privacy section with the privacy policy too. Report differences, don't reword on your own.

## Done when

- [ ] It matches both screenshots, and holds up at 768 and 320 px with no sideways scroll.
- [ ] A long post title doesn't break section 8.
- [ ] The page is complete with JavaScript off.
- [ ] Both versions of the signup look right in the hero and at the end.
- [ ] The claims check is written up for the owner.
- [ ] The check prints `PASS`.
- [ ] Commit: `reskin(by-heart T06): landing page`
