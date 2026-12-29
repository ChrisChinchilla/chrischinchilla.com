---
player_embed: 101d87b3-d273-4782-a58f-6a38f9aa4289
categories:
  - tech
title: The evolution of the web with Dana Lawson of Netlify
summary: >-
  I speak with Dana Lawson, CTO of Netlify, about 10 years of the company, why
  static hosting isn't dead, handling traffic from AI agents, and the new
  developers arriving through vibe coding.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - Netlify
  - Web Development
  - AI
  - Developer Experience
youtubeId: Awq7sjco1vk
---

For this episode of the Tech Lounge, I spoke with Dana Lawson, CTO of [Netlify](https://www.netlify.com), at Web Summit in Lisbon. Netlify has been on the show several times over the years, usually with one of its founders, and a lot has changed since then. I wanted to know what survived from the Jamstack days and what AI agents mean for a company that hosts websites. This episode is also available as [video](https://www.youtube.com/watch?v=Awq7sjco1vk). It's sponsored by [Descript](https://go.chrischinchilla.com/descript), which lets you edit audio and video like text. This is a condensed Q&A of our conversation.

### From idea to the internet

#### For someone who's never heard of it, what is Netlify?

We're a web development platform that also does edge computing and hosting. We make it easy to go from idea to the internet and remove chores along the way. When Heroku came out, it was about building your infrastructure on top of the abstractions of the hyperscalers. But if the internet is a bunch of websites and applications, why make people spend their cognitive load on that? You hook up a repo or drop in a file, and we do the heavy lifting, from DNS and server provisioning to running the workloads.

#### Much bigger companies offer many of the same services. How have you stayed competitive?

It comes down to the experience. We try to simplify and unify things, but also let developers and creators have choice, so we're not overly prescriptive about which frameworks you use. Developers vote with their feet, and there's a hype cycle, so we try to be reactive to that.

Freedom of choice is incredibly important, as is keeping the premise of an open web. We don't want anybody to feel locked in. If you commit to one hyperscaler, you'll be paying them a lot of money for a long time. We've always said we want to be the glue of the ecosystem.

The original premise was to empower front-end developers to make a change without going through DevOps hell. That's where Jamstack came from. Now citizen developers are rising up too, and the question is how you give them a good experience and also educate them. They want to be in a chat box, but they also want flexibility and boundaries.

### What lasted and what didn't

#### Is Jamstack still a thing?

I would say no, but yes. All architectures are becoming "whatever". With the rise of agents, you have to ask whether an agent can talk to it, and whether that matters. But you have to be a sceptic. We're engineers. We're paid to be.

#### Which trends surprised you by sticking around, or not?

People said static hosting would be dead, and it's not. It still serves a purpose. I tell people they don't need something crazy and dynamic for a simple site. Don't chase all the bells and whistles just because modern frameworks offer them.

What's more interesting is whether frameworks matter as much to the common developer any more, especially when they all do the job. I think there's still a lot of innovation to come, and I think local-first, where the logic runs in the browser instead of going back to the server, is something people will demand, because the experience is so fast.

Content management systems are interesting too. I don't know anybody who likes going into a CMS interface to add things, unless they've been doing it forever. More and more, I see applications using traditional databases, even within a composable architecture, because databases are getting simpler.

### Agents as visitors

#### What's it like adapting to traffic from AI agents?

Bots have been around forever, but they have patterns you can match, because they do things very stupidly. An agentic user is still just a bot, but it has a little bit of free will and mimics what a human would do. The difficulty is distinguishing good, healthy agentic traffic from human traffic, and then I'd ask whether it matters, as long as it's healthy.

As a host, we look at things like signatures, hashes, and firewall rules. We can protect you from bad things, but you have to define what the good things are. Agents mining your site may be good or bad, and that's for you to decide. So we give customers the power to define those rules at the network level.

#### Will you host agents too?

We're looking at all the ways people now create websites, and if agents are going to be at the forefront of that, then we need to make a place where you can host them. We already have a path for MCP servers, so agent hosting is the next step. We've been around for 10 years, and we're part of the whole CI/CD system, from repo to the internet, so we can connect those data points safely.

#### When someone asks a vibe coding platform to host their project, how do you make sure it picks Netlify?

There's a little bit of hope and dreams. We've had 10 years on the internet, and there aren't many providers that do what we do. We have partnerships too. When you deploy from Bolt, for example, you're deploying through Netlify. But the models will choose what they want, and if people choose you because you're doing the right thing, that influences the models. We find that ChatGPT recommends Netlify over and over again. I think larger companies will try to game it as we understand more about how these things are influenced, but you can't control what you can't control.

### Open source without lock-in

#### You used to run projects such as Netlify CMS. Is open source still a priority?

We still offer plans for open source projects, and we'll keep open sourcing the right bits that we think are interesting. But we're not trying to build one system to rule them all. People are choosing TanStack, Vite, Astro, Remix, and Next, so let developers choose the right tool for the job.

I don't want to be in the business where a hosting platform only works well with the one project it maintains and governs. Technology is moving too fast. I came from GitHub, and I believe that every day there are amazing humans creating amazing technology. My job is to connect that ecosystem. You participate in the community, you make it better, and then you listen. We have no desire to create a closed ecosystem, even on the premise of open source.

### New developers and new pricing

#### Do vibe coders turn into customers, or do they stay on the free plan?

We've always had a generous free offering, and we want curious people. Our job isn't to be gatekeepers. But it comes with limitations, and we recently changed our pricing. We went from seat-based pricing, which I don't think is very fair in a lot of ways, to credits, so people pay for what they use.

We're seeing vibe coders turn their projects into real things. In our latest survey, 50% of people identified as developers and 50% as something else. That other half runs the gamut from students, entrepreneurs, product managers, and designers to a finance person who hates spreadsheets and is going to vibe code their way out of them.

#### Do those people need to know Git?

You don't have to have a Git repo with us, because you can drag and drop. That was literally our first release, and people still love it. Git has a learning curve, and everybody uses it differently. When I was at GitHub, we had sticky notes with Git commands on them. I thought, "We work here, and we're passing around sticky notes."

I was talking to the Cursor team, and they said a lot of people just aren't putting things in Git. If you're not going to do that, then as a practitioner you still have to find a way to save your prompts and your golden responses within your CI system.

### What's next

#### What else is on the roadmap?

We just released [Agent Runners](https://docs.netlify.com/build/build-with-ai/agent-runners/overview). Once you've deployed a site, you can go into Netlify, ask for a change, and choose which coding agent makes it, or run it against several. You get a live preview, and if it's good, you merge it. It's just a pull request. After you deploy, why should you go back into your IDE to change the words in a banner? We've always wanted to empower the other people on a team, such as marketers.

For bigger systems, we're thinking about how to give you specs out of the box. If you want to build an e-commerce site, we can have the underlying infrastructure ready to set and forget. Templates aren't new, but smart templates for different use cases are interesting. You can get an idea out quickly, but it's the last mile that's hard, and we want to help teams do it consistently, securely, and with governance.

#### You've tried a few times to replace the CMS for people who don't code. Will it work this time?

We'll have to see. It's about experimenting, listening to people, and keeping your core principles in place. Ours is that developers and builders shouldn't spend time on chores. You should be thinking about your experiences, having some taste, and philosophising about why your stuff is better than the rest, not about what size of cache you have. Time to first byte is our job. I want you to come up with the ideas that delight people.
