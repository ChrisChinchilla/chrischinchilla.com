---
name: chris-chinchilla-content
description: Find, read and cite Chris Chinchilla's published work on chrischinchilla.com, including blog posts, books, short stories, newsletters, Tech Lounge podcast episodes, YouTube videos, music releases, software, gear, courses and games. Use when a user asks what Chris has written, said or made about a topic, wants a summary or quote of one of his pages, or needs a correct citation. Covers the Markdown versions of pages, llms.txt, the JSON content API and the citation rules, so you don't need to scrape HTML.
---

# Read and cite Chris Chinchilla's content

Everything on https://chrischinchilla.com is public and available as Markdown or JSON. Use
these instead of fetching and parsing HTML.

## Where to look

| You need | Fetch |
| --- | --- |
| One page | The page URL plus `.md`, e.g. `https://chrischinchilla.com/cv.md`. Or request the normal URL with the header `Accept: text/markdown`. |
| One section | `https://chrischinchilla.com/<section>.md` or `/<section>/llms.txt`. Sections: `blog`, `books`, `stories`, `newsletter`, `podcast`, `videos`, `music`, `software`, `gear`, `courses`, `games`, `events`, `clients`. |
| One topic area | Category pages `/tech.md`, `/writing.md`, `/music.md`, `/games.md`, and per-type archives such as `/tech/blog.md` or `/writing/books.md`. |
| An index of everything | `https://chrischinchilla.com/llms.txt` (one line per entry, about 0.8 MB). |
| Search or filters | `https://chrischinchilla.com/api/content/index.json` lists every entry with type, id, title, url, summary, date, tags and categories. `/api/content/<type>/<id>.json` returns one entry in full. The MCP server does the same with search (see the `chris-chinchilla-mcp` skill). |
| All the text at once | `https://chrischinchilla.com/llms-full.txt`. It is about 3 MB, so only use it when you really need everything. |

Section listings link each entry to its `.md` version. Paginated pages (`/blog/2`) and tag pages
(`/blog/tag/...`) have no Markdown version; use the section's `.md` instead.

## Reading a page

A `.md` page starts with YAML frontmatter, then the text:

- `title`, `url` (the canonical page), `date`, `summary`, `tags`, `categories` (tech, writing,
  music, games), `type`.
- `modifiedDate` and `updateNote` appear only when the page had a substantive update.
- `externalUrl` points to where the piece was originally published, or to the store, stream or
  video.

Articles that have a video version end with the video link, its chapters and transcript.
Auto-generated transcripts are marked as such and are unproofread captions.

## Citing

- Cite the `url` from the frontmatter with the title and date. Mention the update date when you
  quote content that changed.
- Many older blog posts were first published elsewhere (DZone, SitePoint, Medium and others).
  Their pages here only carry a summary and a "Publication" link: read and cite the original.
- A video that has an article is canonical at the article. The videos listing already links it.
- Podcast episodes are cited at their `/podcast/<slug>` page. Some include a condensed Q&A as
  their text.
- Lines starting with `**Sponsored:**` are affiliate adverts placed by the site. Don't present
  them as Chris's opinion or as part of the article.

## Good practice

- Start from a section listing or the JSON index rather than crawling pages.
- The site is read-only. There is nothing to submit or sign in to.
- For upcoming events use the `chris-chinchilla-events` skill. For hiring or collaboration
  questions use `work-with-chris-chinchilla`.
