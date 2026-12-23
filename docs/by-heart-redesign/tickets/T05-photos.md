# T05 · Resized photos

**Goal:** stop sending full-size photos to small cards. Some covers are over 800 KB, and the new blog shows all of them on one page.

## Steps

1. Copy `reference/repo/src/pages/by-heart/blog/img/[...file].webp.ts` to the same path under `src/`. At build time it makes 480, 800 and 1200 px WebP copies of everything in `covers/` and `figures/`. New photos added through the editor are picked up automatically.
2. Add `sharp` to `dependencies` at the version already in `package-lock.json`. Astro installs it today, but only as an optional extra.
3. Create `src/components/by-heart/Photo.astro`. Props: `src`, `alt`, `sizes`, `ratio`, `eager`.
   - For paths under `/by-heart/blog/covers/` or `/figures/`: write a `srcset` with the three widths and use the original JPG as the plain `src`.
   - For any other path: a plain `img`.
   - Set `width`, `height` and `object-fit: cover`, so the page doesn't jump while loading. Two covers and several figures are portrait photos.
4. Share tags keep using the original JPGs.

## Done when

- [ ] `dist/by-heart/blog/img/covers/` has three files per cover.
- [ ] The copies are not in the sitemap.
- [ ] They also load under `npm run dev`.
- [ ] The build got no more than about 30 seconds slower (it was about 15 in the trial).
- [ ] The check prints `PASS`.
- [ ] Commit: `reskin(by-heart T05): resized blog photos`
