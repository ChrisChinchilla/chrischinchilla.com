---
player_embed: 730b3cc4-be94-421e-80d4-322a8e0cf161
categories:
  - tech
title: 30 years of MySQL with Peter Zaitsev of Percona
summary: >-
  I speak with Peter Zaitsev, founder of Percona, about why MySQL won the early
  web, running databases on Kubernetes, and whether Oracle is still the right
  leader for it.
publishDate: '2026-12-29T00:00:00.000Z'
youtubeId: 3oYQP8_weRE
tags:
  - Databases
  - MySQL
  - Open Source
  - Kubernetes
---

For this episode of the Tech Lounge, I spoke with Peter Zaitsev, founder of [Percona](https://www.percona.com), which maintains its own version of MySQL and supports several other open source databases. MySQL turned 30 in May 2025, and Peter has used it for most of that time. I also [wrote about the anniversary](/blog/2025/30-years-mysql), and whether MySQL can adapt to the AI age. We recorded this just before the birthday, and some of what we discussed has moved on. Percona Everest is now an independent project called [OpenEverest](https://www.percona.com/blog/introducing-openeverest/), and in 2026 Oracle [moved several enterprise features](https://infoq.com/news/2026/05/mysql-97-lts/) into MySQL's community edition. This episode is also available as [video](https://www.youtube.com/watch?v=3oYQP8_weRE). This episode is sponsored by [Tower](https://go.chrischinchilla.com/tower), the Git client for Mac and Windows. This is a condensed Q&A of our conversation.

### What Percona does

#### What do you add to all these open source databases?

We focus on companies that are serious about their databases. A lot of them are large enterprises with significant security and compliance needs. In our world, you often have this interesting situation where the open source edition is what gets promoted, but if you want the real deal, you should buy the enterprise version, which is proprietary.

Percona provides functionality that's equivalent to those enterprise features, but in an open source package. MongoDB is a bit different, because it changed its licence to source available, so our version is source available too. For Redis, we help people to migrate to Valkey, the open source fork.

#### If the core is open source, what do you monetise?

The biggest business for us is support. A lot of mature enterprises want open source, but open source from the wild isn't going to work for them. They want assurance that somebody is committed to providing a bug fix within a certain time.

I like to explain it this way. Proprietary vendors are like Coca-Cola, because you can only get Coca-Cola from one vendor. We sell bottled water. You can get essentially the same water from the tap, and in many places in the world it's good for you. But the market for bottled water is still very big, because some people prefer the convenience and assurance. Would we have as big a margin as Coca-Cola? Probably not. But you can build a business on it without going away from open source.

### How MySQL won the web

#### When did your journey with MySQL begin?

In 1999, when MySQL was about four years old. I was in Russia, working on a startup that needed a database. I'd studied computer science at Moscow State University, and the smart people there liked Postgres, because it had all the features you'd expect from a good relational database, such as transactions. At that time, the MySQL manual said it would never support transactions, because they slow everything down.

So I was going to choose Postgres. Then I was talking to someone on ICQ, who said there was this nice little database called MySQL that was much faster, and showed me some query results. I said, "Oh, that's cool. Let's build this on MySQL." So my journey started with about 30 seconds of due diligence, which is what you'd expect from a 19-year-old.

#### Why did we end up with the LAMP stack and not the LAPP stack?

There are several reasons. For years, Postgres was an elitist database, for smart people. MySQL's approach was that it was a database for everyone, including people who had no clue what they were doing, and it would help to make them successful. It had a 15-minute rule, that you should be able to install it and have it running in 15 minutes or less. It added replication, which didn't work in all cases, but was very easy to get going.

The second reason is that the founders were very good at integrating with the ecosystem. If you started writing PHP and needed a database, MySQL was right there. There was also a little database before it called mSQL, and they made MySQL's interface mirror it. You could run a script to replace the function names in your software, and boom, it worked with MySQL.

The last reason is fanatical support, and not just of customers but of the community. My company never paid MySQL a cent. I'd write in to ask why this MySQL of yours was crashing and corrupting my data, and I'd get an answer in the middle of the night, saying they'd repeated the problem and fixed it.

#### What's kept it going for 30 years?

We recently celebrated around 50 years of SQL, and there have been many waves in that time, including object databases, XML databases, and NoSQL. SQL remains the lingua franca of the database world. That makes sense, because data is for the long term. A big enterprise will want to work with it for decades, even though its application stack may change multiple times.

I don't think SQL is going away for several decades at least, and MySQL too, because so much has been built on it. The real question is what developers are choosing right now, and it's not a secret that Postgres has become the most popular open source database for building new applications.

#### Why did that change?

Engineers like to talk about technical superiority, but the best technology doesn't always win. Politics, marketing, and simplicity play a very important part.

More than a decade ago, if you wanted to run a database, you had to set it up yourself, and Postgres was much harder than MySQL, especially if you wanted replication and high availability. Then the cloud came about. Now you can get either from Amazon, Google, or many smaller providers, and you don't have to care about how complex it is to set up and run. I think that was a very important boost for Postgres over MySQL.

### Databases on Kubernetes

#### Running databases in containers used to be hard. Has that been solved?

It's funny how things evolve. MySQL said it would never support transactions, and now 99.9% of it runs on a transactional storage engine. Kubernetes was for stateless applications, and you shouldn't ever think about putting your database there unless you want to lose your data. A few years later, a lot of people do, and even some public cloud database services are built on it.

So it's essentially a solved problem, but not without challenges. A web application doesn't care much about storage. For a database, it's very important to have reliable storage and to configure it correctly. If you don't, you risk performance problems or losing data.

#### Why bother, when a cloud vendor can do it for you?

It's about cost. If you just have a small Amazon RDS instance, you may pay an extra $100 a month compared to running it yourself. Your time is more valuable, so use RDS, and that's smart. If you have 100 or 1,000 instances, the difference can be hundreds of thousands of dollars. That's when it makes sense to invest in knowing how to run databases on Kubernetes.

We provide operators, which make it easy to scale, back up, and restore, with self-healing built in. They work very well for people who understand infrastructure as code. If you were brought up on RDS, you'll find that experience quite different, so Everest gives you something equivalent, where you deploy a database with a few clicks or an API, but without the extra vendor charges and lock-in.

### What's next for MySQL

#### Can MySQL work for AI applications too?

I think vectors are like JSON or XML before them. They're a feature that can and probably should be added to a lot of different databases. Postgres has awesome support with pgvector, and MariaDB has added it too. One of my complaints is that Oracle is crippling MySQL through inaction, because it wants people who build LLM applications to use its proprietary HeatWave service.

Analytical databases such as ClickHouse are a different situation. They're built on very different engineering principles, such as storing data by column and being distributed by default, because they deal with petabytes.

#### What are you adding to your version?

We understood early on that you can't be the same and different at the same time. Our focus has always been 100% compatibility with MySQL, so we have to be humble about what we change. If you want a complete fork that isn't always compatible but is free to explore, there's MariaDB.

One cool feature we introduced recently is writing stored procedures in JavaScript. Oracle released that only in the enterprise version. We could build it as an extension, which makes it feasible for us to maintain.

#### And the bigger picture?

For many years after Oracle acquired MySQL, it was very good at keeping it as the best database for the modern web. More recently, it's been locking away features that modern web developers want. So the question is whether the community will organise and say, "Oracle, you're not really the leader any more. We can take it into our own hands." We've seen that with Valkey and OpenSearch.

The challenge is that there's no big event to motivate everyone. If Oracle announced that the next version wasn't going to be under the GPL, everybody would get organised and make a fork. What it's doing instead is boiling the frog.

#### What's the most interesting use of MySQL you've seen?

Some of the weirdest was people storing DNA sequences in MySQL as monster blobs. It can do that, but it's not quite what it was intended for.

But the ones I'm proudest of come from the early days. In the late '90s, people were just coming to the internet, and MySQL and open source let small businesses build things they couldn't have done five years before. There are a lot of big, massive deployments, but really helping the small guys is what I find most interesting.
