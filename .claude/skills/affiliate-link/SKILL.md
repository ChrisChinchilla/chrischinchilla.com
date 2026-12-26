---
name: affiliate-link
description: Add an affiliate product to chrischinchilla.com end to end - Short.io go-link, logo in the R2 bucket, and src/data/support.json entry. Use when asked to add, create or set up an affiliate or support link.
---

# Affiliate link

Uses the tools already signed in on Chris's Mac. No API keys needed.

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
4. **Create the go-link** with the `shortio` MCP server (domain `go.chrischinchilla.com`, ID
   `1290142`). Search for the slug and the vendor first. If the path exists with another
   destination, stop and ask. Otherwise `create-short-link` with `domain`, `path` (the slug),
   `originalURL` and `title`.
   - It is a local server in the Claude desktop app, so a cloud session needs the Mac connected. Its
     tools are then `mcp__remote-devices__shortio__*`.
   - If its tools are missing or answer "unavailable" or "No valid session ID", retry, then ask Chris
     to restart the desktop app.
   - A new link can return 404 for up to a minute before it redirects.
5. **Upload the logo** to the R2 bucket `ccs-images` as `affiliate/<slug>.png` (or `.svg`). The
   Cloudflare Developer Platform connector can't upload files, so use `wrangler` on the Mac (from
   the cloud, through a Remote Control session). First check
   `https://pub-64929e18c23f44348607366a98f796bc.r2.dev/affiliate/<slug>.png` is a 404, so nothing is
   overwritten.

   ```sh
   npx wrangler whoami   # if signed out, ask Chris to run once: npx wrangler login
   npx wrangler r2 object put ccs-images/affiliate/tower.png --file logo.png \
     --content-type image/png --remote
   ```

6. **Add the entry** (`--dry-run` prints it without writing):

   ```sh
   npm run affiliate-link -- --slug tower --title '...' --cta 'Try Tower' \
     --description '...' --image logo.png
   ```

7. **Set `modifiedTime`** in `src/pages/support.astro` to today.
8. **Check:** the go-link redirects to the affiliate URL, the logo URL loads, and `git diff` shows
   only the new entry and date.
9. **Ask before committing or pushing**, unless Chris already said to. Then commit only the files this
   skill changed to a new branch, as Chris Chinchilla (author and committer, no Claude co-author or
   session lines), and open a draft pull request. Leave the merge to Chris: merging to `main` deploys
   the site, so the go-link and logo must be live first.
