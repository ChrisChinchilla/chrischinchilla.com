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

0l. **Mark Collier (PyTorch Foundation) Q&A written straight into the stub** (2026-12-29), from a Descript transcript of the episode audio. No YouTube video found.

0m. **Ewelina Kurtys (FinalSpark) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. No YouTube video found. "One million times more energy efficient" is the guest's own claim.

0n. **Simon Ritter (Azul, JDK 26) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. No YouTube video found. The Kafka "up to 53%" figure is the guest's; an Azul blog post from 2023 says 45%. Left out: his dating of JDK 9 to 2018 (it was 2017) and his link between these JEPs and Project Valhalla.

0o. **Victor Varnado (Supreme Robot) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. The recorded intro calls him "Vincent". A YouTube upload exists but is private (`ZJQ_ScQkq2o`): once public, add `youtubeId`, `oldVideoPath` and its ID to `src/data/video-matching-ignore.json`. Check the spelling of "Bright Write".

0p. **Fabian Q Veit (Make) Q&A written straight into the stub** (2026-12-29), from a Descript transcript; stub renamed to `...-of-makecom.md` to match the feed slug. The feed title misspells him "Fabia"; correcting it in Simplecast changes the slug, so rename the stub and add a redirect at the same time. A YouTube upload exists but is private (`BPF_XubGt_U`): once public, add it as in 0o. Left out: his dating of ChatGPT to 2020.

0q. **Avery Pennarun (Tailscale) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. Public YouTube video `XRn2ALp3e3A` added, with its ID in `src/data/video-matching-ignore.json`; no `oldVideoPath`, as it never had a `/videos/` page.

0r. **Dana Lawson (Netlify) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. Public YouTube video `Awq7sjco1vk` added as in 0q. The 50% developers / 50% other survey split is the guest's figure.

0s. **Nancy Wang (1Password) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. She was SVP of engineering when recorded and became CTO in January 2026. A colleague's answers are folded into hers. A YouTube upload exists but is private (`GmszASF2iqs`): once public, add `youtubeId` and its ID to the ignore file. Left out: credential and customer counts, which were quoted from memory.

0t. **Ellen Boehm (Keyfactor) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. A YouTube upload exists but is private (`O-CjF2BG2U0`): once public, add it as in 0s.

0u. **John Buck (Inventing the Future) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. A YouTube upload exists but is private (`aiBu5DYT_AI`): once public, add it as in 0s. The stories are the guest's own retelling. Left out: "Harpo" as the codename of the Macintosh Portable, and names of two engineers the transcript garbled.

0v. **Jonas van den Bogaard (Alliander) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. A YouTube upload exists but is private (`Iea9WmHK6Bk`): once public, add `youtubeId` and its ID to the ignore file. The story about a charging company getting into trouble is the guest's and wasn't verified.

0w. **Lydia Pintscher and Daniel Stenberg (European Open Source Academy) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. Recorded in autumn 2025, before the 2026 awards. A YouTube upload exists but is private (`sy76rcxgEvg`): once public, add it as in 0v.

0x. **Selvaraaju Murugesan Q&A written straight into the stub** (2026-12-29), from a Descript transcript. Recorded in March 2025, so some of the AI tooling has moved on. A YouTube upload exists but is private (`QLRvMKzJRWg`): once public, add it as in 0v.

0y. **Daniel Temkin (Forty-four Esolangs) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. The feed title misspells "Fourty", so the slug keeps it, but the front-matter `title` is corrected. A YouTube upload exists but is private (`d6NFxtTCrV4`): once public, add it as in 0v. Left out: the guest's date for Flow-Matic, which looked wrong.

0z. **Sagar Batchu (Speakeasy) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. Recorded in 2025; the company has since moved its focus towards MCP, which the intro says. A YouTube upload exists but is private (`nJFcAXLfJnA`): once public, add it as in 0v.

0aa. **Romain Bouqueau (Motion Spell, GPAC) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. A YouTube upload exists but is private (`f7qSRZF06CA`): once public, add it as in 0v. The spoken sponsor link `go.chrischinchilla.com/simplescreenshot` is a 404, so this and 0ab use `/simple-screenshot`. Left out: the guest's comment that curl accepts contributions from only three people.

0ab. **Ed Bailey (Cribl) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. Public YouTube video `VqR7USpbsTY` added, with its ID in `src/data/video-matching-ignore.json`. The data growth, volume and onboarding figures are the guest's. Left out: the AppScope section, as Cribl has since deprecated it.

