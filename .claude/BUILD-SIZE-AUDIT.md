# Build size audit (2026-12-01)

Measured with `ALLOW_EMPTY_FEEDS=1 npx astro build --outDir <scratch>` (offline: feeds empty, R2
fetches on fallback), so production may be larger. Result: **249 MB**, 2,364 pages in ~18s. A
report of "several GB" for `dist` was not reproduced; it may include `.astro` or
`node_modules/.astro` caches or repeated builds into the same folder. Re-measure with
`du -sh dist/* | sort -rh`.

## Breakdown

| Area | Size | Notes |
|---|---|---|
| HTML | 175 MB | 2,364 pages, ~74 KB average |
| `dist/blog` | 122 MB | 1,672 pages, mostly tag/category/pagination listings (30 cards each, 200-250 KB) |
| `dist/_astro` | 54 MB | images |
| `dist/podcast` | 25 MB | 387 pages |
| `dist/api`, `search.json` | ~10 MB | `api/content/index.json` 1.1 MB, `blog.json` 0.7 MB, `search.json` 0.7 MB |

## Findings

- `R2Image.astro` defaults `format = 'png'`, so optimised local images stay PNG. `tech-lounge.png`
  (21 MB source) is emitted at 21 MB plus a 2 MB PNG variant; `blog-chinchilla` 5 MB and
  `www-thumb.png` 4 MB are unresized.
- A listing page carries ~36 KB of inline SVG icons (181 `<svg>`), mostly header menus.
- Netlify compresses on the wire, so `dist` size mainly affects build/deploy time.

## Candidate fixes (none applied yet)

1. Default `R2Image` format to `webp`/`avif`; shrink or compress the big source PNGs.
2. Lighter tag/category listings: smaller cards, lower `postsPerPage`, or no pages for single-use tags.
3. Replace repeated inline SVG icons with `astro-icon` sprites.
