---
player_embed: b90bb728-df76-4b20-b39a-b512a8acceeb
categories:
  - tech
title: Robust, turnkey caching at massive scale with Momento
summary: >-
  I speak with Daniela Miao, co-founder of Momento, about taking the management
  out of caching, handling unpredictable traffic spikes, and what a squirrel has
  to do with it.
publishDate: '2026-12-29T00:00:00.000Z'
youtubeId: Kf_YCKPYG4M
tags:
  - Databases
  - Performance
  - DevOps
  - Startups
---

For this episode of the Tech Lounge, I spoke with Daniela Miao, co-founder of [Momento](https://www.gomomento.com), a caching and messaging platform. The company's mascot is a squirrel, which is fitting, as I recorded this interview in autumn 2024 and it then fell down a gap for a while. Momento has moved on since. It now [builds its caching service on Valkey](https://valkey.io/blog/momento/), the open source fork of Redis, and [a lot of its recent work](https://www.gomomento.com/blog) is about AI inference. The thinking here about caches, operations, and load testing still applies. This episode is also available as [video](https://www.youtube.com/watch?v=Kf_YCKPYG4M). This episode is sponsored by [Tower](https://go.chrischinchilla.com/tower), a Git client for Mac and Windows. This is a condensed Q&A of our conversation.

### What Momento does

#### I have to start with the squirrel. What's the story?

Developers love a memorable, cute mascot. GitHub has the Octocat and Docker has the whale, and we wanted one of our own. Our flagship product is caching, and caching is what a squirrel does, of course, to stock up for the winter. Once we arrived at that, everything fell into place.

#### Your slogan talks about accelerating everything. What are you accelerating?

Mostly end-user applications, so you can think of it as accelerating your user experience. We've gone from mobile first to everything being AI-enabled, and people expect personalisation that's fast and interactive. To be interactive, you have to do a lot of calculations and data accesses very quickly. For every action a user takes, there are probably hundreds of API calls behind the scenes, so you don't get much of a latency budget for each one.

Momento accelerates those calls to your database by adding a caching layer. It seems simple, but in a complex application, managing caching can be a lot of work, and we aim to take that away.

### Why another cache?

#### Caches have existed for a long time. Why did you want to do it differently?

My co-founder, Khawaja, and I wanted to work in infrastructure, because that's where our background was. We didn't know exactly which pain point to tackle, so we decided to build something ourselves and feel it out.

It was during the pandemic, and we built a fitness app that let people work out together. It had real-time challenges, with timers and new moves appearing as you went. Naturally, we used a cache for a lot of the user and challenge metadata, and we were managing our own Redis cluster inside AWS.

We realised that databases had evolved a lot in how much they abstract away. Hardly anybody sits there full time managing a database cluster any more, because that's part of the package when you buy a database service. We'd built some of that ourselves as part of DynamoDB. You put something in, you fetch something out, and you're only talking to an endpoint. You're not thinking about how many shards or replicas you need, or the complexity of Paxos.

#### And caching hadn't caught up?

No. A cache also has shards and replicas. It has a warm-up process when you deploy, so that it doesn't empty because you've moved to a new machine. A lot of that was still self-managed, with your own Redis or Memcached. We thought we could put the same kind of layer on top of caching that database services provide for durable data.

So we focus on a dependable caching service that's easy to start with and fast, and you don't have to maintain it. That includes scaling up and handling load spikes that might be 10 times your baseline. We hope that gives people time back to make their applications more special and more competitive.

#### How did you get from AWS to here?

I was having a great time at AWS. I was on the DynamoDB team, with a short stint on the ElastiCache team as well. But it was an established company with established processes, and I wanted to broaden my horizons. At a startup, you have to put on so many hats.

In 2016, I joined a very small startup called Lightstep, in the observability space. I spent over four years there and went through a lot of growth. The company was acquired in 2021, which is right around the time that Khawaja and I started talking about a venture together. That gave me the itch to start a company of my own.

### Under the hood

#### How much of Momento is built from scratch?

There are two things that we built from scratch, and one that we didn't.

The first is our operational practices, such as on-call around the clock and weekly reviews of our dashboards. That's about why anyone should trust us to run critical services.

The second is a two-tiered architecture. A fleet at the front takes all the requests and absorbs the traffic and the spikes. It then directs that traffic to wherever the data is, whether that's a read or a write. That layer is completely written from scratch, and we have handcrafted SDKs alongside it.

What we didn't write is the storage of the data itself. We use open source software for that, such as Redis and Memcached. There's also a project called Pelikan, with a storage engine called Segcache, that came out of Twitter. We work with some of the former caching engineers from that team to integrate it. In the future, I think our approach to things like multi-tenancy warrants putting some effort into our own engine. But with a small team, you have to prioritise.

#### If I'm using Redis, how easy is it to switch to you, and to switch back?

We want both to be possible. We didn't adopt the Redis protocol natively, and we did that for a reason. Redis is very powerful, but it's also a jack of all trades, and most of our customers can be served by a subset of the API. There are certain things that don't play well with real-time data in production, so we wanted to provide guardrails. We have our own protocol, based on gRPC, and that's open source.

For the integration, we provide drop-in replacements on the client side that translate Redis calls into Momento calls. We've onboarded quite a few customers this way, as a live migration with zero downtime. You change the dependency, do dual writes for a while to populate the cache, switch the reads over, and eventually turn the old one off. We hope it doesn't happen, but you can do the reverse too.

#### Does the same apply to topics?

Kafka compatibility is on our radar, but so far we've focused on a different class of use cases. Topics is about instant, real-time broadcast to many different devices. You could use Kafka for that, but it's not what Kafka is known for. We have our own API, and it's very simple. You publish, and you subscribe to receive what was published.

### Customers and tuning

#### Are there particular industries that gravitate towards you?

Media came first. We work with several teams under the Paramount umbrella to help serve things like their live streams and sports pages. You can see why latency matters for those. We're working with other broadcasters on similar things, and really on any event where you can't afford to fail and the traffic is unpredictable.

Gaming would be the second biggest. That's in-game chats, notifications, raids, and tournaments.

#### Do you have to tune things differently for different kinds of data?

We're constantly tuning on the back end. As with any startup, you don't know a lot of the requirements until you hit production and get more workloads.

Text versus binary is a good example. If you send us JSON, we'll compress it automatically, in transit and at rest. That saves you money on storage and on transferring bytes. It's also one of the reasons we use Protobuf by default.

Then there's placement. We align our availability zones with our clients' to minimise hops between zones, but keep a replica in a different zone in case of disaster. The best storage engine also depends on the size of your keys and how often they expire. Customers shouldn't have to bother with any of this. Some of it is still manual on our side, and we're automating those lessons one by one.

### Staying up

#### People rely on you. How do you make sure that you don't bring your customers down with you?

Other than the architecture, it's the operational culture. We started our weekly process when we were literally three engineers. People might find process boring, but you have to build muscle memory for these things. You check your dashboards and your alerts. Every week, we dig into all the anomalies, and we do a post-incident analysis for everything that affects a customer.

We haven't had any major incidents with our customers. We don't have as many as a company like Fastly, of course, but we intend to scale with the same operational quality.

#### How do you test for a scale you haven't experienced yet?

At any given time, 20% to 30% of our very small engineering team is dedicated to benchmarking our system at scale. The former Twitter engineers saw a lot of these spikes at their old company, so we collaborate with them on that. It's expensive and difficult to replicate production traffic synthetically.

It's become a competitive edge, because customers often don't have the resources or tooling to do it themselves. Gaming is especially difficult to predict. You want your launch day to be a massive success, but you're also scared about how high the peak will be. One customer gave us their estimate of active users and how many operations that translates into, and we ran the test for them.

The tool is called [rpc-perf](https://github.com/iopsystems/rpc-perf), and it's open source. Customers can run it against their own systems too, and find bottlenecks in other places.

### Roadmap and pricing

#### What's next?

Things change so much in the startup world. We'll double down on making caching and topics more robust and full-featured. Storage is always on people's minds. What if I want my data to persist, or my messages to be retained for several days?

Then there's the nexus between the two products, where something happens in your cache and that fires off a message. We've been calling that triggers. Right now, that can call a webhook, but it could be a function. A lot depends on what our customers need.

#### You charge by the operation. What is an operation?

It captures two things. It's a unit of work, so a data access, or a message in the case of topics. It also reflects the size of the data, in one-kilobyte chunks. If you access two kilobytes, that's two operations.

That makes it easier to think about how many operations you need per second at your peak, which is what customers in areas like gaming care about. There's an on-demand tier to try things out before production. Once you want to lock things in, the next tier comes with support and guaranteed capacity.
