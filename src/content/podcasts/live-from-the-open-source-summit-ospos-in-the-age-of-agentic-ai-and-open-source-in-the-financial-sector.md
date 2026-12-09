---
categories:
  - tech
title: OSPOs, agentic AI and open source in finance from OSS Summit Europe
summary: >-
  Two interviews from Open Source Summit Europe in Prague. Ana Jiménez
  Santamaría on OSPOs, MCP and AI protocols, and Gabriele Columbro of FINOS on
  shared patching, AI governance and regulation as code in finance.
publishDate: '2026-12-03T00:00:00.000Z'
tags:
  - Open Source
  - OSPO
  - AI
  - MCP
  - FinTech
  - Security
player_embed: 48b6c3d8-655f-4beb-b5dc-7b0a6e96d535
heroimage: /src/assets/images/tech-lounge.png
herotext: >-
  Live from Open Source Summit Europe in Prague: OSPOs, MCP and AI protocols with the Linux Foundation, and AI governance in finance with FINOS.
---

For this episode of the Tech Lounge, I spoke with two people at Open Source Summit Europe in Prague. Ana Jiménez Santamaría works at the Linux Foundation, where she is involved with the [TODO Group](https://todogroup.org) and the PyTorch Foundation, and is an ambassador for the Agentic AI Foundation. Gabriele "Gab" Columbro, a returning guest, is executive director of [FINOS](https://www.finos.org), the Fintech Open Source Foundation. This episode is sponsored by [Ulysses](https://go.chrischinchilla.com/ulysses), the Markdown editor for Mac and iOS. This is a condensed Q&A of our conversations.

### Ana: open source program offices

#### What is an OSPO?
In large organisations it's usually a department or unit that manages open source operations. In smaller ones it doesn't need to be a department; it can be one person or a group spread across teams. They work with platform, engineering and security teams, on anything that touches the open source components and dependencies the organisation relies on.

#### Is it the same as inner source?
It depends on the organisation. Some OSPOs run inner source practices, and there are also inner source program offices, or ISPOs. Some combine the two, and some start as an ISPO and later become an OSPO.

#### Are OSPOs only for large companies?
The term has been around for about 20 years and has evolved a lot along the way. It used to be mainly large organisations, where a team that can work across silos makes the most sense. Now open source is everywhere and governments are regulating it, so more small and medium companies are doing OSPO-like work, even if they don't call it that.

#### What is the TODO Group?
It's a network of OSPOs within the Linux Foundation. Organisations wanted to share best practices and build tools together rather than keep them to themselves. A lot of the current conversation is about the role of OSPOs in AI and AI governance.

#### Have layoffs hit OSPOs?
Yes. About two years ago some well-known OSPOs that had operated for decades were downsized, moved or shut down, along with many other departments. This year we're seeing less of that and more OSPOs taking on specific tasks around AI governance. AI is built on open source, from PyTorch to MCP, and organisations are starting to notice.

### Ana: MCP and AI protocols

#### What does MCP offer that an API doesn't?
If you don't want an agent to use your existing architecture, use the API. That's fine. MCP gets interesting when you want to connect a model to your systems but put guardrails around it, pointing it at specific data sources and tools. It helps to separate the protocol from its implementations, the servers and clients. MCP servers offer tools, prompts and resources, so you can run custom code, give instructions such as "act as a security analyst", and restrict the model to sources you trust.

#### Some people keep saying MCP is dead. How does anyone keep up?
No one can. I gave an MCP demo at the event and had to redo it because of changes made within a week. MCP covers specific use cases. If you're only gathering data internally, a `SKILL.md` file in a repository might work better, without the over-engineering. Where MCP servers have been successful is as a public-facing product, letting customers use agents with your service. What matters to OSPOs is the need for an interoperability layer, whichever protocol provides it. Open communities help us work it out together.

#### What risks do MCP servers bring, and how do you audit them?
If a server is a black box, you don't know what it calls. But it's not so different from traditional software. MCP servers and SDKs have dependencies, so OSPOs can apply the supply chain skills they already have, and contribute upstream to the projects that matter to them. In the Agentic AI Foundation, companies such as Hitachi and Bloomberg are active on things like authentication for MCP. Auditing is still an open discussion. There is a conformance repository for MCP, and more organisations are helping to build it.

#### Can open source governance keep pace with AI tools?
That's still an open question. Some projects are writing policies on AI contributions. My personal opinion is that we should never have a process without a human in the loop. Open source exists for the community, and it should run on community consensus.

#### Which other protocols and standards are you watching?
I know MCP and A2A best, and I'm interested in agentgateway for authentication and controls. Parts of the agentic stack won't need standards, but some industries might need specifications. The OpenChain project has done a great job for the software supply chain, and I've been wondering why there isn't an equivalent for AI agents.

#### Anything you'd like people to look at?
LF Research has published a study on the state of OSPOs in 2026, including how they're engaging with AI governance and the agentic stack. I also help the PyTorch Foundation with an initiative for academic OSPOs, including a workshop to help students and professors bring their PyTorch projects to the community, connect with mentors and perhaps eventually donate them to a neutral foundation.

### Gab: open source in financial services

#### What is FINOS, and who is involved?
FINOS is the Fintech Open Source Foundation, part of the Linux Foundation since 2020. We have over 100 members from across financial services: global banks, asset managers, specialist vendors such as LSEG and Bloomberg, and the big tech and AI companies that sell into the industry. We use open source, open standards and open collaboration to help the industry innovate faster and interoperate better.

#### Does regulation make collaboration easier?
In principle, yes. Open source works well where requirements are common, costs can be shared and there's no competitive advantage at stake, and regulatory compliance ticks all three boxes. The complex part is that these are still banks, which historically weren't the most collaborative bunch, but we've made a lot of inroads over the last ten years.

#### Where in the stack do you work?
We began with investment banking and capital markets, and we're now seeing traction in payments. Projects range from trader desktops and data standards for reporting to regulators, through application frameworks such as [Fluxnova](https://fluxnova.finos.org), down to cloud and AI standards and a new high performance computing initiative. Fluxnova was a milestone: five banks openly governing a fork of a major framework. It showed executives that the choice is no longer only build or buy. You can also co-develop.

### Gab: OSERA and long-term support

#### What is OSERA?
The [Open Source Enterprise Resiliency Alliance](https://osera.finos.org). Banks run very similar stacks, often not on the latest versions, and many maintain internal forks or separately pay vendors for long-term support. So we pool the effort: members share which dependencies they need hardened, and we bring patches to the versions already in production. We started a pilot in January, announced OSERA in June, and this week announced the first wave of more than 50 patched projects in the Spring ecosystem, along with agreed standards for how patches are produced and attested.

AI makes this urgent. Coming after the announcement of Project Glasswing, it was clear that if many more vulnerabilities are going to be found in open source, banks need to be able to patch at scale.

#### Doesn't this encourage people to stay on old versions?
We don't want to create that anti-pattern. It's an off-ramp that buys 12 to 18 months while organisations move to newer versions. We're starting with Java, and gathering needs for JavaScript and Python.

### Gab: AI and regulation

#### How is financial services using AI?
It started with chatbots, moved to software engineering, and is now being tried in internal functions such as operations, HR, finance and reconciliation. Many of those are regulated, so you need a record of what agents decided. We've had an AI governance framework in development for about three years, with a catalogue of threats and mitigations that members also use to assess AI vendors, and we now have a dedicated AI Fund. [konspekt](https://www.finos.org/blog/portable-ai-decision-records-konspekt-contributed-to-finos-labs), a recent contribution, records decisions, open questions and where they came from as work moves across AI tools.

Core protocols such as MCP, A2A and x402 are starting to consolidate, much as the cloud native layer did around Kubernetes. Our job is to work out what financial services needs on top, such as shared data formats and evidence that regulators can check. Agents might invent their own language, but we can't allow that.

#### Can regulators keep up?
There's a disconnect that was there before AI, and AI is accelerating it. Banks move faster than regulators and can pay more, and regulation is fragmented across jurisdictions. Our answer is to share the work of implementing current rules, through Open RegTech, Common Cloud Controls, the AI governance framework and software development lifecycle controls.

#### What comes next?
Regulation as code. Michael Hsu, former acting US Comptroller of the Currency, joined us this year as an executive regulatory advisor. AI is an enabler, because it can get you 80% of the way through huge volumes of text before lawyers review it. It's also a forcing function: with agents carrying out transactions, the only way to manage that without slowing innovation is regulation they can interpret.

Major jurisdictions are also looking to harmonise or streamline their rules, and we've responded to consultations from the UK's PRA and FCA. We have building blocks such as the Common Domain Model, and banks ready to take part. If regulators are willing, this isn't a theoretical exercise.
