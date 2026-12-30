---
name: anniversaries
description: Update the Anniversaries page on nordling.xyz. Use when Ras sends a list or notes with anniversaries (jubileum), adds or corrects one, says what was celebrated, or wants to start a new year.
---

# Anniversaries

`/anniversaries/` shows only the celebrated ones, and each year page (`/anniversaries/<YYYY>/`) shows the full list. To update them, edit the year's data file. No template changes are needed.

## The year file

- **Data:** one file per year, `_data/anniversary-years/<YYYY>.json`, with `entries` and optional `milestones`. `_data/anniversaries.js` reads every file and stops the build with a message if a field is missing, misspelled or has the wrong type.
- **Entry:** `name`, `originYear` (number), `anniversaryOf` and `category` are required. `date` (text, e.g. `"October 4"`), `note`, `celebrated` and `links` (`label` and `url`) are optional. `anniversaryOf` finishes the sentence "50 years since …", e.g. `"album release"`.
- **Milestone:** something worth noting that isn't a number of years, e.g. a 400th race. Only `name`, `category` and an optional `note`.
- **Celebrated:** set `"celebrated": true` when Ras has done something for it (listened, watched, visited, eaten), and say what in `note` if there is something to tell. The "Celebrated" mark is enough on its own. Leave the field out otherwise. Only Ras decides what counts, so ask when it's unclear.
- **Calculated, don't write by hand:** the age, the grouping, the order (oldest first, then alphabetical within each group, so the order in the file doesn't matter), the number celebrated and the goal (the last two digits of the year: 26 in 2026, 27 in 2027).
- **New year:** add `<YYYY>.json` with `{ "entries": [] }` and fill it in. The year page, the archive link and the start page of the section follow by themselves. Until the file exists, `/anniversaries/` keeps showing the previous year. A file for a coming year can be added early: it gets its own page, but `/anniversaries/` doesn't switch until the first build of the new year.
- Adding entries or marking them as celebrated doesn't need a changelog entry. A new year does.

## From Ras's notes to the year file

Ras keeps a messy list in Obsidian through the year: mostly Swedish, grouped by age ("50th"), with links, questions, reminders and loose lines mixed in. Turn it into entries like this:

1. **Compare first.** Match the list against the year file, also across languages and spellings (Hovkapellet is "The Royal Court Orchestra"). Add what's missing, and don't add anything twice.
2. **Sort the loose lines.** Lines above the first age heading are often real anniversaries too. One line can hold several ("comic 1936 and film 1996" is two entries). Skip lines that are only reminders, and programs or articles that look back at a year (SVT's "Året var 1976"), since they don't have an anniversary themselves. Tell Ras which ones you skipped.
3. **Check the year** against a source, preferably the organization's own site. The age in the notes is only a hint: Ras often writes something down because the year fits, without knowing exactly what it is. Find out what it is too (Marsvinsholms Herrgård was a cheese, not the manor).
   - Some count their first year as number one, or celebrate a season. If the numbers don't add up, pick an `anniversaryOf` that is true for the year (e.g. `"the first plans"`) and explain in `note`.
   - "The 60th event" isn't 60 years. That's a milestone.
4. **Name it** so a reader outside Sweden understands: the official spelling (without ® or ™), "Album by Artist" for music, and the Swedish name in parentheses when the English one is hard to recognize. If a song and its album have the same year, list the album, unless Ras celebrated the song.
5. **Pick the most obvious category** among those already used in earlier years. Companies are `Brands`, whatever they make (Öhlins, Ducati, Ving), except food, which is `Food & drink`, and record labels, which are `Music`. `Organizations` is for clubs, associations and authorities. Ras's own life is `Personal`, with one entry for each thing (the course and the friendship that started there are two).
6. **Write the note** in English in Ras's voice (read [voice.md](../translate-post/voice.md) first), one to three short sentences: what Ras did, or what a reader needs to know (Let's Dance is Sweden's version of Dancing with the Stars). Entries are sorted alphabetically, so don't refer to "the one above".
7. **Keep private things out.** The page is public. Leave out reminders and questions ("See it at the cinema?", "Do I have this record?"), amounts of money and other private details.
8. **Clean the links.** Remove tracking parameters, and skip links that need a login, are ads or offers that expire, or are only loosely related.
9. **Celebrated:** only mark what the notes or a published post clearly say Ras did. Everyday use of something doesn't count by itself. Search the weeknotes for more.
10. **Be consistent.** Similar entries in the same category look the same: the same name pattern, the same `anniversaryOf` wording and the same category. Before adding an entry, look at how its closest neighbors are written and copy that. When everything is in, read the whole list category by category, not in file order, and fix whatever stands out.
   - Albums and singles are always "Title by Artist", also when it's obvious who made it or the album is named after the band ("Hotel California by Eagles", "Daughtry by Daughtry"). Never the artist first or alone.
   - `anniversaryOf`: `"album release"`, `"single release"`, `"film release"`, `"TV premiere"`, `"podcast launch"`, `"founding"` for companies and organizations, `"formation"` for bands, `"opening"` for places and restaurants, `"launch"` for products, `"first issue"` for magazines, `"first event"` for events and `"birth"` for people. Not "origin", which says nothing.
   - An event can be told as a sentence when that's what is celebrated ("Lordi wins Eurovision", "Gustav Mahler completes his Symphony No. 3"). Operas have their own category, since an opera is more than music you listen to. Ras wants these as they are.
11. **Ask once, in one message:** a short numbered list of all entries where Ras can answer with the numbers celebrated, plus the notes you left out and anything that looked wrong. Ras answers from the phone, so keep it short.

## Before pushing

Run `pnpm build`. It stops if an entry has a missing or misspelled field. Then check the number celebrated on `_site/anniversaries/index.html`.
