---
player_embed: f89b0dbf-746f-4e8e-b896-1bd50119a9a8
categories:
  - tech
title: What's new with Java and JDK26 with Simon Ritter
summary: >-
  I speak with Simon Ritter of Azul about how a 30-year-old language keeps
  evolving, how OpenJDK and its many distributions work, and what's in JDK 26,
  from truly final fields to the end of the Applet API.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - Java
  - Programming
  - Open Source
  - Performance
---

For this episode of the Tech Lounge, I spoke with Simon Ritter from [Azul](https://www.azul.com) about version 26 of the JDK, the Java Development Kit, shortly before it came out in March 2026. I don't normally cover language releases, but I wanted to know how you maintain interest in a language that's as mature and established as Java. A fitting sponsor for a developer-heavy episode is [Tower](https://go.chrischinchilla.com/tower), the graphical Git client for macOS and Windows. This is a condensed Q&A of our conversation.

### The state of Java

#### What's the general health check of the language?

It's a mature language. We're 30 years in, about to be 31 in May, but the platform is still evolving at a fairly high speed. After JDK 9, we switched from a feature-based release schedule to a time-based one, with a release every March and every September. That's why we've suddenly jumped from 9 to 26. If a feature is ready, it goes in. If it's not quite ready, the next release is only six months down the road. We've seen a lot more features added in the last eight years than in the eight or ten before that.

#### Does the faster schedule change how features are developed?

Yes, because we can deliver preview features and incubator modules. These aren't beta tests or partially completed ideas. The feature is fully developed, but we want to make sure that developers are happy with it before it becomes part of the standard. That has let us modify features to fit what developers want. In one case the feedback wasn't that good, so the feature was removed completely, to have another go at it later.

#### Where is Java used now? Is the "legacy enterprise" reputation fair?

It used to be big on Android, but Google adopted Kotlin, so it's not used much there nowadays. The popular area is the enterprise, and that's really down to the JVM, which also runs languages like Kotlin, Scala and Clojure. It has the ability to scale massively. People start small with a shiny new language, and when they get to bigger numbers they often switch to the JVM. Twitter is a great example. It started with Ruby, which didn't scale to the level they wanted, and moved to Scala and Java.

Pretty much any medium enterprise upwards uses Java somewhere, because of that scalability and the rock-solid reliability. There is a lot of legacy software too. We still support JDK 6 and 7, which go back about 20 years, because customers have an application that isn't broken, so why fix it?

### Who decides, and who distributes

#### Is a JDK release the same as a language release?

The Java platform consists of the JVM, which runs your applications, and a set of tools and libraries around it. Unlike many open source projects, it has a formal specification for each version, developed through the Java Community Process. That covers the virtual machine, the language and the class libraries. Then there's the Technology Compatibility Kit, around 150,000 tests you can run against an implementation to see if it matches the specification.

#### Who decides which features go in?

Decisions are made through the open source project, [OpenJDK](https://openjdk.org). Anyone can contribute ideas in the form of JDK Enhancement Proposals, or JEPs. But let's be open about this: the controlling interest is primarily Oracle engineers. When Sun Microsystems open sourced Java, it kept a high level of control through the governing board, and Oracle took that on when it acquired Sun in 2010. Somebody has to have overall control, and there's a lot of input from the community.

#### What's the idea behind different distributions of a language?

Think of Linux. You're unlikely to download the source code and build it yourself, so you use a distribution such as Red Hat or Ubuntu. The same applies to OpenJDK. Oracle's is the primary one, but around 2019 it changed the licensing terms, which led people to look for alternatives. Amazon has Corretto, Microsoft has its own, which I find quite entertaining given the history, Red Hat has one, Adoptium at the Eclipse Foundation has Temurin, and ours is called Zulu.

They're all built from the same source and tested with the same kit, so they're functionally identical, and you can move from one to another without changing anything. The difference is support and maintenance. Temurin is free, but there's no guarantee about when or if a problem gets fixed. We sell a commercial contract with an SLA, and commit to supporting versions until a certain date. For JDK 8, that's the end of 2030.

#### Which releases get long-term support?

With six months between releases, it isn't practical to provide extended support for all of them, so every fourth one, or every two years, is a long-term support (LTS) release. JDK 21 and 25 are LTS releases, and 29 will be the next. JDK 26 isn't one. If you're deploying into an enterprise environment, you're most likely going to use an LTS release.

### What's in JDK 26

#### I'm old enough to remember applets, so I was surprised to see that the Applet API is only being removed now.

It's very much a historical artefact. Applets were what Java was originally intended to be deployed as, but they fell out of favour fairly quickly. All the main browsers have dropped support, and Oracle removed the browser plugin in JDK 11, so you haven't been able to run applets directly since then. The API was left in and deprecated for a while, and now it has finally gone. Nobody in their right mind would try to build an applet in JDK 26.

#### Which features appeal to you most?

One is "Prepare to Make Final Mean Final". In Java, you can mark a field as final, with the idea that you set the value once and it can't be changed. But with deep reflection, you can find that field and change it anyway. The JVM has to take that into account, which limits the optimisations it can apply. If final really means final, the JVM can optimise more.

The other is lazy constants, which used to be called stable values. A final field has to be initialised in the constructor or a static block, or the compiler complains. A lazy constant also can't be changed once it's set, but you have more control over when it's initialised.

#### Could making final truly final break older applications?

Possibly, if people have used deep reflection to do some weird stuff with final fields. That's why this release only prepares for it. We're giving people notice, so they have time to change their code.

### What Azul does

#### What do you build on top of OpenJDK?

We focus purely on Java, at the platform level rather than the application level. Zulu is a drop-in replacement for Oracle's JDK, and a cheaper one. Then we have our Prime JVM, where we change the internals, specifically garbage collection and just-in-time compilation. Applications behave identically, but the garbage collector is truly pauseless and the code is more heavily optimised.

For example, with Kafka, we can deliver up to 53% more transactions per second just by changing the JVM. The same applies to other infrastructure projects that run on it, such as Cassandra, Spark, Elasticsearch and Hadoop. Even if your application is fast enough, getting more from the same hardware means you can provision fewer or smaller cloud instances, and that saves you money.

#### And beyond the JVM?

We recently acquired Payara, which provides a supported version of the open source GlassFish application server, so we can offer support at the next level up. We also have Intelligence Cloud. Because we control how the JVM is built, we can extract information from it, such as which classes an application loads. Over time, that shows you potentially dead code you can remove. It also gives you an inventory of where Java is installed and what it's being used for, which people struggle with a lot.

### What's next

#### What are you looking forward to in JDK 27?

Only one JEP has been accepted for it so far, so we'll have to wait and see. Six months is even shorter than you think, because there's a code freeze after about four. Within a couple of weeks of JDK 26 coming out, there'll be a flurry of JEPs, and then we'll have a clearer picture.

You can download the free community version of our distribution from [azul.com](https://www.azul.com/downloads/).
