# CLAUDE.md

Working notes for Claude (and anyone else) making changes to this repo. The site is
[nordling.xyz](https://nordling.xyz), Rasmus "Ras" Nordling's personal blog, built with
Eleventy 3 on top of the Eleventy Base Blog starter.

## Working with Ras

- Reply to Ras in Swedish. Code, commit messages, PR titles and descriptions, and site content stay in English.
- Never push to `main`. Netlify deploys `main` straight to production.
- Work on a feature branch and open a pull request. Netlify builds a deploy preview for every PR, so link it when a change is visual.
- Ras reviews and merges PRs themselves, using **squash and merge**. Don't merge, and write the PR title as the commit message you'd want on `main` (short, imperative, e.g. "Use the compact Spotify player without the gap").
- Keep one goal per PR.

## Changelog (required)

Every new feature or user-visible change updates the public changelog in the same PR.

- The file is `content/changelog.md`, published at `/changelog`. It is a page on the site, so write for readers, not for developers.
- Entries are grouped by date (`YYYY-MM-DD`), newest first. Use the date the change is expected to go live.
- The newest date uses an `##` heading. When you add a new date, demote the previous newest one to `###` so it matches the older entries.
- If the newest date is already today, add your bullets to it instead of making a new heading.
- Bullets start with a past-tense verb: Added, Changed, Updated, Fixed, Removed, Refactored, Bumped, Upgraded. Nest sub-bullets two spaces in for details.
- Link to the relevant page on the site when it helps (e.g. `[Happy kodar](/blog/#happy-kodar)`).
- No semantic versioning. Dates are enough.
- Dependency bumps from Dependabot and pure typo fixes in posts don't need an entry. Upgrades worth telling readers about (a new Eleventy major or minor, a new Node LTS) do.

## Project layout

- `content/` is the Eleventy input folder. `_includes/`, `_data/` and `_config/` sit one level up (see `config.dir` in `eleventy.config.js`).
- `content/blog/elevate-with-nordling/` holds the current blog. Collection: `elevate`.
- `content/blog/dream-big/` holds posts imported from the old personal blog Dream BIG (2016 to 2020, a Jekyll site at rasmus-nordling.netlify.app). Collection: `dreambig`.
- `content/blog/happy-kodar/` holds posts imported from the old dev blog happy kodar (2012 to 2016). Collection: `happy`.
- Posts get the `posts` tag and the `layouts/post.njk` layout from `content/blog/blog.11tydata.js`. Permalinks are `/blog/<file-slug>/` for both folders.
- A post is either `my-post.md` or `my-post/index.md` with its images next to it. Images are optimized by `eleventy-img` (avif, webp, original).
- `css/` holds stylesheets that layouts inline with `<style>{% include "css/…" %}</style>`, which feeds Eleventy's CSS bundle. `public/` is copied as is to the site root (including `_redirects` for Netlify redirects).
- `_data/metadata.js` holds the site title, URL, language and author.

## Writing posts

- To turn a text from Ras (usually in Swedish) into a post in English, use the `translate-post` skill in `.claude/skills/translate-post/`. Its `voice.md` describes how Ras writes. Follow it for any English text in Ras's name, and update it when Ras corrects the tone.
- Front matter: `title`, `description`, `date` (`YYYY-MM-DD`) and `tags`. Every post needs a real `description` (one or two sentences; it becomes the page's meta description, which search engines and link previews show). Never leave a placeholder like `change me`.
- When AI helped with a post (writing, translation, images), add `aiNote: "…"` to the front matter: one or two sentences in first person on how. `layouts/post.njk` shows it in a shared "Made with AI" box under the post (`_includes/ai-note.njk`, `css/ai-note.css`). Don't write the disclosure into the post text itself.
- Use `draft: true` to keep a post out of production builds. It still shows locally with "(draft)" added to the title.
- Embeds are handled by plugins: paste a bare YouTube, Spotify, SoundCloud or Instagram URL on its own line. For SoundCloud, resolve `on.soundcloud.com` short links to the `soundcloud.com/...` URL first.
- Two or more photos in a row go in a gallery: wrap the Markdown images in `{% gallery %}` … `{% endgallery %}`. They show as a grid of thumbnails, and a click opens the photo large (`css/gallery.css`, `_includes/gallery/gallery.js`, only loaded on posts that use it). Photos inside a gallery get no figure, so a photo that needs a caption stays outside it.
- Abbreviations: add a line like `*[TSM]: Team Stockholm Marathon` (usually at the end of the post). Every TSM in that post then gets the explanation as a tooltip (`markdown-it-abbr`), and the line itself isn't shown.
- itch.io games use the `itch` shortcode: `{% itch "<game id>", "<game name>" %}`. It adds the iframe's `title` for screen readers. Don't paste raw itch.io iframes.
- Images: write `![What the photo shows](./photo.jpg "Caption")` on a line of its own, with a blank line before and after. `markdown-it-image-figures` turns it into `<figure>` with the title as `<figcaption>`. The alt text describes the image for screen readers and the caption adds context for everyone, so don't repeat one in the other. Leave the title out when there's no caption. Never put the caption as plain text on the line under the image (it ends up in the same paragraph, not as a caption) and don't hand-write `<figure>` HTML. Images on consecutive lines (one paragraph) stay plain images without a figure.
- Every image's alt text is unique on the whole site, also in a row of similar photos: describe what sets this one apart.
- Emphasis: `*italic*` and `**bold**`, never underscores. It's the style most posts already use, and asterisks also work inside a word.
- Swedish in English text: write å, ä and ö as they are (the site is UTF-8). Wrap Swedish words, phrases and titles of Swedish works in `<span lang="sv">…</span>` so screen readers pronounce them in Swedish, e.g. `<span lang="sv">*Håll Sverige Rent*</span>`. Markdown inside the span still works. Names of people, places, clubs and races don't need it.

## Anniversaries

The [Anniversaries](https://nordling.xyz/anniversaries/) page lists things with a milestone year and which of them Ras celebrated. To update it, edit the year's data file. No template changes are needed. `/anniversaries/` shows only the celebrated ones, and each year page shows the full list.

- **Data:** one file per year, `_data/anniversary-years/<YYYY>.json`, with `entries` and optional `milestones`. `_data/anniversaries.js` reads every file and stops the build with a message if a field is missing, misspelled or has the wrong type.
- **Entry:** `name`, `originYear` (number), `anniversaryOf` and `category` are required. `date` (text, e.g. `"October 4"`), `note`, `celebrated` and `links` (`label` and `url`) are optional. `anniversaryOf` finishes the sentence "50 years since …", e.g. `"album release"`.
- **Milestone:** something worth noting that isn't a number of years, e.g. a 400th race. Only `name`, `category` and an optional `note`.
- **Celebrated:** set `"celebrated": true` when Ras has done something for it (listened, watched, visited, eaten), and say what in `note`. Leave the field out otherwise. Only Ras decides what counts, so ask when it's unclear.
- **Calculated, don't write by hand:** the age, the grouping, the order (oldest first, then alphabetical within each group, so the order in the file doesn't matter), the number celebrated and the goal (the last two digits of the year: 26 in 2026, 27 in 2027).
- **New year:** add `<YYYY>.json` with `{ "entries": [] }` and fill it in. The year page, the archive link and the start page of the section follow by themselves. Until the file exists, `/anniversaries/` keeps showing the previous year. A file for a coming year can be added early: it gets its own page, but `/anniversaries/` doesn't switch until the first build of the new year.
- Adding entries or marking them as celebrated doesn't need a changelog entry. A new year does.

### From Ras's notes to the year file

Ras keeps a messy list in Obsidian through the year: mostly Swedish, grouped by age ("50th"), with links, questions, reminders and loose lines mixed in. Turn it into entries like this:

1. **Compare first.** Match the list against the year file, also across languages and spellings (Hovkapellet is "The Royal Court Orchestra"). Add what's missing, and don't add anything twice.
2. **Sort the loose lines.** Lines above the first age heading are often real anniversaries too. One line can hold several ("comic 1936 and film 1996" is two entries). Skip lines that are only reminders, and tell Ras which ones you skipped.
3. **Check the year** against a source, preferably the organization's own site. The age in the notes is only a hint.
   - Some count their first year as number one, or celebrate a season. If the numbers don't add up, pick an `anniversaryOf` that is true for the year (e.g. `"the first plans"`) and explain in `note`.
   - "The 60th event" isn't 60 years. That's a milestone.
4. **Name it** so a reader outside Sweden understands: the official spelling, "Album by Artist" for music, and the Swedish name in parentheses when the English one is hard to recognize. If a song and its album have the same year, list the album, unless Ras celebrated the song.
5. **Pick the most obvious category** among those already used in earlier years. A company is `Brands`, unless a more specific one like `Food & drink` or `Vehicles` says more (Öhlins is `Brands`, Ducati is `Vehicles`). Ras's own life is `Personal`, with one entry for each thing (the course and the friendship that started there are two).
6. **Write the note** in English in Ras's voice (see `voice.md` in the `translate-post` skill), one to three short sentences: what Ras did, or what a reader needs to know (Let's Dance is Sweden's version of Dancing with the Stars). Entries are sorted alphabetically, so don't refer to "the one above".
7. **Keep private things out.** The page is public. Leave out reminders and questions ("See it at the cinema?", "Do I have this record?"), amounts of money and other private details.
8. **Clean the links.** Remove tracking parameters, and skip links that need a login, are ads or offers that expire, or are only loosely related.
9. **Celebrated:** only mark what the notes or a published post clearly say Ras did. Everyday use of something doesn't count by itself. Search the weeknotes for more.
10. **Ask once, in one message:** a short numbered list of all entries where Ras can answer with the numbers celebrated, plus the notes you left out and anything that looked wrong. Ras answers from the phone, so keep it short.

## Style conventions

- **Happy kodar posts** have their own look. `content/blog/happy-kodar/happy-kodar.11tydata.js` sets `happyKodar: true` and the `layouts/happy.njk` layout. `layouts/post.njk`, `postslist.njk` and `blog.njk` check that flag and add `css/happy-kodar.css` plus the banner, badge and footer from `_includes/happy-kodar/`. New happy kodar posts just go in that folder. Keep the style scoped to `.hk-*` classes so the rest of the site is untouched. In dark mode it becomes the same meadow at night (stars, moon, fireflies).
- **Dream BIG posts** have their own look too. `content/blog/dream-big/dream-big.11tydata.js` sets `dreamBig: true`. `layouts/post.njk`, `postslist.njk` and `blog.njk` check that flag and add `css/dream-big.css` plus the header and badge from `_includes/dream-big/`. Keep the style scoped to `.db-*` classes. In dark mode it becomes the same page after dark.
- **Light and dark:** colors are written as `light-dark(light, dark)` (see the theme colors in `css/index.css`, `css/happy-kodar.css` and `css/dream-big.css`). Don't add `@media (prefers-color-scheme: dark)` blocks: they ignore the theme toggle. The toggle in the header (`_includes/theme/`, `css/theme-toggle.css`) cycles auto, the opposite theme and the device's theme, sets `data-theme` on `<html>` and keeps a pinned choice in `localStorage`. `theme-init.js` runs in `<head>` before paint so a pinned theme never flashes.
- **Embeds:** iframes are 16:9 by default (`css/index.css`). Spotify is the exception: it uses the compact 152px player, set both in `eleventy.config.js` (`height: "152"`) and in `css/index.css`. A 16:9 box makes Spotify show the compact player with an empty gap below it. The itch.io widget is also an exception: `.itch-embed iframe` keeps its fixed 167px height and fills the content width. So is SoundCloud: `eleventy-plugin-embed-soundcloud` uses the compact player (`small: true`) and `.soundcloud-embed iframe` keeps its 166px.
- **Third-party assets:** don't copy themes, images, icons or other assets from other sites or templates (including the old Blogger theme). Recreate the feel with our own CSS and SVGs.
- Formatting follows `.editorconfig`: tabs, LF, final newline, UTF-8.

## Running and building

- Node 24 (`.nvmrc`), pnpm (`pnpm-lock.yaml`).
- `pnpm install`, then `pnpm start` for a local server, or `pnpm build` to build into `_site/`.
- Netlify runs `npm run build` and publishes `_site` (`netlify.toml`).
- No test framework on purpose: it is a small static site with one maintainer. The build is the check.
- Before opening a PR, run `pnpm build` and make sure it passes without errors or new warnings.
- Netlify builds a deploy preview for every PR. For visual changes, open the affected pages there (light and dark mode, and a narrow mobile width) before asking Ras to merge.
- **Dead links:** when a PR adds or changes content, check the links in the Markdown files that PR touched (`git diff --name-only origin/main...HEAD -- 'content/**/*.md'`), not the whole site. Check external links with a quick request (follow redirects; a 404, 410 or a dead domain counts as dead, a 403 or 429 from a bot block doesn't) and internal links against `_site/` after `pnpm build`. Fix dead links, or point them to the Wayback Machine (`https://web.archive.org/web/<year>/<url>`) when the page is gone, and list what you changed in the PR description. Don't add a link checker to the build: checking every link on every build is slow and flaky.
- If a mistake slips through more than once, prefer a small build-time check in Eleventy (e.g. a data schema in `_data/eleventyDataSchema.js`) over adding a test framework.

## Upstream

The site follows the Eleventy Base Blog starter. When syncing upstream changes, keep our plugins, collections and happy kodar styling, and add a changelog entry that summarizes what came in.
