# T00 · Setup and baseline

**Goal:** a branch to work on and a recorded snapshot of the site as it is today, which every later ticket is checked against.

## Steps

1. Read `docs/breakup-reset-redesign/PLAN.md` in full, then open `docs/breakup-reset-redesign/breakup-reset-website.html` in a browser and click through the toolbar (01 Landing … 11 Password reset) once.
2. Start from an up-to-date `main` with a clean working tree:
   ```bash
   git checkout main && git pull
   git status            # must show nothing to commit (docs/breakup-reset-redesign/ may be untracked: commit it first on main or carry it over)
   git checkout -b reskin/breakup-reset
   npm ci
   ```
3. Build the current site and record the baseline:
   ```bash
   npm run build
   node docs/breakup-reset-redesign/tools/verify.mjs snapshot dist docs/breakup-reset-redesign/baseline.json
   ```
4. Run the check against the same build:
   ```bash
   node docs/breakup-reset-redesign/tools/verify.mjs check docs/breakup-reset-redesign/baseline.json dist
   ```
   Expected output: only these FAIL lines (see the table in PLAN.md):
   - about 87 lines `… still loads Google Fonts`
   - 6 lines `/breakup-reset/legal/terms/<lang>/index.html has 2 <h1> elements`
   - 1 line `reset-password page differs from …`

   If you see any other FAIL line, stop and report it. Do not continue.
5. Commit the baseline:
   ```bash
   git add docs/breakup-reset-redesign/baseline.json
   git commit -m "reskin(T00): record baseline of the current site"
   ```

## Done when

- [ ] You are on branch `reskin/breakup-reset`, created from an up-to-date `main`.
- [ ] `docs/breakup-reset-redesign/baseline.json` is committed and was made from an unmodified build.
- [ ] The check shows only the three expected kinds of FAIL line.
