# Markdown versions of pages (plan, started 2026-12-12)

Goal: every page an agent might want has a Markdown twin at a predictable URL, and the server
returns that Markdown when a request sends `Accept: text/markdown`. Status: **implemented
2026-12-13, uncommitted; Edge Function and `_headers` behaviour still to confirm on a Netlify
deploy preview.** The design section below was the proposal; "Decisions" and "Written" are what
shipped where they differ.

## What exists today (starting point)

- **Copy as Markdown** (`src/components/common/AIShare.astro`, only on `MarkdownLayout` pages):
  converts the rendered `.prose` DOM to Markdown in the browser, adds YAML frontmatter from the
  page's frontmatter and a random sponsor line. Nothing is served at a URL.
- **`/llms.txt`, `/llms-full.txt`**: site-wide index and full dump, hand-written per collection.
- **JSON API** (`src/utils/content-api.ts`, `TYPES` registry): one `ContentDetail` per entry with
  the raw Markdown `body`, links, videos, dates and the "externally published = link only" policy
  already applied. Podcasts (live feed + stub Q&A) and YouTube videos are included.
- Hosting is static Astro on Netlify (`output: 'static'`, `trailingSlash: never`). Netlify
  redirect rules cannot match on the `Accept` header, so negotiation needs an Edge Function.
- Content bodies are clean enough to serve as-is: no `.mdx` in any collection, images are almost
  all absolute URLs (1 relative), 1 post with `%% %%` comments, 10 with `<!-- youtube:ID -->`
  embeds, 29 with raw HTML blocks, a few legacy `{% picture %}` tags.

## Proposed design

One rule for agents: **add `.md` to any page URL** (`/` → `/index.md`).

1. **Entry pages** (`/blog/<id>.md`, books, stories, newsletter, music, software, gear, podcast,
   videos): built from the existing `ContentDetail` in `content-api.ts`, so the publication policy,
   podcasts, videos and dates come for free. Output: YAML frontmatter (title, canonical url,
   date, modified/updateNote, summary, tags, categories, links) + `# Title` + body + video
   lines/chapters/transcript + sponsor (posts/stories, as llms-full does). Light body cleanup:
   strip `%% %%`, turn `<!-- youtube:ID -->` into a link, resolve R2/relative image paths.
   Externally published entries: metadata + "Originally published at" link, no body.
2. **Listing pages** (`/blog.md`, `/books.md`, `/podcast.md`, `/videos.md`, `/newsletter.md`, ...,
   category pages `/tech.md`, `/tech/blog.md`): llms.txt-style lists, unpaginated, each line
   linking to the entry's `.md`. List-only types (clients, events, games, courses) inline their
   entries in full, since they have no detail pages.
3. **Static pages** (`/cv.md`, `/contact.md`, `/community.md`, `/ai.md`, `/support.md`,
   `/courses.md`) from their source files (reuse `readStaticPage` from `llms-full.txt.ts`), and
   `/index.md` (home) as the llms.txt index.
4. **One endpoint**: a single catch-all `src/pages/[...mdPath].md.ts` with one registry, plus a
   small renderer module (`src/utils/content-markdown.ts`), rather than an endpoint per section.
5. **Negotiation**: Netlify Edge Function (`netlify/edge-functions/markdown.ts`) on page paths
   (assets, `/api/*`, `/mcp`, feeds excluded). If `Accept` includes `text/markdown`, rewrite to
   `<path>.md`; if that 404s, fall through to the HTML. Adds `Vary: Accept`.
6. **Headers / SEO**: `netlify.toml` `[[headers]]` for `/*.md`: `Content-Type: text/markdown;
   charset=utf-8` and `X-Robots-Tag: noindex` (duplicate content). `.md` stays out of the sitemap.
   Each HTML page gets `<link rel="alternate" type="text/markdown" href="….md">` in `MetaTags`.
7. **Copy button**: fetch the page's `.md` instead of converting the DOM (same text everywhere).
8. **Discovery**: `llms.txt` header line, MCP `INSTRUCTIONS`, `AIShare` "This page as Markdown"
   link, `/ai` page, the AI features blog post (substantive edit: set `modifiedDate` +
   `updateNote`), `.claude/CLAUDE.md`, `.claude/SEO-AEO-AUDIT.md` section 4.

Defaults (not asking unless told otherwise): tag pages and pagination pages (`/blog/2`) get no
`.md` (negotiation falls back to HTML); `llms.txt`/`llms-full.txt` keep their current output and
are not refactored onto the new renderer (possible follow-up to remove duplication).

## Decisions (Chris, 2026-12-12)

- **Listings: both** `/blog.md` and `/blog/llms.txt` (same content).
- **Entry body: rendered HTML → Markdown for now** (`entry.rendered.html` from the content
  layer, converted with `rehype-parse` + `rehype-remark` + `remark-gfm` + `remark-stringify`), so
  the sponsor lands where the page shows it (the `data-sponsor-slot` marker in posts/stories, end
  of page for other `MarkdownLayout` types). **Future improvement:** switch to the authored
  Markdown body (cleaner text, no converter), inserting the sponsor after the 2nd paragraph
  ourselves.
- **Copy button fetches the `.md`**; the in-browser DOM converter is deleted.
- **Edge Function: yes.** Run on page requests to set `Vary: Accept` on both representations.
  Fetch Markdown only when `Accept` contains `text/markdown`.