0ac. **Peter Zaitsev (Percona) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. Public YouTube video `3oYQP8_weRE` added as in 0ab. The stub's `player_embed` was missing its first character, so it was corrected to `730b3cc4-be94-421e-80d4-322a8e0cf161`. The intro covers what changed since: OpenEverest, and Oracle moving enterprise features into the community edition.

0ad. **Vadym Grin (Emotional UX) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. No YouTube video found. The book was renamed from Emotional Digital Design; check whether it is out of early access. The transcript garbled the guest's employer, so it isn't named.

0ae. **Madhura Maskasky (Platform9) and John Amaral (Root) Q&A written straight into the stub** (2026-12-29), from a Descript transcript, and the stub renamed to match the feed slug. Public YouTube video `zWpJjieZOMg` added as in 0ab. Aikido bought Root in 2026. The VMware price figures are the guest's. Left out: the figure for vulnerabilities never fixed, and the description of Chainguard's Wolfi as a proprietary Alpine.

0af. **Voices from FOSDEM 2025 Q&A written straight into the stub** (2026-12-29), from a Descript transcript. Public YouTube video `WVNaerFFbfc` added as in 0ab. Guests: Rebecca Rumbul, Gerald Combs, Nigel Douglas, Frank Karlitschek, Andy Piper. The intro also names a Damon at Sysdig, who couldn't be matched to a voice, so isn't credited. Which answers are Nigel's is inferred from the transcript; check against the audio.

0ag. **Don Weatherbee (Regenx) Q&A written straight into the stub** (2026-12-29), from a Descript transcript, and the stub renamed to match the feed slug. No YouTube video found. The market figures are the guest's own. The feed description says "Dom", but it's Don. Regenx reported in May 2026 that a cease trade order affects its shares while an audit is finished; not mentioned in the post.

0ah. **Daniela Miao (Momento) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. Public YouTube video `Kf_YCKPYG4M` added as in 0ab. Prices left out, as they date from 2024.

0ai. **Jessica Baladad (Feel For Your Life) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. Public YouTube video `wjst184pQ_w` added as in 0ab. Her claims about overdiagnosis and about AI reading her cat's scans are left out.

0aj. **Corynne McSherry (EFF) and Nick Durkin (Harness) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. Public YouTube video `mB6bd5RfVJg` added as in 0ab. The Citibank and OpenTofu figures are the guest's own. His Knight Capital numbers didn't match published reports, so they're replaced with a link.

0ak. **Kyle Galbraith (Depot) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. Public YouTube video `tEsDEoOxagY` added as in 0ab. The speed figures and the comparison with Docker Build Cloud are the guest's own. Left out: a line transcribed as "the core offering of Depot is open source", which contradicts the sentence before it and is probably "closed source". Check the audio if you want it in.

0al. **Will Stewart (Northflank) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. The YouTube video `bEMFfrPL1l8` is private, so not added. The market-share, cost, and pricing figures are the guest's own from 2024. The guest's surname isn't said in the episode and comes from Northflank's site. Left out: a promo code from the event flyer.

0am. **Chad Whitacre (Sentry) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. Public YouTube video `r5vzA77h4bw` added as in 0ab. Stub renamed from `...-chad-whiteacre-of-sentry.md` to match the feed. The intro mentions Chad's May 2026 announcement about retiring from tech, from their own post. The account of GitLab prompting the 2019 licence change is the guest's own. The feed intro says the interview was in late summer, but Chad says the pledge (8 October 2024) launched about a month earlier, so the text says autumn.

0an. **Vinoth Chandar (Onehouse) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. Public YouTube video `tcfXZqcdsUE` added as in 0ab. Product details are from summer 2024.

0ao. **Dave Thomas (The Pragmatic Bookshelf) Q&A written straight into the stub** (2026-12-29), from a Descript transcript. The YouTube video `O_AVlJRWxqQ` is private, so not added. EuRuKo 2024 isn't named in the episode. It's inferred from the Ruby conference, the talk topic, and the site's own event entry. Left out: a remark linking backslash maths notation to eqn (that's TeX), and a claim about COBOL usage.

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
  `WWW1.md`, `nikola-pavesic.md` (→ `infobips-global-startup-program-with-nikola-pavesic`). (The Chad
  Whitacre stub was renamed on 2026-12-29.) The build's "Entry podcasts → … was not found" warnings list the episode
  side; `WWW1.md` (id `www1`) needs checking by hand.
