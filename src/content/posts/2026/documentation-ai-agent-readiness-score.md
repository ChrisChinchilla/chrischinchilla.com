---
title: How agent-ready is your documentation? Testing Documentation.AI's Agent Readiness Score
publishDate: 2026-12-17T14:00:00.000Z
author: Chris Ward
categories:
  - tech
tags:
  - Documentation
  - Technical Writing
  - AI
  - MCP
  - Documentation.AI
summary: >-
  I ran Documentation.AI's free Agent Readiness Score against the docs for Ollama, React, OpenTofu and OpenTelemetry, and against my own site, to see what makes documentation easier for AI agents to read and where common sites fall short.
youtubeId: IkecZilLLi8
image: /articles/documentation-ai-agent-score-chinchilla.png
---

I've worked in technical documentation for most of my career. Like many people in tech, AI has changed my work a lot, from how I create documentation to who I create it for. I'm mostly fine with that, as it gives me a chance to explore ideas I've been thinking about for a while.

One of those ideas is how to make documentation easier for AI tools and agents to consume. There are now several tools that measure this, but where do you start, and how do you know where your documentation stands? In this post I try [Documentation.AI's Agent Readiness Score](https://documentation.ai/agent-score) against a few open source documentation sites, and look at common pitfalls and fixes.

Documentation.AI sponsored the video this post is based on. %% TODO: confirm how you want the sponsorship disclosure worded %%

## How the score works

The Agent Readiness Score is a free web scan with no sign-up. It's built on the open AFDocs standard (the Agent-Friendly Documentation Spec) and grades sites from A+ (97 to 100) down to F (below 60). The checks cover things like whether a site has an `llms.txt` file, whether pages are available as Markdown, page size, content structure, crawler access, and whether pages say when they last changed. A site with no `llms.txt` can't score above 59, so it always gets an F.

## Ollama: A+

I started with an example that does nearly everything right, the [Ollama documentation](https://docs.ollama.com/). That makes sense for such an AI-focused product. Little of it is obvious on the page. There's a "Copy page" button that gives you Markdown, but you can't tell what else is available.

It scored A+, 99 out of 100. The only issue was that its `llms.txt` contains parseable links but doesn't fully follow the proposed structure, as it has no blockquote summary. I think that's fair, as this space isn't standardised yet. Everything else passed. Ollama has an MCP server, an `llms-full.txt` file and agent skills. That's about as good as it gets.

## React: B

Next I tried [React](https://react.dev/). I picked it because I expected it to be somewhere in the middle. There's a "Copy as Markdown" button, and adding `.md` to a page URL works too. But the pages use a lot of custom components, and you can see them in the Markdown output, so it may not be fully parseable. The pages are also long, and I found no mention of an MCP server.

It scored B, 87 out of 100. The main issues were:

- **Discoverability**: React has an `llms.txt`, but the HTML of many pages doesn't mention it.
- **Markdown availability**: The server returns Markdown when an agent asks for it, but it should offer it by default.
- **Content starts near the top**: On some pages, the main content starts past halfway through the converted output, after other semantic content. I'm not sure how much this matters.
- **Page size**: Some pages are too long, in both the HTML and the Markdown versions.
- **Crawler access**: There's no sitemap. Many people stopped publishing sitemaps because they thought they weren't useful any more. They still are, and the tools to generate them are straightforward.
- **Freshness**: Pages don't say when they last changed.
- **Extras**: No MCP server, no `llms-full.txt` and no skills.

Not terrible, but it could be better.

## OpenTofu: F

Then I tried a documentation site that probably isn't thinking about AI access, and in many cases, why should it? [OpenTofu](https://opentofu.org/docs/) is the open source drop-in replacement for Terraform. There's no "Copy as Markdown" button, adding `.md` to a URL doesn't work, and there's nothing else aimed at AI tools.

It scored F, 59 out of 100, the highest an F can be. The lack of an `llms.txt` file caps the grade, and the scan skips many checks that depend on it. But it passed 11 of 18 checks, so as a general website it's not bad. Page size, content structure and URLs were all good. It missed Markdown pages, "last changed" dates and the optional extras. It's a good site overall, but not a good one for agents.

## OpenTelemetry: A and A+

Next I tried sections of the [OpenTelemetry documentation](https://opentelemetry.io/docs/), and found that results vary depending on the section you scan. The pages have a Markdown version and an "Ask AI" feature from Kapa, and that's about it.

The [Concepts](https://opentelemetry.io/docs/concepts/) section, a listing page, scored A, 94 out of 100. Some of its pages are too long to fit in an agent's context. Some other sections of the documentation were so long that the check itself broke, which suggests they're too long for humans as well as machines. Its `llms.txt` doesn't cover everything, and the Markdown and HTML versions of some pages differ.

There can be reasons for those differences. Many documentation generators use custom syntax, such as code tabs, that has no Markdown equivalent. If you don't provide an alternative, it comes out as junk or goes missing. OpenTelemetry does have an MCP server and an `llms.txt`, but no `llms-full.txt` and no other agent interfaces.

A single, shorter page from another section scored A+, 97 out of 100. The only difference was page size. It doesn't take much to improve your score.

## My own site: C

For fun, I also tried my own site. It's not documentation, but I've [added a lot of features to make it more AI-friendly](/blog/2026/ai-features-on-this-site), including an MCP server. It scored C, which was disappointing, but I learned a lot:

- My `llms.txt` is too big to fit in an agent's context.
- The scanner couldn't fetch Markdown for any of the 15 pages it sampled. I think this is because I had Markdown versions of individual pages, but not of the listing pages.
- No sampled pages supported `.md` URLs, which surprised me.
- Some pages are large.

The report gives you prompts to help fix each issue, and I've used them to make changes since I recorded the video. Listing pages now have Markdown versions at their URL plus `.md`, such as [`/blog.md`](/blog.md), and each section has its own smaller `llms.txt`, such as [`/blog/llms.txt`](/blog/llms.txt). %% TODO: re-run the scan and add the new score, plus any other fixes you made %%

## What I'm taking away from this

A few patterns came up across all the sites:

- Add an `llms.txt` file, keep it small enough for an agent's context, and link to it from your pages.
- Serve Markdown versions of every page, including listing pages, and make sure custom components and syntax have a Markdown equivalent.
- Keep pages short. Breaking up long pages helps humans as well as agents.
- Publish a sitemap and add "last changed" dates to pages.
- Consider extras like an MCP server, `llms-full.txt` and agent skills.

I'm working on a new website that collects the practices I've picked up working on large documentation projects over the past few months. I wrote a few posts years ago about making content more palatable to AI tools, but a lot has changed since then. %% TODO: add a link to the new website when it launches %%

If you want to check your own documentation, the [Agent Readiness Score](https://documentation.ai/agent-score) is free to run.
