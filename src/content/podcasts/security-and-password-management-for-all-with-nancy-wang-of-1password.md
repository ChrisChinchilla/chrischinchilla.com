---
player_embed: 8a60a227-abcc-4ef7-85cc-cb03650fd021
categories:
  - tech
title: Security and password management for all with Nancy Wang of 1Password
summary: >-
  I speak with Nancy Wang of 1Password about why it's now a credential vault,
  the move from consumer app to enterprise platform, giving AI agents access
  safely, and making secure code the default.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - Security
  - AI
  - Developer Experience
  - Encryption
---

For this episode of the Tech Lounge, I spoke with Nancy Wang of [1Password](https://1password.com) at Web Summit in Lisbon. She led the company's engineering when we recorded this and has since become its CTO. I've used 1Password since it was mostly a Mac app, so I wanted to dig into how it changed and what a password manager does in a world of AI agents. One of Nancy's colleagues joined us, and I've folded their comments into the answers. This episode is sponsored by [Tower](https://go.chrischinchilla.com/tower), the Git client for Mac and Windows. This is a condensed Q&A of our conversation.

### More than passwords

#### Let's start with the basics. What is 1Password?

The more realistic term is a credential vault, because it's about more than passwords. As a consumer, I store everything from credit card details to passports, which comes in handy when I'm booking a flight. Some people tell us they store birth certificates, driving licences, and house deeds. On the business side, over a million developers use the platform to store API keys, tokens, and SSH keys.

It's a vault because of the end-to-end encryption. Whatever you store is completely opaque to us as a provider, and our white paper goes into the maths behind that. On top of the vault, you can put a policy engine that decides what to fetch and what to autofill, and that intelligence now spreads across the 1Password platform, including our browser extension.

#### What happened when 1Password seemed to change from a small Mac app into something much bigger?

Once we got into the business environment, we saw the opportunity. A lot of companies couldn't deal with all the apps their people used, because those apps sat outside what the business managed. So we made a strategic decision to secure every sign-in, to every app, from any device. We built some of that and acquired other companies and capabilities, and brought in a lot of talent to turn them into a mature product for the enterprise.

We haven't forgotten about consumers. Many millions of them still use the app.

#### Which acquisitions matter most here?

One is Kolide, which became device trust. The device is an important signal. If my laptop is compromised or has malware on it, I shouldn't be able to look at a board deck or revenue information. If we can capture that signal, we can show you only what you're entitled to see.

Another is Trelica, which gives you visibility into which SaaS applications your employees use, how often, and from which devices. That helps with onboarding and offboarding. When people leave, you need to be sure they no longer have access, and if an app isn't behind single sign-on, that's hard.

We also work with other endpoint tools. With Zscaler, for example, the posture of your device can decide whether you're allowed to connect to a particular host.

### Engineering for trust

#### When security is your product, you have to be stricter than most. What does that mean in practice?

We have an amazing CISO. We've also made design decisions where we've gone the extra mile. For example, we built our own confidential computing enclave. When we do server-side operations, we can't see what's being done to your vault. We could have used a third-party option, but we decided to build it ourselves for that extra measure.

#### And how do you tie all the acquisitions together?

I had a call about that last night. I don't want customers to go through four admin consoles. Behind the scenes, that means plumbing work, such as tracking one user role through device trust, the SaaS manager, and the password manager, and making sure you don't authenticate several times.

1Password has been around for 20 years, so there's architectural modernisation to do too. I come from a distributed systems world, and you have to make sure that authentication can scale independently of everything else. We also use AI internally to automate manual toil, such as build and release and the first review of a pull request.

### Giving agents access

#### What is agentic autofill?

If you want an agent to do meaningful things, it needs access to sensitive data. [Agentic autofill](https://1password.com/blog/closing-the-credential-risk-gap-for-browser-use-ai-agents) lets a browser agent use your credentials without seeing them. Our first partner is Browserbase, whose Director product runs remote, headless browsers with agents in them. You could ask an agent to buy a pair of jeans, and we can fill in your card and address when it gets to the checkout.

At each step that needs sensitive information, you're asked to approve it. We keep a human in the loop for governance. You want to be sure you really did ask the agent to book a $6,000 business class seat.

#### Why is the browser so important?

Because some services don't have APIs. Enterprise ERP systems often don't want to give you clean APIs, because they don't want people pulling information out. Now an agent can go through the user interface and work out what each field is. So the browser has become the endpoint. We're a company that protects your endpoints, and our vault is already there.

#### How does the risk change with agents?

Account takeover was always a risk, because someone can phish you and steal your credentials. In an agentic world, one human might have up to 50 agents, so the attack surface grows enormously. If my agent makes appointments with my top 10 sales prospects, it needs access to Salesforce, my calendar, and maybe my email. Do you want that access to exist forever? Then you have the problem of long-lived tokens. So we're asking how we go from a credential vault to keeping whole businesses safe from account takeover.

My hypothesis is that in the fullness of time, every agent, including those in the browser, will become a programmatic agent. We're not there yet. That might take 18 to 24 months.

### Secure by default

#### What does "secure by default" mean when anyone can write code?

Traditionally, it's meant using code scanning tools. With vibe coding, it's taken on a much bigger meaning, because anyone can build an application, but the right way to do authentication and authorisation hasn't changed. How many times have we all rolled our own authentication and had it bite us?

At a summit this week, someone at Replit told me one of the top uses of the platform is people building their own CRMs. A CRM comes with a whole load of questions about who should see which deals or forecasts, and that's not a space platforms like that want to own. I want developers to understand that it's much easier to do the right thing from the start, and use 1Password to hide your secrets, than to go back after you've been breached.

#### How do you get into the tools people use?

Default begins with writing your first line of code, so we want to be in every major developer environment and agent builder platform. If you're wondering how to build authentication into your app, or where to put your API key, we'll be there. I encourage our teams to think about the developer life cycle, from build to test to deploy to production, and to fit our features into each part of it.

### New features

#### What can people try now?

App Launcher is generally available. An Okta dashboard only shows the applications behind single sign-on, and a lot of applications can still only be reached with a username and password. App Launcher puts all of them in one place.

For developers, we already have SDKs, so you can put a reference to our vault in a file and we fill in the secret at runtime. We also have developer environments in beta. You'd normally keep your API keys in a `.env` file. We can mount that file so that it never sits on disk. If you're in a team of three or four developers sharing secrets, you no longer copy and paste them to each other. We want to make it, frankly, stupidly simple for developers to do the right thing.
