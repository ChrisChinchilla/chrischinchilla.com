---
name: chris-chinchilla-mcp
description: Connect to and use the read-only MCP server for chrischinchilla.com at https://chrischinchilla.com/mcp, which searches and reads Chris Chinchilla's blog posts, books, podcasts, videos, music, events and more. Use when a user wants to add the site to Claude Code, Claude or another MCP client, or when you have MCP tools available and need to know which tool and arguments to use.
---

# Chris Chinchilla's MCP server

- **URL:** `https://chrischinchilla.com/mcp`
- **Transport:** Streamable HTTP, stateless, JSON responses
- **Auth:** none. Read-only, public content only.

## Adding it

- **Claude Code:** `claude mcp add --transport http chrischinchilla https://chrischinchilla.com/mcp`
- **Claude (web and desktop):** add a custom connector in connector settings with the URL above.
- **Other clients:** add a remote HTTP (Streamable HTTP) MCP server with the URL above.

In browsers that support WebMCP, every page on the site also registers the same tools, plus a
`get_page_content` tool for pages such as the CV.

## Tools

| Tool | Use it to | Arguments |
| --- | --- | --- |
| `list_content_types` | See what exists: every content type with counts, and the four categories (tech, writing, music, games). Call it first. | none |
| `list_content` | Browse a listing. Omit `type` for all types. | `type`, `category`, `tag`, `since`, `until` (ISO `YYYY`, `YYYY-MM` or `YYYY-MM-DD`), `sort` (`newest`, `oldest`, `title`, `recently_updated`), `limit` (default 20), `offset` |
| `search_content` | Fuzzy search titles, summaries and tags. | `query` (required), plus `type`, `category`, `tag`, `since`, `until`, `limit` (default 10) |
| `get_content` | Read one entry in full as Markdown, with links and any video data. | `type` and `id` from a listing or search result, or `path` such as `/blog/2026/some-post`; `max_chars` (default 60000) |
| `list_tags` | See which tags exist and how often they're used. | `type`, `limit` (default 50) |

Content type slugs: `blog`, `books`, `stories`, `newsletters`, `music`, `software`, `gear`,
`courses`, `games`, `events`, `clients`, `podcasts`, `videos`.

## Tips

- Search, then `get_content` the best match, rather than listing everything.
- Results carry each entry's canonical `url`. Cite that, following the rules in the
  `chris-chinchilla-content` skill. For example, posts first published elsewhere are cited at the
  original publication.
- Without MCP, the same content is available as Markdown: add `.md` to any page URL.
