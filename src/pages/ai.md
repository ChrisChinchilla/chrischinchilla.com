---
title: 'Use this site with AI'
summary: 'How to read and search this site with AI agents: a remote MCP server, in-browser WebMCP tools, a JSON content API, Markdown versions of content and listing pages, Agent Skills, and llms.txt.'
layout: '~/layouts/MarkdownLayout.astro'
modifiedDate: 2026-12-13
---

Everything on this site is public, and I want it to be easy for the AI tools you already use to read it, search it, and cite it properly. There are six ways in, from most to least interactive.

## MCP server

The site runs a read-only [Model Context Protocol](https://modelcontextprotocol.io) server. Point an MCP-capable assistant at it and it can browse and search everything here, rather than guessing from search results.

**Server URL:** `https://chrischinchilla.com/mcp` (Streamable HTTP, no sign-in)

To add it:

- **Claude Code:** `claude mcp add --transport http chrischinchilla https://chrischinchilla.com/mcp`
- **Claude (web and desktop):** add a custom connector in your connector settings and paste the URL above.
- **Other clients:** most accept a remote HTTP server URL in their MCP settings. The [MCP Inspector](https://github.com/modelcontextprotocol/inspector) is handy for trying it out.

Tools it offers:

| Tool | What it does |
| --- | --- |
| `list_content_types` | Lists every content type (blog, books, podcasts, videos, music, games, and more) with counts, plus the four site categories: tech, writing, music, and games. |
| `list_content` | Browses a listing, newest first, for one content type or all of them. Filter by category, tag, or date, and page through the results. |
| `search_content` | Fuzzy search across titles, summaries, and tags, with the same filters. |
| `get_content` | Fetches one entry in full, with its Markdown text and links, by type and id or by page path. |
| `list_tags` | Lists the tags in use and how many entries use each. |

Try asking: "Using the chrischinchilla.com MCP server, what has Chris written about podcasting?" or "List Chris's most recent music releases."

## WebMCP in the browser

In browsers that support [WebMCP](https://webmachinelearning.github.io/webmcp/), an early web standard that lets a page offer tools to the browser's built-in AI agent, every page here registers the same tools directly. There is nothing to install or configure. It also adds a tool for reading any page on the site, such as the CV. Browser support is still limited, so if your browser doesn't have it, the page simply behaves as normal.

## JSON content API

The same data the tools use is available as plain static JSON:

- [`/api/content/index.json`](/api/content/index.json) lists every entry with its type, summary, date, tags, and categories.
- `/api/content/<type>.json` lists one content type, for example [`/api/content/books.json`](/api/content/books.json).
- `/api/content/<type>/<id>.json` returns a full entry, including the Markdown text. Articles that have a video version also include a `videos` list with the YouTube link, chapters, and a transcript where one exists (auto-generated transcripts are marked as such). For those videos, the entry in the `videos` listing points at the article, which is the canonical page.

## Markdown versions of pages

Every article, book, story, newsletter, podcast episode, and other content page has a Markdown version. Add `.md` to the page's URL, for example [`/cv.md`](/cv.md) for [my CV](/cv). The home page is [`/index.md`](/index.md).

- **Content pages** start with YAML frontmatter (title, canonical URL, dates, summary, tags, and categories), followed by the text. Articles with a video version also include its chapters and transcript.
- **Section listings** such as [the blog](/blog.md) link to every entry in Markdown. Listings for events and clients include the entries in full because they have no individual pages.
- **Category pages** such as [Tech](/tech.md) show up to ten entries per section and link to complete archives such as [Tech blog posts](/tech/blog.md). Each listing is also available as an `llms.txt` file, for example [the blog index](/blog/llms.txt) or [the Tech blog index](/tech/blog/llms.txt).
- **Content negotiation** lets you request Markdown at the HTML address of a supported page. Try `curl -H "Accept: text/markdown" https://chrischinchilla.com/cv`.

Tag pages and numbered archive pages such as `/blog/2` have no separate Markdown version. Use the complete section listing instead.

Each supported HTML page points to its Markdown version with a `<link rel="alternate" type="text/markdown">` tag. The "Open with AI" menu in the bottom right of articles copies the same Markdown, links to it, or opens the page in an assistant.

## Agent Skills

The site publishes [Agent Skills](https://agentskills.io/): short instruction files that teach an agent how to do a specific task with this site, so it doesn't have to work it out by reading every page. They're listed in a discovery index at [`/.well-known/agent-skills/index.json`](/.well-known/agent-skills/index.json), following the [draft discovery convention](https://github.com/cloudflare/agent-skills-discovery-rfc), and every response advertises it with a `Link: rel="agent-skills"` header.

| Skill | What it helps with |
| --- | --- |
| [`chris-chinchilla-content`](/.well-known/agent-skills/chris-chinchilla-content/SKILL.md) | Finding, reading, and citing anything on the site: which Markdown, llms.txt, or JSON URL to use, and how to cite correctly. |
| [`work-with-chris-chinchilla`](/.well-known/agent-skills/work-with-chris-chinchilla/SKILL.md) | Deciding whether and how to work with me: services, the experience behind them, and how to get in touch. |
| [`chris-chinchilla-events`](/.well-known/agent-skills/chris-chinchilla-events/SKILL.md) | Upcoming and past talks and events, including the calendar feed. |
| [`chris-chinchilla-mcp`](/.well-known/agent-skills/chris-chinchilla-mcp/SKILL.md) | Connecting to the MCP server and choosing the right tool. |

Tools that support skills can load them from the index. You can also save a `SKILL.md` file into your own skills folder, for example `~/.claude/skills/<name>/SKILL.md` for Claude Code.

## llms.txt

If your tool prefers a single text file, [`/llms.txt`](/llms.txt) is an index of everything on the site, and [`/llms-full.txt`](/llms-full.txt) contains the full text.

## Notes

All of this is read-only and covers content that is already public. If you build something with it, or something doesn't work, [get in touch](/contact).
