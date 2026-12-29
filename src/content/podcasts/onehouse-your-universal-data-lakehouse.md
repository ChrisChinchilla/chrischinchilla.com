---
player_embed: 959c863c-4f2b-44b5-a4fb-abbea0efda18
categories:
  - tech
title: 'Onehouse: Your Universal Data Lakehouse'
summary: >-
  I speak with Vinoth Chandar, founder of Onehouse and creator of Apache Hudi,
  about data lakehouses, open table formats, and separating data from query
  engines.
publishDate: '2026-12-29T00:00:00.000Z'
youtubeId: tcfXZqcdsUE
tags:
  - Big Data
  - Databases
  - Open Source
  - AI
---

For this episode of the Tech Lounge, I spoke with Vinoth Chandar, founder and CEO of [Onehouse](https://www.onehouse.ai) and the original creator of [Apache Hudi](https://hudi.apache.org). I've had a few people on the show to talk about data lakes, but a lakehouse was new to me, so I wanted to unpack what it is and why you might want one. We recorded this in summer 2024, and some of the open questions at the end now have answers. Hudi 1.2 added [types for vectors and for unstructured data such as images and documents](https://hudi.apache.org/blog/2026/06/07/apache-hudi-release-1-2-announcement). In February 2026, Onehouse announced [a low-latency serving layer](https://onehouse.ai/blog/announcing-onehouse-lakebase-database-speeds-finally-on-the-lakehouse) that sits on top of lakehouse tables. This episode is also available as [video](https://www.youtube.com/watch?v=tcfXZqcdsUE). This episode is sponsored by [Raycast](https://go.chrischinchilla.com/raycast), the extensible launcher that replaces tools like Spotlight. This is a condensed Q&A of our conversation.

### From data lake to lakehouse

#### Let's start with the basics. What is a data lake?

We all understand relational databases exceedingly well. Data warehouses are specialised databases with columnar file formats that let you slice, dice, and analyse data.

The data lake started more as an architectural pattern for organising data. My anchor point was Martin Fowler's description of it. You collect as much data as possible in its raw form, and then use the compute and storage of the platform to transform it for whatever needs it downstream.

I worked on data infrastructure at LinkedIn, where we ran a large Hadoop cluster. Features such as "people you may know" and "jobs you may be interested in" needed to crunch large amounts of data. That needed a framework like MapReduce, with compute and storage that scaled horizontally. That's where data lakes came from.

#### So how did you get from there to a lakehouse?

I was one of the earliest engineers on Uber's data platform, where we applied the tricks we'd learned at LinkedIn. We hit a wall. We had a data warehouse and a data lake, and we weren't happy with either, because we needed some of the warehouse's functionality on top of the lake. A data lake is pretty much a distributed file system or object storage with a bunch of files sitting on it.

So we started the project that became Apache Hudi. We called it a transactional data lake. The term lakehouse came a couple of years later, and the credit for that goes to Databricks. The idea was to keep the efficiency of horizontally scalable compute and storage, and introduce the transactional functionality that we had in warehouses.

#### And where does Onehouse come in?

We believe that's the technology foundation for all of our data going forward. When we started the company in 2021, not many agreed. Over the last three years, the cloud providers and the warehouses have come around to storing data in open formats that you can read and write from different engines.

In that world, deeply coupling storage to one compute engine makes no sense any more. Snowflake is really good at business intelligence workloads, but for data science you may be looking at a Spark platform, and there are new workloads emerging around AI. Data needs to be managed independently from whatever consumes it. We want to be the universal lakehouse that plugs into any query engine and works across clouds.

People typically start with one silo, like a warehouse, and put all their eggs in that basket. Three years down the line, they have a migration project on their hands. We want to turn that upside down, and say you start with your data.

### Open formats, layer by layer

#### What are the open formats in this space?

The lowest layer is cloud storage. On top of that you have file formats, which is where the data is actually stored. Parquet and ORC are the most prominent columnar ones.

On top of those you have table formats. Something has to group those files together into consistent snapshots, or give you a change log. That's a layer of metadata, and Hudi, Iceberg, and Delta Lake are the three prominent options. It takes a group of files in cloud storage and says, here is a table. That unlocks features like time travel queries, and concurrency control, so that two writers can write to the same table.

#### Are the three table formats much the same?

They do differ. With Hudi, we focused a lot on non-blocking concurrency control, and invested heavily in indexing, because we were optimising for incremental writes and reads. It's similar to how MySQL has different storage engines. You can organise the data differently for different kinds of workload.

#### And what sits above that?

The compute layer. Speaking purely about open source, Spark has taken the place of MapReduce as the general-purpose engine, and it's the mainstay for batch processing. Then you have specialised SQL query engines, such as Presto, Trino, and StarRocks. Their main goal is lightning-fast queries on top of data that's been produced by pipelines written in Spark or Flink.

What's happened in the last three years is that warehouses have started to open their SQL engines to these open formats. People used to prepare data on the lake and then copy it into a warehouse to serve it. A lot still do, but now you can use the warehouse as a query engine directly on the same copy of the data.

### Build it yourself, or not

#### Companies like LinkedIn and Uber build their own data platforms. How often do you have to convince people not to?

I was on the other side of that equation. We wanted control over our destiny, and people we could call to resolve issues quickly. Hudi powers some of the largest data lakes out there, and many of those are run by companies that can hire that team.

But for every company like that, there are probably five that can't. If you operate a data lakehouse, you're operating a very large-scale database, and you almost need database administrators to run it. And even if you have the people, it's not very differentiating work. If you're a retailer or a bank, moving data from Postgres or MySQL into a lakehouse isn't your moat.

We make it clear that if you can operate it on your own, you can. We believe in open compute services as well as open formats, and Hudi comes with tools such as one for ingestion. If you can't, Onehouse can step in.

#### When is Hudi on its own not enough?

Even with Hudi, you still have to assemble five or six open source projects really well to match what a proprietary vendor will sell you. You either buy something proprietary that's easy to use, or you hire and train a team, which probably takes six months to a year. There's no middle ground, and that's the gap we want to fill, so that you're on open foundations from day one.

The second part is optimisation. A lot of engineers are really good at SQL and at writing Spark or Flink jobs. But what executives want is to reduce the cost of their warehouse, and to achieve that, the tables have to be as well optimised as they would be in one. Warehouses hide all of that from you, and a lot of lakehouse users struggle with it.

So we launched a table optimiser. You keep your existing jobs and use us to optimise the tables. If we cluster the data once in that layer, you get the benefit across every query engine you use.

#### Do people bring their own services, or do you provide them?

We're a compute provider. People typically come to us with data sitting in relational databases, NoSQL, Kafka, or files in cloud storage, and they want to build a lakehouse out of it. We help them do that, and from there they can use Snowflake, Databricks, or whatever they want downstream.

### Making everything talk to each other

#### There are a lot of logos on your website. What was the engineering challenge in making them all work together?

It's taken time. It's been about eight years since we built that first transactional data lake, which was a controversial and not very well-liked idea. As the lakehouse became mainstream, most of those integrations happened organically.

There's one thing we felt we had to build. Even when the files were all in Parquet, people were creating lock-in points with the metadata layer on top. So we built a project called OneTable, which keeps one copy of the data and produces the metadata for all three table formats. It's now incubating at the Apache Software Foundation as [Apache XTable](https://xtable.apache.org), with broad support from across the industry. We never talk about interoperability in this industry. We talk about unifying around the current shiny thing, and then go to the next shiny thing.

#### So what does Onehouse itself provide?

Think of it as the bottom half of a database. We provide the storage management and optimisation, and the pipelines to move data in and transform it.

The other interesting part is catalogues. Each query engine has its own data catalogue, and it's very hard for the industry to agree on one. So we have a service that synchronises a table to several of them. The same single physical copy appears as a table in AWS Glue, Databricks Unity Catalog, Snowflake, or Google's catalogue. You can add a new query engine by enabling its catalogue.

You already pay for S3 and EC2 separately. Bundling storage and access together with one vendor is a kind of on-premises hangover.

### AI and what's next

#### No company is complete at the moment without jumping on AI. You've added something for vector embeddings. How does that work?

We already provide pipelines that move data from external systems and transform it into lakehouse tables. Now you can point at a field in your Postgres table and ask us to generate vector embeddings from it, by calling OpenAI or another external model, and we store them in the lakehouse.

We built it from observing people in open source. Once you're past the prototype and want to move to production, you have the full scale of your data to deal with, and the core challenges of managing it. Most companies also run several vector database instances. The lakehouse can be the central source of truth, and you move the embeddings you need downstream to serve them. We're not replacing vector databases.

#### What's next?

We want to bring unstructured data into the same kind of management that we built for structured data. There's also an open question about the end game for a lakehouse. Should it be a serving layer, or should it be a scalable storage and transformation layer, with specialist systems for serving?

On the product side, we have an opinionated take on how your data should be organised, and open is the only option. With the new funding, a lot of our effort over the next 12 to 18 months is on getting it adopted more widely.
