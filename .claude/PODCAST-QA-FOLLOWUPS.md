# Podcast Q&A merge: open items

Design and file map: see "Done: podcast Q&A merged into episode pages" in `.claude/CLAUDE.md`.

## To do

0. **Luca Belli (Hidden Influences) Q&A written straight into the stub** (2026-11-14), no source post. Needs the specific Manning book URL (the body links manning.com generically) and, if a YouTube video exists, its ID in `src/data/video-matching-ignore.json`.

0b. **Enclave Q&A written straight into the stub** (2026-11-14), no source post. Only Tal appears (Yanir's recording was lost). If a YouTube video exists, add its ID to `src/data/video-matching-ignore.json`.

0c. **Daniel Gräfe (Timing/CoTypist) Q&A written straight into the stub** (2026-11-14), from a MacWhisper transcript with many ASR errors (checked names/terms by hand). Video `4J1HKrfnt1A` is already in the ignore list. Check the in-body link to the CoTypist review post resolves.

0d. **Ricardo Noriega / Doug Smith (video generation, vLLM Omni) Q&A written straight into the stub** (2026-11-14), from a MacWhisper transcript; speakers attributed by topic (Doug = vLLM CI/LTX-2 experiments, Ricardo = Kubernetes/OpenShift). The GitHub Gist from their talk is not linked yet. Video `7KwTYjCBvxs` added to the ignore list.

0e. **Peter Staar (Docling) Q&A written straight into the stub** (2026-11-14), from a MacWhisper transcript. Check the Docling GitHub link and the "ISO-style standard" wording against the standard's release. Video `vRg6StHiMdI` added to the ignore list.

0f. **Den Odell (Fast by Default) Q&A written straight into `den-odell.md`** (2026-11-14), from a transcript attached by Chris (no Descript project found). Needs the specific Manning book URL (only the go link is used) and, if a YouTube video exists, its ID in `src/data/video-matching-ignore.json`.

0g. **Rita Barbosa (Guardian Labs) Q&A written straight into `ai-powered-protection-from-digital-fraud-with-guardian.md` (renamed from `guardian-proactive-...` to match the feed title)** (2026-11-15), from Descript project "Chris and Rita". The stub filename (`guardian-proactive-...`) differs from the feed title ("AI powered protection from digital fraud with Guardian"), so check the page resolves. No YouTube video found; if one exists add its ID to `src/data/video-matching-ignore.json`. Confirm guardianlabs.eu.

0h. **OSS Summit Europe Q&A (Ana Jiménez Santamaría, Gabriele Columbro) written straight into `live-from-the-open-source-summit-ospos-in-the-age-of-agentic-ai-and-open-source-in-the-financial-sector.md`** (2026-12-03), from Descript project "1080p 23.98". Published; file renamed to the slugified feed title (until then the Q&A did not show). Audio only, so no video ID. Check: MCP primitives wording (transcript garbled), "agentgateway" (transcript "AM Gateway"), Gab's title (executive director per LF press release, "general manager" in the recording).

0i. **Mike McQuaid (OSS Resistance) Q&A written straight into the stub** (2026-12-11), from an attached transcript. Video `KcZ91eVmPxQ` added to the ignore list, with `oldVideoPath`. Check the ossresistance.com link.

0j. **Sharath Narayana (Sanas) Q&A written straight into the stub** (2026-12-23), from an attached transcript with many ASR errors (Sanas, Observe.AI, co-founder names and Wyndham checked online). No YouTube video found; if one exists add its ID to `src/data/video-matching-ignore.json`. Left out: the first investor and their fund (names garbled in the transcript).

0k. **Thede Loder (Rewarded Interest) Q&A written straight into the stub** (2026-12-23), from an attached transcript with ASR errors (guest's name, Boxbe, CMAID and Consent-O-Matic checked online). The Simplecast episode description spells the guest "Thede Loader"; it should be "Loder". No YouTube video found; if one exists add its ID to `src/data/video-matching-ignore.json`.

1. **Migrate the remaining Q&A posts by hand.** Per post: `npm run merge-qa -- <post-file> <podcast-slug>`
   (dry run), then `npm run merge-qa:apply -- ...`. If the episode has a YouTube video, add its ID to
   `src/data/video-matching-ignore.json`. The stub filename must equal the slugified feed title.
2. **Check the 301s on a Netlify deploy preview.** Old `/blog/2026/cybersecurity-dark-wolf` and
   `/blog/2026/next-app-devcon` should redirect to their `/podcast/<slug>` pages.
3. **A11y follow-up.** Measure contrast of the Q&A table-of-contents box and do a keyboard and
   screen-reader pass (see `.claude/A11Y_AUDIT.md`).
4. **Rich results.** Run an episode page through Google's Rich Results Test once deployed.

## Considered, not done

- **Podcasts / Q&A in `rss.xml`.** The show has its own Simplecast feed and how it relates to the
  site feed is muddled, so decide that first. Until then migrated Q&As drop out of the site RSS.
- **Sitemap `lastmod` from the Q&A date** for `/podcast/*` (add it to `DATED_SECTIONS` in
  `src/utils/sitemap.ts`). JSON-LD `datePublished` is currently the RSS `pubDate`; the Q&A date is
  the stub's `publishDate`.
- **`FAQPage` markup.** Skipped on purpose: Google restricts FAQ rich results, and headings plus
  `text` in the JSON-LD cover answer engines.
- **Stubs whose slug matches no feed episode (found 2026-12-13).** Their tags/transcript overlay
  never reaches an episode page, and `llms.txt` used to link them as dead `/podcast/<slug>` URLs
  (it now lists episodes from the feed instead). Rename each stub to its episode's slug:
  `WWW1.md`, `nikola-pavesic.md` (→ `infobips-global-startup-program-with-nikola-pavesic`),
  `precious-metal-recovery-regenx.md` (→ `precious-metal-recovery-with-regenx`),
  `containers-with-platform9-and-root.md` (→
  `container-management-and-security-with-platform9-and-root`),
  `functional-licenses-and-the-open-source-pledge-with-chad-whiteacre-of-sentry.md` (→
  `...-chad-whitacre-of-sentry`), `automating-complexity-for-all-with-fabia-q-veit-of-make-com.md`
  (→ `...-of-makecom`). The build's "Entry podcasts → … was not found" warnings list the episode
  side; `WWW1.md` (id `www1`) needs checking by hand.
