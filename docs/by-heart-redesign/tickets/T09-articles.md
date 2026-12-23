# T09 · Articles and the local editor's preview

**Goal:** every article in the new template, with not a word changed.

**Files:** `src/pages/by-heart/blog/[slug].astro`, new `src/styles/by-heart/article.css`, new `Figure.astro`, `Takeaways.astro`, `Faq.astro` and `Related.astro` in `src/components/by-heart/`, `tools/cms/index.html`.
**Source:** `mock/article.html`. **Target:** `screenshots/article-1440.jpg`, `article-390.jpg`.

## Steps

1. **Header.** Title, description, then category, date and reading time, "Back to the blog", and the cover photo in 3:2. The mock doesn't show an author, so the "By Heart Team" line goes. The structured data keeps its author.
2. **Contents list.** From the `h2` headings that `render(post)` returns, plus the questions section. Hidden under 900 px, and left out if there are fewer than three headings. Some drafts have 14, so give it a maximum height and its own scroll.
3. **Text.** `<Content components={{ AISummary: Takeaways, BlogFigure: Figure }} />`. Heading ids stay as they are.
4. **Style everything posts use:** `h2`, `h3`, bulleted and numbered lists, quotes, bold, links, figures, and **tables**. The mock has no table. Give it a pale header row and thin row lines, and let it scroll sideways inside its own box on a phone.
5. **Questions.** All answers open, as in the mock, including `elaboration`. Keep `FAQPageSchema`.
6. **Signup** `article` after the questions.
7. **More to read.** `relatedPosts()` in `byHeartBlog.ts`: three posts, same category first, then the newest, never the current one.
8. **Cover credit** in the footer, linked, using `cover.source`.
9. **Local editor.** The preview in `tools/cms/index.html` (`preview()`) uses the old class names and `global.css`. Point it at `by-heart/fonts.css`, `site.css` and `article.css` with the new classes. **Without this the owner's preview loses its styling in T10.**

## Done when

- [ ] All 15 articles pass the wording check.
- [ ] These look right at 1440 and 390 px: the gift ideas article (the reference), one with a table, one with a portrait cover, and the draft with the most headings (`what-to-write-in-a-valentines-card`), previewed locally.
- [ ] Contents links stop with the heading in view.
- [ ] `npm run cms` shows drafts and published posts in the new look, and saving still works. Test saving on a throwaway draft.
- [ ] The check prints `PASS`.
- [ ] Commit: `reskin(by-heart T09): articles and editor preview`
