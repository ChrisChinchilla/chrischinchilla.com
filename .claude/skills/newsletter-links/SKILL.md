---
name: newsletter-links
description: Copy a newsletter issue's Raindrop bookmarks into its Markdown file on chrischinchilla.com. Use when asked to pull, add, sync or freeze newsletter links, when drafting an issue, or before deleting an issue's tagged bookmarks in Raindrop.
---

# Newsletter links

The site shows only what is in `src/content/newsletters/<id>.md`; nothing is fetched from Raindrop
at build time. `<id>` is the file name (e.g. `271126`) and the Raindrop search term.

1. Use the issue the user named, otherwise the one with the latest `date`. Say which.
2. Run `npm run newsletter-links -- <id>` (needs `RAINDROP` in `.env`; never print it).
3. Report the counts. For any "already in the file" on a first run, check the bookmark's URL is not
   just linked in the intro text. If any bookmarks are "newer than the issue date", they were left out: ask
   whether the `date` in frontmatter is right, and run again after changing it.
4. Check `git diff` for the issue file.

Re-running appends only bookmarks whose URL is not already in the file. It does not update edited
notes or titles, and a link removed by hand comes back if it is still bookmarked. Never delete
bookmarks in Raindrop unless the user asks; that is safe only once the issue file is merged to `main`
and deployed.
