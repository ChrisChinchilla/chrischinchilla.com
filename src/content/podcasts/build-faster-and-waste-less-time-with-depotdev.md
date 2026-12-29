---
player_embed: f8337115-8f07-40f6-b5fc-ef9376eb2552
categories:
  - tech
title: Build faster and waste less time with Depot.dev
summary: >-
  I speak with Kyle Galbraith, co-founder of Depot, about speeding up Docker
  image builds and GitHub Actions, and why build performance deserves more
  attention.
publishDate: '2026-12-29T00:00:00.000Z'
youtubeId: tEsDEoOxagY
tags:
  - Containers
  - DevOps
  - Developer Experience
  - Startups
---

For this episode of the Tech Lounge, I spoke with Kyle Galbraith, co-founder and CEO of [Depot](https://depot.dev), which speeds up Docker image builds and GitHub Actions workflows. The conversation followed on from one I had with the team behind Docker Build Cloud, as I wanted to hear from others trying to fix slow container builds. We recorded it in late 2024, and Depot has grown since. It raised [a $10 million Series A](https://depot.dev/blog/depot-raises-series-a) in March 2026, and two weeks later released [Depot CI](https://depot.dev/changelog/2026-03-24-depot-ci-now-available), its own engine for running existing GitHub Actions workflows. The macOS runners Kyle mentions as upcoming are [now available](https://depot.dev/blog/mac-github-actions-runners). This episode is also available as [video](https://www.youtube.com/watch?v=tEsDEoOxagY), which includes a demo. This episode is sponsored by [Manning](https://go.chrischinchilla.com/manning), publisher of technical books. This is a condensed Q&A of our conversation.

### What Depot does

#### Depot seems to be one of a handful of tools arguing that building containers isn't quite as fast as we were promised. Is that a fair summary?

That's a good summary of where we started. We began Depot in 2022, when my co-founder Jacob and I were working as platform and DevOps engineers. We were sick and tired of slow Docker image builds inside CI providers like GitHub Actions and CircleCI.

We had this idea of taking BuildKit, the same engine that's behind Docker, putting it on cloud VMs, and attaching EBS volumes to the builders. Our hypothesis was that we'd make our own builds twice as fast. That original prototype made them five times faster, just from persisting the layer cache and sharing it across builds.

Since then, we've expanded Depot into a more general build acceleration platform. We make Docker image builds up to 40 times faster, and we have GitHub Actions runners that make jobs up to 10 times faster.

#### So you're not trying to become a platform as a service?

No. To put it plainly, we don't have any intention of ever running people's containers. We want to build and accelerate them, and then focus on build acceleration in a general sense.

You can use the Depot GitHub Actions runners, or you can use `depot build`, which is a drop-in replacement for `docker build`.

#### How did it go from solving your own problem to being a company?

The honest answer is that we didn't originally have any intention of starting a company. We set out to solve our own problem, and surprised ourselves with how much faster we made our builds. That started the idea that we should check whether other people had this problem too.

We built a prototype and had 10 beta users within the first couple of weeks. That's when it hit us that this was a real problem, and not something only we were experiencing.

Our entire roadmap is fuelled by the ideas and problems of our own users. Nothing in it is dreamt up, and that keeps us true to our roots of building something that makes developers' lives easier.

#### You've taken funding. Has that disrupted the roadmap at all?

No. We were in Y Combinator's Winter 2023 batch, which we did from here in Europe, and more recently we raised some money from Felicis. Neither has changed that approach.

### How it works

#### How do you make builds that much faster? Is it all magic?

We're always very open about how we do this. For container image builds, we run our own version of BuildKit, optimised for the way Depot works. That hooks into an orchestration system we built over the top of AWS, and that we recently rebuilt over the top of Fly.io for our partnership with them.

The third component is the cache storage. For Docker image builds, we use a Ceph storage cluster, because it was significantly faster than EBS. For the GitHub Actions cache, we use blob storage, and we wrote our own proxy that sends GitHub Actions cache requests to our cache architecture.

#### You showed me a benchmark that builds a Node.js app for Intel and Arm. Why does that make such a difference?

To build a multi-platform image with Docker out of the box inside GitHub Actions, you need QEMU to emulate the other architecture. With Depot you don't, because we build on native CPUs in parallel.

The benchmark runs four jobs side by side. There's plain Docker on a GitHub runner, Docker on a Depot runner, Depot on a GitHub runner, and Depot on a Depot runner. That lets you compare what each part contributes.

#### Can people see what's happening inside a build?

Yes. In the Depot dashboard you can see how much of a build was cached, the cache hit rate over the last 30 builds, and how long builds take.

You can also go into the individual steps. If a step ran instead of coming from the cache, we show you why. Often it's because the step before it changed. When a parent layer has to be recomputed, the child does too. You can look at the Dockerfile and the build context as well.

#### Does it work with Docker Desktop?

Yes. Our command line interface has a command, `depot configure-docker`, that points `docker build` and `docker buildx build` at Depot. You can then see some of those results inside Docker Desktop.

### Compared to the alternatives

#### This conversation started from an interview I did about Docker Build Cloud. How do you compare?

Depot predates Docker Build Cloud. I'd say that Docker Build Cloud is effectively the version zero of Depot.

We don't have any public comparisons today, but we find we're quite a bit faster. We also have more regions, we support self-hosting, and everything is centralised in Depot instead of in Docker Desktop.

#### Often the biggest competitor is people doing it themselves. How do you justify the cost?

First and foremost, with Depot you don't have to manage any of the infrastructure. You don't have to look after the VMs, keep them up to date, or babysit them when they go down. That's entirely our job.

Then there are benefits you don't get if you run your own BuildKit builders, such as shared layer caching across builds. We can also do things that don't make sense when you're only solving the problem for yourself. The Ceph cluster is a perfect example. You wouldn't usually go and do that to speed up one company's Docker builds, but we can, and you get 10 times the throughput of EBS.

#### Are you only building containers at the moment?

No, Depot consists of three products. There's Docker image build acceleration, and there are the GitHub Actions runners, which have faster caching and faster compute. The third is the Depot build API, which lets you build Docker images programmatically without managing any infrastructure.

#### Could you add other build targets in the future, such as packages, WASM, or Nix?

The way I think about it is that there's Depot the build acceleration platform, and everything we have today is an input into it. Docker is a build tool we accelerate. GitHub Actions is a CI provider we accelerate. That realm of inputs is almost infinite for us.

### Why builds are still slow

#### Container building has had a lot of innovation, but other kinds of build still feel old school. Why?

There's a lot of room for improvement. If you look back 10 or 15 years, just getting to a CI provider was a major milestone. At least developers weren't building and pushing code from their laptops any more. We're in a significantly better place than we were.

What we're starting to realise is that CI providers and build tools solve for a different abstraction layer. They give you a bare-bones Linux VM and make you, the developer, say how you want to build. That model has fundamental constraints. You don't always have the resources, the platforms, or the storage you need, and all of that affects build performance. Our take is that we can make build performance a top-level entity.

#### Has anything surprised you in what people send to be built?

Before Depot, very few people understood what was in their build context, meaning what gets included in their Docker image build. With Depot, that becomes abundantly clear, because we show it to you.

People find they're including their `node_modules` when they run `pnpm install` inside the Dockerfile anyway. Or they're including their entire Git directory, which can be massive. They discover these little nuggets and realise that their image could be 10 gigabytes smaller.

#### There used to be Slim.AI, which showed you what you could remove from an image. Is that an area you'd move into?

Kyle Quest from DockerSlim is adding a way to have images built with Depot and then passed into DockerSlim. Their approach was to slim down an image by running the container after it was built. What we'd like to do is figure out how to minimise what's in the container during the build.

#### What about software supply chain security?

We're really interested in partnering with other companies in that space. We're in the middle of the build, so we can generate any number of SBOMs and ship them anywhere you want. I think there will be better tools in the future for doing useful things with those SBOMs.

### Trying it out and what's next

#### There's a seven-day trial instead of a free tier. Is that down to the infrastructure costs?

It's tricky when you're in a CI-adjacent space. You have to be very mindful of crypto miners and other kinds of abuse that ruin it for everybody else.

#### What's next on the roadmap that you can talk about?

We just shipped GPU-enabled container builds and GitHub Actions runners under our managed offering, and we're working on Mac runners for GitHub Actions. We're also working on a new runner type to replace our current generation that's going to be significantly faster.

Our goal is to get to a point where all builds are near instant. We make Docker image builds up to 40 times faster today, and we want to do the same for GitHub Actions jobs in general.
