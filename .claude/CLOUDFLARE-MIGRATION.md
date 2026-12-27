# Netlify → Cloudflare migration (prototype)

Target: one Cloudflare **Worker with Static Assets** (Cloudflare's recommended path over Pages).
Netlify files stay in the repo so both hosts can run side by side until cutover. Reworked on top of
main as of 2026-12-19 (trailing slashes, Markdown negotiation, generated `_redirects`).

| Netlify | Cloudflare |
| --- | --- |
| `netlify/functions/mcp.ts` (`/mcp`) | `worker/index.ts` → shared `src/shared/mcp-handler.ts` (both hosts use it) |
| function `rateLimit` (100/60 s/IP) | `ratelimits` binding `MCP_LIMITER` |
| `netlify/edge-functions/markdown.ts` (`Accept: text/markdown`) | two Cloudflare **Transform Rules** on the zone (see below); no Worker code |
| `scheduled-deploy.js` + `BUILD_HOOK_URL` | **deferred**, not in the prototype (see Future tasks) |
| `netlify.toml` redirects | `src/data/manual-redirects.txt` → generated `dist/_redirects` (works on both hosts) |
| `public/_headers` | same file, same syntax, unchanged |
| Pretty URLs with trailing slash | `html_handling: "force-trailing-slash"` (matches `SITE.trailingSlash`) |
| Git push build | Workers Builds (build `npm run build`, deploy `npx wrangler deploy`) |

## Behaviour differences found by testing (`wrangler dev`)
- **`301!` is ignored by Cloudflare** (the line is dropped, giving a 404). `[redirectsFile].ts` writes `!`
  only when `NETLIFY` is set. Cloudflare redirects always win over assets, so no force flag is needed.
- **Source paths match exactly** (`/x` ≠ `/x/`; Netlify matches both). The generator emits both forms
  for every rule. 279 rules in an offline build; Cloudflare's cap is 2,000 static.
- **Redirects beat real pages on Cloudflare.** The old `/support → /contact/` rule in `netlify.toml`
  never fired on Netlify (unforced, and `/support` is a real page), so it was dropped rather than
  ported. Check any new manual rule against `dist/`.
- **`_redirects` is applied when the Worker calls `env.ASSETS.fetch`**, so redirects still work with the
  Worker in front. They are not applied to responses the Worker builds itself (`/mcp`).
- `/blog` → `/blog/` is a **307** on Cloudflare (Netlify: 301). Internal links all carry the slash,
  so only hand-typed URLs hit it.

## Markdown negotiation: Transform Rules, not the Worker
Decision (2026-12-27): the Worker only runs for `/mcp` (`run_worker_first: ["/mcp", "/mcp/"]`), so page
views are free static-asset requests and never count against the free plan's 100k Worker requests/day.
`Accept: text/markdown` is handled by the zone instead. **These rules are untested** (they need the
site on a Cloudflare zone, which it isn't yet; DNS is still on Netlify), so verify them first.
Free plan allows both (no regex used). Create in the dashboard under Rules, URL Rewrite Rules:

1. *Markdown for page URLs.* When:
   `http.request.method eq "GET" and any(http.request.headers["accept"][*] contains "text/markdown") and ends_with(http.request.uri.path, "/") and http.request.uri.path ne "/"`.
   Rewrite path, dynamic: `concat(substring(http.request.uri.path, 0, -1), ".md")` (`/blog/` → `/blog.md`).
2. *Markdown for the home page.* Same condition but `http.request.uri.path eq "/"`; rewrite path, static: `/index.md`.
3. (Optional) Response Header Transform Rule, *Add* `Vary: Accept` on the same URLs without the
   `Accept` test (`http.request.method eq "GET" and ends_with(http.request.uri.path, "/")`), so
   shared caches don't serve Markdown to browsers.

Differences from the Netlify edge function to check: it parses `Accept` q-values and falls back to
HTML when no `.md` exists, while `contains` matches any mention of `text/markdown` and a missing
`.md` would 404. `_headers` still gives `.md` files `text/markdown` and `noindex`. If the rules
misbehave, drop them: the `.md` URLs and `<link rel="alternate">` still work, only negotiation goes.

## Verified locally (this session, no Cloudflare credentials)
`npm run build` offline (`ALLOW_EMPTY_FEEDS=1`), `node --test scripts/markdown.test.mjs` (13 pass),
`astro check` (0 errors), ESLint, `wrangler deploy --dry-run`, and `wrangler dev` against the real
`dist/`: pages 200, `/blog` 307→`/blog/`, redirects 301 with and without slash, `/support/` 200,
unknown path 404, `.md` and `llms.txt` headers (negotiation was verified with the earlier Worker-based
version; the Transform Rules replacing it are untested), `Link` header on HTML, `/mcp` tool call works and `GET /mcp` is 405.

## Not verified / cutover checklist
1. A real deploy, the rate-limit binding.
2. Create the Worker and connect the repo in Workers Builds (`.nvmrc` pins Node). Set build env vars:
   `GOOGLE_API`, `PUBLIC_R2_URL`, `PUBLIC_R2_IMAGES_PREFIX`, and anything else Netlify holds. The
   build **fails** without feeds unless they're reachable (see `src/utils/feed-failure.ts`), so check
   Workers Builds can reach YouTube/Simplecast. Leave `NETLIFY` unset there (it makes the redirect generator write Netlify's `!` flag).
3. (Scheduled rebuilds are deferred, see Future tasks.)
4. Compare on the `*.workers.dev` URL, then add `routes` (custom domain) in `wrangler.jsonc` and move DNS
   (lower TTL first; keep Netlify live until verified).
5. Afterwards remove `netlify.toml`, `netlify/`, `@netlify/functions`; update `.claude/skills/netlify-*`
   and the Netlify mentions in `CLAUDE.md`, `ai.md`/skills if they name the host.
6. Compare HTML caching headers with Netlify, and `.github` workflows (`video-matches.yml` etc.) for host assumptions.

## Future tasks
- **Scheduled rebuilds (deferred 2026-12-27).** Netlify rebuilds Tue/Thu/Sat 00:00 UTC via
  `netlify/functions/scheduled-deploy.js` so time-sensitive content stays fresh ("current" client
  badges, live podcast/video feeds, the Highlights check). The Cloudflare test has no equivalent, so
  the site only rebuilds on pushes. Plan: add `"triggers": {"crons": ["0 0 * * TUE,THU,SAT"]}` (day names,
  because Cloudflare numbers weekdays differently) and a `scheduled()` handler in `worker/index.ts` that
  POSTs to a Workers Builds **Deploy Hook** (Worker → Settings → Builds → Deploy Hooks), stored with
  `npx wrangler secret put DEPLOY_HOOK_URL`. Needed before cutover.
- Markdown negotiation Transform Rules are untested (see above).
