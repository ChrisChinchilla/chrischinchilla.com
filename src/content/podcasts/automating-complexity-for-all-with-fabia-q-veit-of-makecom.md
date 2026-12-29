---
player_embed: a8515415-79a6-41dd-acd9-13a24441fe92
categories:
  - tech
title: Automating complexity for all with Fabian Q Veit of make.com
summary: >-
  I speak with Fabian Q Veit, CEO of Make, about its origins as Integromat,
  visual automation for business users, mixing deterministic workflows with AI
  agents, and keeping track of everything you've automated.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - Automation
  - AI
  - Agents
  - Integration
  - API
---

For this episode of the Tech Lounge, I spoke with Fabian Q Veit, CEO of [Make](https://www.make.com), at Web Summit in 2025. Make is a well-established automation platform that, like many others, has moved into AI orchestration. I use it myself to automate tasks for my newsletter, so it was a treat to meet someone behind a product I know. Some of the features we discussed were still in beta at the time. This episode is sponsored by [NoteGPT](https://go.chrischinchilla.com/notegpt), an AI-powered tool for summarising videos, documents and audio into notes and mind maps. This is a condensed Q&A of our conversation.

### From Integromat to Make

#### Make used to be called Integromat. What's the story?

The name came from integration and automation, but that's hard to spot, and hard to scale internationally, so we switched it. The founders were running a coupon business, similar to Groupon, and needed a lot of automation. Instead of taking something off the shelf, they built their own. They have a bit of a gaming background, so they wanted it to be more playful and visual.

I joined after the acquisition by Celonis, where I was running operations and working on strategy projects, including that acquisition. We made a conscious decision to keep the business quite separate and keep investing, because it was an exciting product with lots of love from its users. The two founders are still on board, and I work with them every day.

#### Where does it fit in the automation space?

We take a modern, visual approach to API-based business process automation. You get a canvas where you drag and drop modules, which are API integrations with thousands of applications. If there isn't an integration, you can call an API over HTTP. We don't do traditional robotic process automation, browser automation, or no-code building of front ends and portals. If you think of no-code as front end, back end and middleware, then we're the middleware.

#### How have you competed with the other big platforms?

Mostly on usability. We sit somewhere in the middle, more powerful than some and more approachable than others. We want building to be a joyful and playful experience, without taking away from this being business software, which has to be powerful, secure and scalable. A lot of our users are in operations, marketing, people and finance teams, and are moderately technical.

#### Is something like Apple Shortcuts ever competition?

Not really. We think about business operations. Some individuals use us for personal projects, including people on our own teams, but I see that as a way for them to learn what the platform can do and then bring it into a business context. We do use Shortcuts ourselves, though. We automated the garden gate with it. An actual gate.

### Bringing AI into workflows

#### You were quick to add OpenAI's APIs, at a time when not many people were asking for them. Why?

I have people in my network who are close to the AI space, and in conversations with them I realised that the capabilities could be tremendous, especially once reasoning got better. We integrated as soon as the API became available. The early use cases weren't super exciting, and the quality was only OK, but we saw an immediate uptake from day one. Over the last two years, usage of AI apps in Make has grown by more than 700%. AI needs automation, and automation needs AI.

#### Is MCP a risk to platforms like yours?

Not yet. It opens up new capabilities, so we're doing both sides, as an MCP server and an MCP client. But APIs are proving more reliable at the moment, and there are areas where you want to be absolutely certain what your workflow will do. I see a spectrum of customers. Some need something agentic, some just need AI in a workflow, and some prefer things to run deterministically, especially with compliance rules or financial processes.

#### I've found it hard to get consistent results from AI. How do you add guardrails?

When you build an agent in Make, you pick an LLM to do the reasoning, give it a prompt, and equip it with tools, and those tools can be workflows. So instead of giving an agent full access to your CRM, you can let it look up customers but only modify leads, or only perform certain actions together, as a deterministic sub-process. You combine the reasoning and autonomy of the agent with predefined workflows that limit the actions it can take.

#### Can I describe a workflow and have Make build it?

Yes, that's our agent, [Maia](https://www.make.com/en/maia), which we announced at our customer conference in Munich and is in closed beta at the moment. You prompt it, and it builds a first version of the automation, visually, so you can see what it's building. I think the fastest way for a human to get a point across is speech, but the fastest way to consume information is visual, so you need the combination.

We launched something similar a couple of years ago and switched it off, because it wasn't up to the standard we want. Now and then we still get an angry customer complaining about that. We also want Maia to help when you don't get the output you expected, and that's in active development.

### Integrations and openness

#### You depend on other companies' APIs. How do you keep up when they change?

You need a healthy balance. We maintain the high-focus apps with a lot of usage ourselves. For others, we work with technology partners to keep them up to date. Then there's a long tail where it's case by case, and we have to be more reactive.

Sometimes a company decides overnight that its API is only available on an enterprise plan, and we get the complaints. I find it a strange business practice. As a software vendor, you're the guardian of your customers' data, and if they want access to it through an API, you should allow that.

#### Can the community contribute connectors?

Yes. We supply more than 3,000 integrations, and the long tail matters, because if someone loves one app and you don't have it, you might lose the entire customer. Anyone can build custom apps, keep them private, or ask us to publish them if they meet our quality standards.

Some customers do something interesting with this. Instead of using the standard CRM connector, they create business objects, such as customer, invoice and order, and one team maintains the APIs behind them. Business users never need to think about which system the data sits in.

#### What about services that don't have an API?

There are more and more agentic technologies that work through the user interface and decide where to click. The more sophisticated ones store the path they found, so they don't have to reason it out every time. We partner with these players at the moment, as it's too early to say who will succeed. We even integrate with other automation platforms, because I believe you should use the technology that does the job best for you.

#### n8n, which I do some work for, lets you self-host. Why wouldn't you?

I think we have different target customers. Theirs are more technical and willing to self-host and maintain it. I know a lot of engineers who would never want to. We aim more at the business user, and take care of scalability, security and reliability for you. Not everybody is up for patching things all the time. We've grown sevenfold over the last five years, to 380 people, partly to do that well for larger customers.

### What's next

#### Apart from Maia, what's coming up?

I predict that over the next few years, more companies will get to almost fully automated business operations, with humans in the loop to verify. The question then is how you understand the monster you've built. Some of our customers already have hundreds or thousands of automations and agents running.

So we've invested in a bird's-eye view called [Make Grid](https://www.make.com/en/grid), which shows your entire automation landscape, what it touches, and how everything depends on everything else. It discovers this from what you've already built, so there's nothing to configure. It launched in public beta in the summer, and I think it will be really powerful in the long term.

#### Can people try Make for free?

Yes, there's a free plan, not just a free trial. It's limited in how much you can automate, but some people run their side businesses on it. Our goal is to empower as many people as possible with visual and AI automation, and we hope to win some of them over as customers at some point.
