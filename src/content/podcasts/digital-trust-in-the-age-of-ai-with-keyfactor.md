---
player_embed: 59b245c5-ab7b-451c-8100-47bcad3413f9
categories:
  - tech
title: Digital trust in the age of AI with Keyfactor
summary: >-
  I speak with Ellen Boehm of Keyfactor about what certificates prove, why they
  expire faster, how to give AI agents an identity, and preparing for the day
  quantum computers break today's encryption.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - Security
  - Encryption
  - AI
  - Kubernetes
---

For this episode of the Tech Lounge, I spoke with Ellen Boehm, SVP of IoT and AI Identity Innovation at [Keyfactor](https://www.keyfactor.com), a company that issues and manages digital certificates. It has done that for servers and devices for years, and now it wants to do the same for AI agents. That can sound buzzwordy, but it raises a real question of how a system knows which agent it's talking to. This episode is sponsored by [FlexClip](https://go.chrischinchilla.com/flexclip), an online video editor. This is a condensed Q&A of our conversation.

### Certificates and trust

#### How did Keyfactor begin?

Keyfactor was founded in the early 2000s. Our CTO was an expert in public key infrastructure, or PKI, and helped enterprise customers set it up using Microsoft products. He kept seeing customers have outages because their certificates had expired. So he created a tool that finds all the certificates in an environment, gets them under management, and prevents those outages. That was one of our first products.

I'm responsible for the IoT, operational technology, and now agentic AI side.

#### What was the landscape like then?

Enterprises had one choice, and it was Microsoft's. You followed the steps, you set it up, and it was robust. But we saw that it wasn't getting new features and modern protocols, so we developed our own certificate authority platform, with a development team in Stockholm. Microsoft is still a big partner of ours, and you can deploy our product through the Azure marketplace.

It used to be a matter of managing firewalls and enterprise devices in a data centre. I don't want to oversimplify that, because a ton of work went into it, but there's now a much greater variety of workloads to secure.

#### What is a certificate, and what does it prove?

It's a unique digital identity. When I explain it to my family, I compare it to a passport. Your country issues it to you, and your country is the trusted authority, the root of trust that says you are who you say you are. When I travel to Germany, that country trusts mine and lets me in.

Passports also expire, and it's the same here. A certificate that's valid forever weakens its purpose, because it could be hacked over time. The industry is moving towards shorter periods, and in a few years, the recommendation will be down to 47 days. That's not for every use case, but think of the work it takes to keep all of those up to date. We're doing it to replace static credentials, which are weaker, with strong, dynamic ones.

#### Who decides which certificate authorities to trust?

There are consortiums, such as the CA/Browser Forum, and we have people on our team who focus on those policies. That's for public trust, which is what lets you log in to your bank's website and feel safe typing in your details.

We focus on private trust. We help a company set up a root of trust that it owns. If you put a certificate in every smart meter you make in your factory and ship them out to a utility, that chain of trust runs from the device to the cloud that collects the data to the back-end system that does the billing.

### Devices that matter

#### What does that look like in practice?

A device or workload is given an identity, that identity is verified, and then there's an exchange of keys that creates a secure mutual TLS channel. Take a pacemaker. There's a certificate inside the device that allows a secure connection to a phone outside the person's body. Then there's another secure connection from the phone to a database that a doctor might look at. It's critical that nobody intercepts or changes that information, because you're talking about people's health and safety.

The same goes for a water treatment plant, where someone could try to change the chemical levels by getting into the control system.

#### Those attacks often start with a person and a bad password. Can you help with that?

We're focused on certificate-based authentication. But that's the world we live in when you have remote access. I spend a lot of time with manufacturers, and there are a lot of legacy control systems. The mindset used to be that you could firewall off a factory, say it was disconnected from the internet, and be fine. Now hackers find ways in, and we have to secure those pieces.

#### A large company could have hundreds of thousands of these. How do you find them all?

You can't secure what you can't see, so discovery is always step one. We recently [acquired companies](https://www.keyfactor.com/press-releases/keyfactor-acquires-infosec-global-and-cipherinsights/) that help find the cryptographic assets lying around in an enterprise, such as keys, tokens, and certificates that were issued and forgotten.

Once you have an inventory, you work out which are the weakest, which use old encryption, and which are linked to other vulnerabilities. Then you can start to get rid of the static keys and move to modern infrastructure that you own and control.

### Identity for AI agents

#### How do you give credentials to something as unpredictable as an AI agent?

Our innovation team has [been demonstrating this](https://www.keyfactor.com/press-releases/keyfactor-validates-pki-based-identity-for-securing-agentic-ai/) at KubeCon in North America. We deployed a container with Claude Code into an Istio service mesh, which is configured to provision a certificate from our PKI. We think these agents will mostly do short tasks, and containerised workloads suit that.

An identity could be very short-lived. It might only need to exist for five or 10 seconds, to authenticate into a system, get validated, and let the agent do its job. That job might be pulling information from a database for a sales team or running some analysis on code.

We're trying not to reinvent the wheel. This is trusted infrastructure that enterprises have used for decades, and we're now issuing identities to a new type of workload. We already issue many millions of certificates for consumer electronics and medical devices, so we're used to the volume.

#### Does that control what an agent is allowed to do?

This is still focused on authenticating the agent, and eventually on communication between agents. If you can create a secure channel between two agents, they can work much more autonomously. What they're authorised to do once they're authenticated is the next layer, and we have partners who help with that.

#### You've talked about an "AI identity crisis". What do you mean by that?

Everybody is talking about how they're doing AI, often because their board told them to. So there's a risk that employees deploy something the IT organisation doesn't know about. It gets access to a credential or a database, and then that person leaves the company, but the agent is still there.

You need a strategy for how you let employees use this technology and how you secure it, so an agent can't get into your payment system or your customer database unless you meant it to. If you don't do that, you'll find rogue agents in an audit, or worse, after a breach. There will be benefits, whether in sales, software development, or marketing. Let's just make sure these agents only do what we want them to do, in a very constrained way for now.

### Preparing for quantum

#### Could AI agents help to break the encryption you rely on?

AI could speed up the need to move to post-quantum encryption. We've been working with the algorithms that NIST finalised and are building them into our products, so we can issue certificates that resist quantum computers.

I've heard projections that we could have such a computer by 2030. Will everything we've encrypted suddenly be broken? It's one of those Y2K moments, and I don't know if it will really be that bad. But if we can imagine it, there's a chance of it happening, so why not test for it? Some of our banking and government customers already are.

#### What are you working on for the next year?

We'll continue to build out a whole framework of digital trust. We now have discovery, issuance, and automation, so we can help customers from end to end, whether that's enterprise IT, my world of IoT and operational technology, or this emerging world of agentic identity. It's about taking the solid products we've developed for years and applying them to these new use cases.
