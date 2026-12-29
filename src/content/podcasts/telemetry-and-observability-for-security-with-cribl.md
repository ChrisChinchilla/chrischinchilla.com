---
player_embed: c8e16eb1-9a57-4774-917d-867ce7e2acb2
categories:
  - tech
title: Telemetry and observability for security with Cribl
summary: >-
  I speak with Ed Bailey of Cribl about getting telemetry data from anywhere
  to anywhere, cutting the cost of keeping it, and why your engineers' time is
  your scarcest resource.
publishDate: '2026-12-29T00:00:00.000Z'
youtubeId: VqR7USpbsTY
tags:
  - Observability
  - Security
  - DevOps
---

For this episode of the Tech Lounge, I spoke with Ed Bailey from [Cribl](https://cribl.io), who was one of the company's first customers before joining it. Cribl handles telemetry data, meaning the logs, metrics, and traces we've come to expect in the cloud-native world. It's a busy space, and I've spent far too much time grappling with Fluent Bit's rules, so I wanted to know what Cribl does differently. We recorded this in 2025, and the product range has kept changing since. This episode is also available as [video](https://www.youtube.com/watch?v=VqR7USpbsTY). This episode is sponsored by [Simple Screenshot](https://go.chrischinchilla.com/simple-screenshot), a replacement for the built-in macOS screenshot tool. This is a condensed Q&A of our conversation.

### From anywhere to anywhere

#### I love the name. Where does it come from?

It's a derivation of criblet, which is French for a screen. The story is that gold miners in California in the 1800s used a screen to sift for gold, and they weren't very good at French, so they dropped the end and called it a cribble. The metaphor is that you have a screen for your data.

#### So, what is Cribl?

It's a data company that focuses on IT, observability, and security data. That's a very specialised set of data, but also a very large one. I'd estimate that it's easily 30 to 35% of all the data in an enterprise.

There's an enormous focus on business intelligence data, the data that drives the business. Then you have this huge data set that isn't treated as business data, yet it's just as critical, because you run your security, IT, and observability functions from it. It's all over the place, with nothing like the discipline and order you get on the BI side. We help teams turn ugly data into usable data, so they get more value from their tools.

#### What does Cribl do differently from other companies in this space?

Cribl helps you to get your data from anywhere to anywhere. Every other vendor just says, "Give me your data, and I'll solve all your problems."

In a modern enterprise, it's rare to have just one tool. Most commonly, I see something like Splunk for security, Datadog for observability, and Elastic for log management, and there's an enormous overlap in the data that goes into each. To feed them all, you're typically installing multiple agents and building complicated one-off systems that are tough to maintain. You have trouble controlling the amount and quality of your data, and you spend a lot of engineering time just keeping it working.

Integrations are the hardest thing in modern IT. Every vendor wants different formats and protocols. The agent is a mechanism of lock-in.

### Life as an early customer

#### You were Cribl's second customer. How did that happen?

I was a very large Splunk customer, and we were struggling because we had to build all these integration tools ourselves. In 2018, I happened to see a Facebook ad. I had no idea what Cribl was, but I knew the CEO, Clint Sharp, because he'd helped me when he was at Splunk. So I took the meeting.

The CEO was also my salesperson, which I still find funny. I sent over all the contracts and NDAs, and they came back signed 30 seconds later. Our procurement person couldn't work out how that had happened.

#### What difference did it make?

I had five people managing a global implementation of about 40 terabytes a day, with 3,500 active users. We were spending all our time getting data into our tools and not nearly enough getting value from them.

Our data was growing by 26 to 28% year over year, because I simply couldn't control it. With Cribl in place, we got that down to between 5 and 8%, and I was able to shift half of my engineering time to getting value from the tools.

### How it works

#### What is onboarding like?

Enterprise software is notoriously unfriendly, and the interface was one of the things I loved about Cribl. Every team has the regex person, the syslog person, and the one who knows how to unroll JSON. I've always been the old guy who understands syslog. I was able to hand those tasks to people fresh out of college, and they got the same result every time without involving my most experienced people. Getting a new data source on board went from between four and six weeks to less than a day.

Collecting and storing data is a cost. There's almost no value there. The value comes once the data gets to your tools in the right format, enriched, and in a shape you can use.

#### Say I have two sources, and I want both of them in one place. What would I do?

First, you set up your sources. We'd send data from a new source to a dead letter queue, so it doesn't go upstream yet. Cribl Stream has a feature called live capture, so you can see the data as it comes in over the wire and know that it works.

Then you add it to a route and put both sources through a single pipeline. You could turn everything into JSON, normalise the timestamps, turn IP addresses into domain names, add geographical information, and then output it to Elastic. That's something you can do in a couple of hours.

#### And reducing the data?

You have full choice and control. If some of what's coming in is an agent's own internal logs, you can drop it. If there are null or repeating fields in your JSON, you can drop those and put the rest back into JSON, so you're not breaking anything downstream, but everything is materially smaller.

Our most common pattern is to send a highly optimised copy to your data tool, and a clone of the raw data to object storage. Object storage is the cheapest place to keep your data, and your data tool is the most expensive.

#### How does that compare to something open source, such as Fluent Bit?

Fluent Bit is a great tool with a lot of power, but you need some knowledge to get it to work. My team used a combination of Fluent Bit, Kafka, and NiFi. With enough engineering time, I can do anything. But engineering time is an enterprise's most finite resource.

We argued about this internally for almost two years. I had a couple of really smart people who'd say, "I can build this." I'd say, "There's no question that you can build this, but can we afford to maintain it?"

#### Can I manage it all with config files in version control?

We have GitOps features, and the underlying code is all config files. Some customers do manage it at that level. Our concern is that it's very difficult to understand what a complex transformation is doing to your data if you only look at the code.

We recommend that you treat the Cribl UI as your developer interface. Think of it like VS Code. You see the data coming through, you understand it, you package it into what we call a pack, and you promote that to production. The average IT shop is three people trying to do their best with too many things going on. We need tools that the most advanced engineers want, but also that great middle.

### Searching and storing

#### What else is there apart from Stream?

We have our own agent, Cribl Edge, but it's not required. Then there's Cribl Search, which is interesting because it searches data in place. For years, we've been told to bring all the data from all our cloud providers and apps into one place to make it useful, and that's very costly. With Search, you can leave audit logs and flow logs where they are, search them there, and bring back only the results. A lot of that data isn't very valuable day to day, but when it is, it's the most valuable thing you have.

Cribl Lake came from noticing that a lot of teams had trouble getting access to cloud storage. A security team might wait 30 or 40 days for a bucket, then go to another team for access, and another for lifecycle policies. With Lake, you push a button, set your retention with a slider, and you have your storage in a few minutes.

#### What's the minimum I'd start with?

Typically, you start with Stream between your sources and destinations. The next step is to separate your retention from your tools. Keeping data in them is incredibly expensive, and it's one of the biggest lock-ins, because you can't migrate away if you can't get your data out.

Once it's in object storage in a neutral format, it's portable. Our Replay feature lets you find what you want and send it anywhere. That was transformative for my team, because pulling data out of proprietary tools for an incident investigation used to be very painful.

#### Could I come to you with no observability strategy at all?

To be really frank, we don't have an APM story. We can give you basic graphs in Cribl Search, but not the machine learning or the kind of APM features that the big vendors offer. We're fairly new in that part of the market.

### AI, and trying it out

#### You have a Copilot too. What does it do?

It's unfortunately named, but we had to follow the convention. I'm a massive pessimist about AI, and I'm sick of the marketing. What I like about our approach is that we use AI to help you use the tools more effectively, not to give you an "X marks the spot" solution.

You can put an error message into it, and it tells you what it means and how to fix it. It helps you to write and test a regex. You can say you need a GDPR pipeline that masks three fields, and it'll write about 85% of it, which gives you scaffolding to test, validate, and deploy.

#### You rely on companies you compete with. How do you handle that?

We have to stay true to our values, which are choice and control. Engineers build their own tools because they want to do what they want, when they want, and how they want. If a commercial company can give them that and make it easier, it's a very powerful combination.

#### How can people try it?

You can download Stream and Edge and have them running in a few minutes, and the free tier covers up to a terabyte of data a day. As a customer, I got completely frustrated by limits such as 100 megabytes a day, because there's nothing you can test with that. There's also a free cloud account, and [sandboxes](https://sandbox.cribl.io), which spin up a real environment and guide you through a use case in 10 or 15 minutes. I used to get annoyed when a demo didn't let me put my hands on the tool.

Cribl University is free too, whether you're a customer or not. I spent a lot of money on training as a customer, so I think that's a really big value.
