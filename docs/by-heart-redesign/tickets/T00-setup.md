# T00 · Setup and baseline

**Goal:** a clean starting point and a record of today's site to compare against.

## Steps

1. Read `PLAN.md`, then look through the mock and the six screenshots.
2. Sort out the owner's uncommitted work first. **Ask the owner, don't commit it for them.** Later tickets touch these files:
   - `package.json`, `package-lock.json` (the `cms` script): T05 edits both
   - `src/content.config.ts`, `src/components/blog/BlogCover.astro` (the photo `source` field): T09 relies on it
   - `tools/cms/`: T09 edits its preview
3. `git pull` on `main`, then `npm ci`.
4. Build and record:
   ```bash
   npm run build
   node docs/by-heart-redesign/tools/verify.mjs snapshot dist docs/by-heart-redesign/baseline.json
   node docs/by-heart-redesign/tools/verify.mjs check docs/by-heart-redesign/baseline.json dist
   ```
5. Commit `docs/by-heart-redesign/`.

## Done when

- [ ] The owner's pending files are committed, or they've said how to handle them.
- [ ] The snapshot lists 19 By Heart pages (more if posts were added since).
- [ ] The check prints `PASS`.
- [ ] Commit: `reskin(by-heart T00): plan, reference files and baseline`
