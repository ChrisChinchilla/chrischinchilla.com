---
name: update-highlights
description: Refresh the home page "Highlights" (featured content) on chrischinchilla.com by editing herotext/heroimage frontmatter. Use when asked to update featured/highlighted posts on the home page, after publishing a newsletter or event, or when the check:highlights prebuild warning fires.
---

# Update home page highlights

Manual highlights are any entry in `posts`, `books`, `events`, `podcasts`, `newsletters`, `stories`,
`music`, `games` or `gear` whose frontmatter has **both** `herotext` and `heroimage`.
`src/utils/highlighted.ts` collects them and sorts them newest first. There is no manual order and
no cap, so every flagged item shows (the grid has 3 columns, so 6 or 9 items fill it evenly).
Events and games have no detail page and link to `/events` and `/games`. Gear links to
`/gear/<id>/`. Gear has no publish date, so it is sorted by `modifiedDate` (no `modifiedDate` sorts
last, and an old one counts as a throwback).

## Rules (also in `.claude/CLAUDE.md`, enforced by `scripts/check-highlights.mjs`)

1. Every event starting in the next 6 weeks is featured. Past events are unflagged.
2. Only the latest newsletter is featured. Unflag the previous one.
3. One throwback: a featured item older than 12 months.
4. Always feature exactly one software project. The homepage selects it automatically using
   the newest valid `modifiedDate` in `src/content/software`. Production builds choose randomly
   among ties or across all projects if no dates are usable. The card uses the project summary
   and image with fallbacks. Leave hero fields off software entries and only change
   `modifiedDate` for substantive updates.
5. Count the automatic software card towards the minimum. Fill up to at least six with the latest items.

## Steps

1. Run `npm run check:highlights` (or `node scripts/check-highlights.mjs`) to see what breaks the rules.
2. List manual highlights (the automatic software card is additional):
   `grep -rl '^herotext:' src/content`
3. List recent content (posts, podcasts, newsletters, events, books, music, games, gear) by date to
   find the newest candidates. For gear, use `modifiedDate`. Look at `git log -- src/content` to see what has been added
   since the last refresh.
4. Make the changes:
   - **Unflag**: delete both the `heroimage:` and `herotext:` lines (and the folded text under
     `herotext: >-`). Leave all other frontmatter alone.
   - **Flag**: add both fields just before the closing `---`:
     ```yaml
     heroimage: <path>
     herotext: >-
       One or two sentences in Chris's voice (first person, British spelling).
     ```
5. Run the check again until it reports `Home highlights check: OK`.
6. Don't commit without asking. Summarise what was added and removed, and why, for Chris.

## Choosing items

- **Keep a mix of activities** (tech, writing, music, games). Past refreshes kept the current book,
  music release and game alongside the newest post and podcast, rather than filling every slot with
  the newest posts. Swap like for like: replace a podcast episode with the newer episode, not with
  a post.
- **Gear**: feature a gear item when it is newly added or substantially updated (with a new
  `modifiedDate`), and swap it like for like.
- **Latest items**: prefer substantial pieces. Small release-note posts (for example a run of Vale
  plugin version posts) usually don't belong; ask first if unsure.
- **Throwback**: pick a post with its own page on the site. Chris removed the 2017 DZone article
  (it had `publication_url`, so it linked off-site), so skip external posts. Also skip very short
  posts, and posts whose `image` is a generic `*-chinchilla.*` default. An item from the same month
  in an earlier year, or one linked to something current, works well. Begin the herotext with
  "From the archives: a <year> look at …".
- **heroimage values**:
  - posts: reuse the entry's `image` (an R2 key such as `articles/foo.jpg`)
  - podcasts: `/src/assets/images/tech-lounge.png`
  - events/games without their own art: `/src/assets/images/defaults/game-chinchilla.jpg`
  - newsletters: a `newsletters/<name>.png` R2 key (look at earlier issues)
  - books/music: the cover URL already used elsewhere in the entry
  - gear: reuse the entry's `image`
- **Placeholder images**: posts using the default `blog-chinchilla.jpg` as `heroimage` should be
  given a real image when one exists.

## Accessibility and other surfaces

`HighlightedCard` renders `herotext` as the card description, so write it as plain, readable
text, not just a list of keywords. Changing highlights doesn't affect SEO surfaces (RSS,
sitemap, llms.txt), and it doesn't need a `modifiedDate`.
