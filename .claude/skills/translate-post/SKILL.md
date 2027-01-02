---
name: translate-post
description: Turn a text from Ras (usually Swedish) into a formatted English blog post in Ras's own voice, and suggest a fitting image. Use when Ras pastes or points to a text, notes or a draft and wants it translated, rewritten or made into a post for nordling.xyz.
---

# Translate a text into a blog post

Input: a text from Ras, usually in Swedish, pasted in chat or in a file. Output: a post in English that sounds like Ras wrote it, formatted for this repo, plus an image suggestion.

Read [voice.md](voice.md) before you translate, every time. The slug, front matter, image, embed and Swedish-in-English rules are in "Writing posts" in `CLAUDE.md`. Follow them, they aren't repeated here.

## 1. Read the source

- Work out what kind of post it is (personal story, review or list, tech or project, reflection) and read one or two of the posts listed for that type in `voice.md`, so the voice is fresh.
- A finished text gets translated: keep its order, its paragraphs and all of its content. Loose notes get composed into a post, using only what the notes say.
- Weave in any editing notes Ras left in the text ("change this to…") and leave the notes themselves out.
- Never add facts, feelings, jokes, morals or links that aren't in the source. If something is ambiguous, pick the likeliest reading, carry on, and list it under questions in step 6.

## 2. Translate

- Translate the meaning, not the words. Then read the English on its own, without the Swedish next to it, and rewrite whatever sounds translated. `voice.md` lists the usual traps.
- No Swedish words that need explaining. Use the closest English equivalent. Keep Swedish only for names and titles, or when the word itself is the point.
- Swap Swedish brands and services that only Swedes know for what they are ("Biluppgifter" became "the vehicle register"), unless the brand matters to the story.
- Keep the edge. Don't soften opinions, swearing or self-irony, and don't make them sharper either.

## 3. Format

- Create `content/blog/elevate-with-nordling/<slug>/index.md`. Pick the slug by the slug rule in "Writing posts" in `CLAUDE.md`. Check that no other post in `content/blog/` has the same slug, since all three blogs share `/blog/<slug>/`.
- Front matter: `title`, `description`, `date` (today, unless Ras says otherwise), `draft: true`, `aiNote` and `tags`.
- `aiNote` says truthfully, in first person, what AI did with this post. For a plain translation: `"I wrote this post in Swedish, and an AI translated it into English."` If AI also composed the text from notes, or made the image, say that too. If you left something out on purpose (privacy, other people, work, links), end the note with a sentence that starts with "Censored" and gives the reason and the kind of thing, without giving away the content ("Censored for my friends' privacy: details about their money, jobs and dating."). Tell Ras exactly what it was.
- Tags: one to four, reused from the existing ones (`grep -rhA15 '^tags:' content/blog --include=*.md | grep '^ *- ' | sort | uniq -c | sort -rn`). Suggest a new tag only when nothing fits and there will be more posts like it. Don't use `Nordling.xyz` unless the post is about the site.
- Use headings only if the text needs them. Short stories have none.

## 4. Suggest an image

Do this for every new post, unless Ras sent their own images. Their own photos always win.

1. Pick the one scene, object or mood the post is really about. Prefer something concrete from the text over a symbol (no handshakes, light bulbs or people pointing at laptops).
2. Search Unsplash with web search limited to `unsplash.com`, two or three different English queries. Open the best hits and check what the photo actually shows, who took it, and that the page says it's free under the Unsplash License. Skip Unsplash+ photos, which need a paid license.
3. Suggest the best one, with up to two alternatives. For each: a link to its Unsplash page, the photographer, and half a sentence on why it fits. Suggest where it goes: under the intro when it sets the scene, last when it works as a punchline.
4. Don't put a photo in the post until Ras has picked it. Then download it into the post's folder as `.jpg`. Get the photo's `https://images.unsplash.com/photo-…` address by fetching its Unsplash page with WebFetch, and request it with `?fm=jpg&q=80&w=2000&fit=max` (the page's own download link refuses scripts, so don't use it). Look at the file and add it with alt text that describes what you see. Never hotlink. Credit isn't required but it's good manners, so use the caption: `![What the photo shows](./name.jpg "Photo: Jane Doe / Unsplash")`. If the download is blocked, ask Ras to save the file in the folder under the name you used.

If nothing fits, say so instead of offering a so-so photo, and offer to make an image. Suggest a concrete motif in one sentence and let Ras choose:

- You make it. Ras prefers realistic and moody over cartoonish.
- You write a prompt in English for an image generator. Describe scene, details, light, mood and format (16:9). Describe the style in words, never by naming a game, film or artist.

An image made with AI must be mentioned in `aiNote`.

## 5. Check

- Compare with the source paragraph by paragraph: nothing missing, nothing added, and names, numbers and dates unchanged.
- Run the checklist at the end of `voice.md`.
- Run `pnpm build`. A draft is left out of that build, so also check the page itself with `pnpm start`.

## 6. Hand over

Reply to Ras in Swedish, briefly:

- the post, as a file or link they can open
- the title, plus one or two alternatives if the title is yours
- the image suggestion, or the offer to make one
- only questions that matter: ambiguous passages, real people who may not want to be named, and wording where the tone was a judgment call

Finish the text together before anything is pushed. When Ras says it's done, remove `draft: true`, set the date, push the branch and open a pull request.

If Ras corrects wording in a way that would apply to future posts too, add it to `voice.md` in the same pull request.
