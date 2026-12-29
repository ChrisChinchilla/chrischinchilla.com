---
player_embed: 19b1a325-7acd-438d-80cb-3faef6ef3d97
categories:
  - tech
title: Craft exceptional API experiences with Speakeasy
summary: >-
  I speak with Sagar Batchu, co-founder and CEO of Speakeasy, about generating
  SDKs, docs, and Terraform providers from an API spec, and what changes when
  AI agents become your API's users.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - API
  - Developer Experience
  - AI
  - MCP
---

For this episode of the Tech Lounge, I spoke with Sagar Batchu, co-founder and CEO of [Speakeasy](https://www.speakeasy.com). I've rarely had a guest with a more appropriate company name. We talked about how the old and new worlds of making applications work together are meeting, as APIs get used by AI agents as well as people. We recorded this in 2025, and it's a fast-moving space. Speakeasy has since put much more of its focus on [managing how agents and MCP servers connect](https://www.speakeasy.com/blog/release-speakeasy-mcp-platform). This episode is sponsored by [Sudowrite](https://go.chrischinchilla.com/sudowrite), an AI writing tool for fiction. This is a condensed Q&A of our conversation.

### A tool chain for APIs

#### Where does the name come from?

When we started, it was COVID, and I was living across from a speakeasy in London. I formed a COVID bubble with the owner, who lived above it, and that's where I got the idea. Too many tech companies have really serious-sounding names, and I wanted something more light-hearted.

#### What does Speakeasy do?

You can think of us as a modern tool chain for API development. We're the connective tissue between your API back end and everything your users need to interact with it, such as the docs and SDKs. Your customers are now both humans and AI, so we also give you the tools that AI needs, such as MCP servers.

Agents are pretty bad at accessing APIs directly. We provide tools that wrap around the API and help the LLM understand the context, such as what the API is for and what it can do with it.

#### When I think of API platforms, I think of companies such as Kong, but they're one of your customers. How does that work?

Kong uses us to provide its users with the tools to interact with its own API, such as a Terraform provider, SDKs, and docs, just as any API provider would. Kong is a runtime product that focuses on the networking layer and how an API is deployed and run. We're more of a developer experience layer, focused on usability and craft. They're a very good partner for us.

#### Why did you start the company?

I'd worked on developer experience in my past few jobs. The most recent was at LiveRamp, an ad tech company with hundreds of engineers. API development was core to our success, but we had very little guidance or tooling to help developers do it in a standard way. I worked with a team that built all of that, including ways to design APIs and generate boilerplate code, SDKs, and docs.

Then I looked around and realised that companies everywhere were investing in similar tooling. No one really wants to do this in-house, because it's not their core competency. And because APIs have specifications, it should be possible to do it in a more generic way.

### Getting started

#### What's the process when I begin?

It all starts with our CLI. You give it an API specification, or if you don't have one, we can work from your code base. The API goes into our registry, which gives you versioning. From there, you can create what you need, including docs, SDKs, infrastructure tooling, and tests. You can also extend that to MCP servers for agents. We become the central source of truth for your API.

#### Where does Terraform fit in? I think of it as a tool for creating infrastructure.

It is, but at the end of the day, a Terraform provider wraps an API. If you use the Google Cloud or AWS providers, you could do the same things directly with their APIs. What Terraform adds is state. With infrastructure, any change you make affects how your product is running, so you don't want to make one without a way to track it and roll it back. A lot of infrastructure companies need to offer a Terraform provider to their users, and we generate it for them.

#### Which specifications do you support?

OpenAPI, but also others, such as Arazzo, which describes workflows. Everything in that family is an extension of JSON Schema. GraphQL is an ecosystem of its own, with quite a different schema, and so is Protobuf for gRPC.

With our SDKs, we start by generating the more traditional kind, where you create, read, update, and delete. Thanks to specifications such as Arazzo, customers can also write a workflow and have it built into the SDK.

### Talking to your APIs

#### What will change in how people use APIs?

Agentic tools are a first step, but they put a lot of the burden on the person using them to do the setup. I think people want something more integrated. Imagine logging in to a chat for your company, where you can ask which APIs you have, start interacting with them, and build workflows, all without getting a key, getting an SDK, building an app, and deploying it.

You may still do the classic integration in production, but you should be able to preview it with a prompt. Those APIs could be your own, or they could be from Salesforce or Slack.

#### Is that vibe coding?

Vibe coding is more of a fun term for when semi-technical or non-technical people write a prompt, and boom, they get an app. I think this is more deterministic, because most of the time a tool maps one-to-one to an API endpoint.

Someone on our customer success team built a workflow that finds users who've used the product in the last week and emails them to say that they have a week left of their free trial. That uses three sources, which are our own database, the CRM, and an email service. They did it with a bunch of scripts and cron jobs. That could be just an agentic flow. We have early versions of this, and we're experimenting with some existing customers.

### Keeping APIs in shape

#### I've struggled to get AI tools to follow linting rules. How do you approach that?

Under the hood, it's still traditional, rule-based linting, but we've put an interface on top that's enabled by an LLM. You can ask it to add examples to your spec, for instance, and then accept or reject what it suggests.

We've found that LLMs work best when the foundation is a structured schema. The agent makes a change to the spec, then runs the linter to see whether it worked. So the LLM can verify itself, but we don't have it do the linting. You're right that it's not very good at that. It hallucinates a lot of random things.

#### How do you detect breaking changes?

That's primarily at the specification level, which is what most teams are comfortable with. We do some at the code level, but that's very specific to the implementation. Most of the time, if something breaks an SDK, you can already see it in the spec. In a few cases, a language has particular constraints, so a change that breaks one language doesn't break another.

### What's next

#### What's on the roadmap for the next six to 12 months?

There are two parts. We've been focused on the end of the process, which is what you produce for a user. Now we're going further upstream. If you have 100 developers all touching the same API, you want a modern, collaborative editing process backed by version control, so we're working on a truly modern OpenAPI editor.

The other part is going deep on agentic tooling. The ecosystem is so new that our main goal is to have an early version, be in the conversation, and see where it goes.

#### There's a lot of competition. How do you stay ahead?

I believe the biggest advantage startups have is velocity. The other thing is that we're trying to serve both sides, the people who produce APIs and the people who consume them. With enough customers on both sides, you can create a flywheel. That's the vision for Speakeasy.

#### Which APIs do you think are the best designed?

Everyone knows Stripe. I also really like [Polar](https://polar.sh), a newer payment platform for creators and small businesses. I'm biased, because we help to manage their SDKs, but it's a fantastic experience. At the other end, Workday's APIs are very challenging, and that's a critical integration for a lot of platforms.

Having an OpenAPI specification doesn't mean we'll all have good APIs. It means that we know how to document them, not that we design them correctly.
