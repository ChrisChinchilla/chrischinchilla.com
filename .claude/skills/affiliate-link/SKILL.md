---
name: affiliate-link
description: Add an affiliate product to chrischinchilla.com end to end - Short.io go-link, logo in the R2 bucket, and src/data/support.json entry. Use when asked to add, create or set up an affiliate or support link.
---

# Affiliate link

`scripts/affiliate-link.mjs` does all three steps. Your job is the wording and the logo.

1. **Check for duplicates:** look for the product in `src/data/support.json`.
2. **Read the product page** and write the values. Only state what the page says.
   - `slug`: lowercase kebab-case product name. It is also the go-link path and image name.
   - `title`: the benefit as a short headline, not the product name.
   - `cta`: "Try X", "Get X" or "Sign up for X".
   - `description`: one or two sentences, product name first, no prices (they go stale).
   - `url`: the affiliate URL exactly as given. Don't move its tracking parameter to another page
     of the site unless the user says that is allowed.
3. **Choose a logo:** the app icon or logo from the vendor's own site or press kit, square if
   possible, SVG or a transparent PNG. It shows small on light and dark cards. Look at it first.
   Not a screenshot or social banner.
4. **Dry run, then run:**

   ```sh
   npm run affiliate-link -- --slug tower --url 'https://example.com/?ref=abc' \
     --title '...' --cta 'Try Tower' --description '...' --image ./logo.png --dry-run
   ```

   `--image` takes a file or URL. PNGs are scaled down to 512px. `--only link,image,entry` runs some
   of the steps. Re-running skips what is done. It stops if the go-link points somewhere else and
   never replaces an existing logo.
5. **Set `modifiedTime`** in `src/pages/support.astro` to today.
6. **Check:** the go-link redirects to the affiliate URL, the logo loads, and `git diff` shows only
   the new entry and date. Don't commit or push.

## Credentials

Never print these or ask for them in chat. Locally they go in `.env`.

| Variable | What |
| --- | --- |
| `SHORTIO_API_KEY` | Short.io secret API key (Integrations & API) |
| `CLOUDFLARE_API_TOKEN` | R2 token with **Admin Read & Write**. "Object Read & Write" tokens only work with the S3 API |
| `CLOUDFLARE_ACCOUNT_ID` | Account ID, on the R2 overview page (not secret) |

In a Claude cloud session, save the two keys as network secrets on the environment, for
`api.short.io` (header `Authorization`, the key with no prefix) and `api.cloudflare.com` (header
`Authorization`, `Bearer <token>`). The proxy adds them to requests, so set both variables to any
dummy value, and set `NODE_USE_ENV_PROXY=1`. The environment must also allow those hosts, the
vendor's site and `go.chrischinchilla.com`.

If a key is missing, use `--only` for the steps that work and say which are left.
