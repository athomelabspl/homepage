# T07 · Landing: note demo and heart motion

**Goal:** visitors can pick a note and type a name, and the hero heart catches the light once.

**Source:** the script at the end of `mock/landing.html`, and `react()` in `mock/heart.js`.

## Note demo

1. The notes become buttons with `aria-pressed`. Picking one fills in its drawing and changes the idea. Put "Try one." back.
2. Typing a name updates the idea. An empty field reads "your partner". The limit is 18 characters. Insert it as text, never as HTML.
3. Announce the new idea to screen readers after a short pause in typing, not on every letter.
4. **Privacy.** Put `ph-no-capture` on the whole demo, so analytics can't record a partner's name from the idea text. Don't store the name or put it in the address.

## Heart

1. When the pieces have arrived, play the corner flashes once. Take the timing from the heart data, and pass the page only the few numbers and shapes it needs.
2. With reduced motion on, there's no fade-in, no flash and no idea animation.

## Done when

- [ ] Every note and an empty, one-letter and 18-letter name fit at 1440 and 390 px.
- [ ] Typing `<b>x</b>` shows those characters.
- [ ] With analytics on, no PostHog request contains the typed name.
- [ ] With reduced motion, `document.getAnimations()` is empty on load.
- [ ] Script specific to this page is under 10 KB.
- [ ] The check prints `PASS`.
- [ ] Commit: `reskin(by-heart T07): note demo and heart motion`
