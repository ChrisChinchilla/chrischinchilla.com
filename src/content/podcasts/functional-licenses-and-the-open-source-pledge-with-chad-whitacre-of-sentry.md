---
player_embed: 4179224b-ec6a-485f-8832-5f77d31f3e71
categories:
  - tech
title: Functional licenses and the open source pledge with Chad Whitacre of Sentry
summary: >-
  I speak with Chad Whitacre, then head of open source at Sentry, about the
  Functional Source License, Fair Source, and getting companies to pay
  maintainers.
publishDate: '2026-12-29T00:00:00.000Z'
youtubeId: r5vzA77h4bw
tags:
  - Open Source
  - Licensing
  - Funding
  - Startups
---

For this episode of the Tech Lounge, I spoke with Chad Whitacre, head of open source at [Sentry](https://sentry.io) at the time, about the company's much-debated approach to open source. That covers the [Functional Source License](https://fsl.software), the wider [Fair Source](https://fair.io) initiative, and the [Open Source Pledge](https://opensourcepledge.com). I'm very open source-minded, so I tried to be pragmatic when it would have been easy to fall down on one side or the other. We recorded this in autumn 2024, about a month after the pledge launched with 26 companies. It now lists [37 members, who have paid nearly $9.8 million](https://opensourcepledge.com/members/) between them, and Sentry [gave $1 million this year](https://blog.sentry.io/another-year-another-1-000-000-to-open-source-maintainers/). In May 2026, Chad announced that they were [retiring from tech to live offline](https://openpath.quest/2026/i-am-retiring-from-tech-to-live-offline/). This episode is also available as [video](https://www.youtube.com/watch?v=r5vzA77h4bw). This episode is sponsored by [Mermaid Chart](https://go.chrischinchilla.com/mermaid), the commercial tool from the maintainers of the Mermaid diagram language. This is a condensed Q&A of our conversation.

### Sentry, from side project to company

#### For those who don't know it, what is Sentry?

Sentry is an application monitoring company, covering errors and performance. It started life in 2008 as an open source side project, a tiny 70-line Django plugin. It grew for years as a non-commercial community project, was lightly commercialised in 2012, and took venture capital in 2015. That's when the founders, David and Chris, started hiring all their friends.

I was a customer at the time, and they were a customer of mine. I joined in 2020 on the open source team, and then became head of open source.

#### Do you know the origin story of the project?

David Cramer, our technical co-founder, was active in the early Django and Python community. He wanted to find out when his application crashed, and he didn't want to find out from angry emails and phone calls from customers. So he wrote a little plugin that captured exceptions and dumped them in the database. Instead of searching through logs, you got a nice structured report in the Django admin.

As with most open source projects, it was scratching an itch and growing from there.

#### What's the difference between the version anyone can run and the one the company makes money from?

Product-wise, there's no difference. That's one of the essential elements of our approach, and it distinguishes it from open core. We have a self-hosted repository that knits together all the parts of Sentry in a Docker Compose file. You can run that directly for smaller deployments, or use it as a blueprint for high availability.

We make money from hosting. Earlier this year, we announced $100 million in annual recurring revenue and 100,000 cloud customers. We also know of over 10,000 self-hosted instances out in the wild.

### Why Sentry changed its licence

#### Relicensing once usually causes enough controversy, and Sentry has done it several times. What was the first licence?

The first licence was no licence. In 2008 you just threw it up on GitHub, and who cares about licensing? By 2009 enough people were asking that David put a three-clause BSD licence on it. Of the two camps in open source, copyleft and permissive, Sentry has always been on the permissive side.

Then in 2019, GitLab was about to launch a competing hosted service. They saw a BSD project, so why not offer it to their customers? But 10 years of research and development had gone into Sentry, and here was GitLab ready to compete with us, with no promise of participating in that. That was the immediate reason for the change.

#### That's interesting, because most companies mention Amazon. What did you change to?

We used the Business Source License, or BSL, which MariaDB came up with. And it worked. Someone from GitLab showed up in the forum thread where we were discussing it. They said they'd been getting ready to roll this out, and asked whether the change meant they couldn't. David said, yes, that's exactly what it means.

It took that risk away from us as a company, and it's allowed us to continue to build Sentry and invest in the product.

#### Then you wrote your own licence. Was that to be more restrictive?

No, the Functional Source License, or FSL, is a clean-up of the BSL. The BSL has a giant fill-in-the-blank in the middle called the additional use grant. That means every implementation of it is effectively a different licence. We wanted to constrain that and say that this is just one thing.

It helps adoption. A company's legal department can have a blanket policy on the FSL, whether that's a yes or a no, without having to review each licence in full.

It's actually less restrictive in one respect. Both licences are time-limited, but the BSL default is four years, and ours is two.

### Fair Source and delayed open source

#### Explain that time limit. What happens after two years?

We call it delayed open source publication, and it's one of the two features of Fair Source. The other is minimal non-compete licensing.

The licence applies to each version. The version of the software you're looking at today becomes available under the Apache or MIT licence two years after it's published. We grant you that licence today, and it becomes effective in two years.

#### What does that give the community?

If Sentry goes off the rails and takes the product in some ridiculous direction, people can say they liked it a lot better two years ago. Sufficiently motivated people can fork that version and evolve it differently.

We've started to see a little of this with CockroachDB. When it moved to a more restrictive licence, Oxide announced that it would maintain its own fork of the Apache version. Oxide isn't trying to lead that as a community project, but it points to the value of this model. It'll take time to really prove it out.

#### So what does Sentry get from it?

It's a head start licence. Think about the great open source success stories. Kubernetes is open source, but Google Search isn't. React is open source, but the Facebook News Feed isn't. Those are ad companies, not software companies, so they have no need to monetise Kubernetes or React.

We're a software company, and this is our core product. So we've tried to find a balance. We get a head start on commercialising it, but if things go wrong, you can take the two-year-old version and fork it.

#### Some people listening will be unhappy right now. What's wrong with the open source licences we've had for decades?

Our focus is so much on open source that we don't think about how much of the world's software is closed. Apart from Sentry itself, every company that has signed on to Fair Source so far did so with a product that was closed source, not one that was open source. That's really important. Fair Source is an alternative to closed source. It's not an alternative to open source.

There's an instinct at some companies that they'd really like to be open source, but it feels too risky. GitButler was closed source, and Fair Source gave it a safe enough option to open up.

#### I've heard something similar from GitButler, that it could be a gateway to becoming more open.

The other side of it is that open source has had this tension in it for decades, between community projects and commercial projects from a single vendor. It goes right back to the Netscape Public License.

Part of what we're trying to do is take that pressure off open source. The definition of open source is about licensing and says nothing about governance, but I think governance should be seen as essential. Let's let open source refer to projects that are genuinely governed by a community, with multiple commercial actors involved. Fair Source is a kind of holding pen for the single-vendor projects, so that open source can flourish.

### The Open Source Pledge

#### One of the biggest issues is that there aren't enough people putting in the work compared to those consuming it. What is the pledge trying to accomplish?

Ultimately, we want to add a zero to the budgets of all the maintainers and foundations in the open source ecosystem. The pledge is a group of companies working together to change the status quo, because companies are the ones with the money.

There are two parts. Step one is to pay maintainers. Step two is to blog about it. The blog post is partly for accountability, so bring the receipts and show us who you paid and how much. It's also for awareness, because this is about social validation, and companies seeing that their peers are doing it.

#### Is there a minimum amount?

It's $2,000 per year for each developer on staff, because it's the developers at your company who are made more productive by open source. So a company with 100 developers pays at least $200,000 a year to maintainers.

It's up to the company who receives it. It can go to foundations, or directly to maintainers through thanks.dev, Open Collective, or GitHub Sponsors. The pledge doesn't touch the money.

#### How do I know a company actually paid?

Each member has a profile page with its annual reports, and those link to the blog posts. Every company on the list has already published one, because that's how you get in. You open a pull request that says you've published your post and you'd like to be added.

Our FAQ gives guidance on what counts. The intent is payments to maintainers with no strings attached, and projects your own company controls don't count.

#### With my sceptic's hat on, how many of these companies were already doing this?

Anecdotally, there are definitely a few we had to coach across the finish line, who wouldn't be doing it without the pledge. For the next three to six months, one of the groups we'll go after is companies that are already close to the threshold.

I've been reading *Crossing the Chasm* on the plane to San Francisco, and I think it's the playbook for this. We're right at the beginning, with the innovators. Five or ten years from now, we want thousands of companies to have joined, and at some point that needs to include ones with 5,000 or 10,000 developers.

#### So you're a salesperson now, but for giving other people money?

Exactly. My life's so weird. I even set up a CRM in GitHub Issues, which I'm really tickled about. Every company has one long-lived issue, and we log our history with them in the comments.

#### What could come next for the pledge?

We have a minimum and some reporting requirements on the company side. As this grows, I expect we'll want more structure on the foundation side too. How much of a foundation's budget goes to events, marketing, legal, and accounting, and how much actually goes to maintainers? I'd be interested to see whether foundations become a first-class partner to the pledge, instead of only endorsing it.
