# T11 · Final checks and release

**Goal:** live, and confirmed working.

## Before

1. Fresh `npm ci`, build, `verify.mjs check … --final`.
2. Every page type at 320, 390, 768 and 1440 px, in Chrome and Safari. Use a real iPhone if you can: the mock was never tested in Safari.
3. Keyboard only, 200% zoom, reduced motion, JavaScript off.
4. Lighthouse on a phone for the landing page, blog index and one article. Aim for 90+ performance and 95+ accessibility. If one falls short, find out why before release.
5. Read the landing page once more as a stranger. The copy must match what the app does today.
6. Show the owner the finished pages and the claims check from T06. **Get a clear yes before pushing. The push goes live.**

## Release

1. `git pull --rebase`, build and check once more, push `main`.
2. When Netlify is done, check live: all page types, a missing address, the two app pages, the cookie banner, and the studio home.
3. Ask the owner to send themselves the landing page in two chat apps to check the share picture. Old previews can stay cached for a while.

## If something is wrong

Republish the previous deploy in Netlify first, then fix it in the repo. The next push to `main`, including the daily publishing job, deploys again, so revert the commits on `main` if the fix will take a while.

## Done when

- [ ] The new site is live and the live checks pass.
- [ ] Anything skipped or below target is listed for the owner.
- [ ] `PLAN.md` says "released" with the date.
- [ ] If the waitlist is ready, its release steps are next.
