# T08 · Blog index

**Goal:** a lead story, topic filters and a readable grid.

**Files:** `src/pages/by-heart/blog/index.astro`, `src/utils/byHeartBlog.ts`, new `src/components/by-heart/PostCard.astro`, new `src/styles/by-heart/blog.css`.
**Source:** `mock/blog.html`. **Target:** `screenshots/blog-1440.jpg`, `blog-390.jpg`.

## Steps

1. **Helpers** in `byHeartBlog.ts`:
   - `sortPosts()`: newest first, ties settled by id. Two posts share 14 September, and the order must not change between builds.
   - `formatByHeartBlogDate()`: change to US style, "September 14, 2026", with `timeZone: 'UTC'` so the day never shifts.
2. **Header.** "Notes on staying close", its line of text, and the heart overlapping the edge as in the mock.
3. **List.** Put every post in the HTML with its category. The newest is the lead story: big photo, title, description, category and date. The rest show photo, title and category in three columns, then two, then one.
4. **Filters.** "All" plus the categories that have posts, as buttons with `aria-pressed`. The script hides the other posts and makes the first visible one the lead. Focus stays on the button. Without JavaScript the buttons don't show and all posts do.
5. **Photos** through `Photo.astro`: the lead loads right away, the others lazily.
6. **Signup** `blog` in the petrol band below the list.
7. **Credits** in the footer, linked and grouped by library ("Photos on Unsplash: …", "Photos on Burst: …"), using `cover.source`.

## Done when

- [ ] Every topic works, including "App & tools", which has one post.
- [ ] It still looks right with 28 posts. Try it locally with the 13 drafts copied in, then take them out again. **Never commit or publish them.**
- [ ] All posts are in the page source.
- [ ] Photos sent on first load at 390 px total under 300 KB.
- [ ] The title and description are unchanged.
- [ ] The check prints `PASS`.
- [ ] Commit: `reskin(by-heart T08): blog index`