- Static pages (`cv`, `community`, `ai`, `contact`) use their source file (`readStaticPage`, moved
  out of `llms-full.txt.ts`): `contact.mdx` has no rendered HTML outside a page render.
- `/support` is not a content page and gets no `.md` for now.

## Written (2026-12-12)

- `package.json`: added `rehype-parse`, `rehype-remark`, plus `unified`, `remark-gfm`,
  `remark-stringify` as direct deps (same versions as already installed via Astro).
- `src/utils/html-to-markdown.ts`: HTML → Markdown converter (`htmlToMarkdown`,
  `bodyToMarkdown`). It unwraps heading self-links, makes relative URLs absolute, turns iframes into
  links and local `__ASTRO_IMAGE_` images into "(Image: alt)", and puts the sponsor at the
  `data-sponsor-slot` marker or at the end. Self-check `node src/utils/html-to-markdown.check.ts`
  **passes**.
- `src/utils/content-api.ts`: `ContentApiData.html` (rendered body HTML by `type/id`).
  `content-categories.ts` `getPodcastEpisodeEntries` now also carries the stub's `rendered`.
- `src/utils/markdown-pages.ts`: registry `getMarkdownPages()` (memoised map of site path →
  `{ listing, render }`) covering home (`/` = llms.txt text), entry pages (where `url` is under the
  type's `listUrl`), category landings (10 latest per type + link to the full list), category
  type archives, type listings (list-only types inline full entries), and static pages. Also
  exports `markdownPath()` and `readStaticPage()` (moved here from `llms-full.txt.ts`, which now
  imports it).
- `src/pages/[...mdPath].md.ts` and `src/pages/[...listing]/llms.txt.ts`: endpoints over the
  registry. **Untested:** whether Astro accepts a rest-param directory (`[...listing]/`) and a root
  `[...mdPath].md.ts` alongside the existing routes.

## Also written (2026-12-13)

- `netlify/edge-functions/markdown.ts`: runs only for `Accept` matching `text/markdown`
  (`header` config), excludes `/_astro/*`, `/api/*`, `/mcp` and `/*.*`, fetches `<path>.md`,
  returns it with `Vary: Accept`, otherwise `context.next()`. Logic checked against a mocked
  `fetch`/`context` (scratch script, not committed).
- `public/_headers` (where the site's other header rules live, not `netlify.toml`): `/*.md`
  and `/*/llms.txt` → `text/markdown`, `X-Robots-Tag: noindex`.
- `AIShare.astro`: Copy as Markdown fetches the `.md` (`ClipboardItem` holding a promise, falling
  back to `writeText`); "This page as Markdown" link; `frontmatter` prop, data scripts and DOM
  converter removed (and the prop from `MarkdownLayout`). `MetaTags.astro`: `<link
  rel="alternate" type="text/markdown">` when the path is in the registry.
- Podcast feed links point back at the episode page, so `externalUrl` is dropped when it equals
  the page URL.
- Discovery and docs: `llms.txt` line and `/ai` summary, MCP `INSTRUCTIONS`, `/ai` page section,
  AI features post (new section, `modifiedDate` 2026-12-13), `.claude/CLAUDE.md`,
  `SEO-AEO-AUDIT.md` section 4, `A11Y_AUDIT.md`.

## Verification (2026-12-13)

- Dev server: every listing, category, entry type, static page and `/index.md` returned 200
  `text/markdown`; `/blog/2.md` and `/tech/videos.md` 404 (no such HTML route locally), as
  intended.
- `ALLOW_EMPTY_FEEDS=1 npm run build`: passes, 2,373 pages, 1,501 `.md` files and 30 listing
  `llms.txt` files; none in the sitemap; no leftover sponsor markers or linked headings; every
  blog `.md` has the sponsor line.
- `npm run check` (0 errors, 0 warnings, no hints in changed files), `npm run lint` and
  `npm run lint:eslint` all pass, after TypeScript went back to 6.0.3 (2026-12-13).
- Not tested: the copy button in a real browser, the Edge Function and `_headers` on Netlify
  (check `curl -H "Accept: text/markdown" <preview>/cv` and `curl -I <preview>/blog.md`), and
  `/videos.md` with real data (no `GOOGLE_API` locally).

## Future improvements

- Switch entry bodies from rendered HTML → Markdown to the authored Markdown (cleaner text, no
  converter), inserting the sponsor after the 2nd paragraph like `rehype-sponsor-slot` does.
- Resolve local `__ASTRO_IMAGE_` images (currently "(Image: alt)", 1 post) with `getImage`.
- Honour `Accept` q-values in the Edge Function.
- Move `llms.txt`/`llms-full.txt` onto the same registry/renderer to remove the duplicated
  per-collection formatting.
- `/support` has no `.md` version.

## Checklist

- [x] Answers recorded above, design adjusted; deps installed
- [x] Converter + self-check
- [x] Registry + both endpoints
- [x] Run it: dev server + full build, spot checks, sitemap clean
- [x] Edge Function + `_headers`
- [x] `<link rel="alternate">`, AIShare link, copy button
- [x] llms.txt line, MCP instructions
- [x] Docs: `/ai`, AI blog post, CLAUDE.md, SEO-AEO-AUDIT.md, A11Y_AUDIT.md
- [ ] Deploy preview: Edge Function, `_headers`, copy button in Safari/Firefox/Chrome
