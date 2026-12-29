---
player_embed: 0afeef62-706d-410b-a294-8998d045bfba
categories:
  - tech
title: Automate any workload with Northflank
summary: >-
  I speak with Will Stewart, co-founder of Northflank, about workloads over
  infrastructure, running untrusted code safely, and starting out with game
  servers.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - Kubernetes
  - DevOps
  - Containers
  - Developer Experience
  - Startups
---

For this episode of the Tech Lounge, I spoke with Will Stewart, co-founder and CEO of [Northflank](https://northflank.com), a self-service developer platform for deploying apps, databases, and jobs. It's a busy space, and I had spotted some more unusual technical choices in Northflank's documentation that I wanted to ask about. We met in the press room at [Civo Navigate](https://www.civo.com/navigate/berlin/2024) in Berlin in September 2024, so listen out for the slamming doors. Shortly afterwards, Northflank [announced $22 million in funding](https://northflank.com/blog/northflank-raises-22m-to-make-kubernetes-work-for-your-developers-ship-workloads-not-infrastructure). Its experience of running untrusted code has since become a product of its own, with [microVM sandboxes](https://northflank.com/product/sandboxes) for AI agents. Two technical details have also changed. AWS now supports [nested virtualisation on some of its regular instances](https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-ec2-nested-virtualization-on-virtual), and Istio's sidecarless [ambient mode](https://istio.io/latest/blog/2024/ambient-reaches-ga/) is generally available. This episode is sponsored by [Tower](https://go.chrischinchilla.com/tower), a Git client for Mac and Windows. This is a condensed Q&A of our conversation.

### Workloads, not infrastructure

#### A self-service developer platform for apps, databases, and jobs is a fairly busy space. What makes Northflank different?

We speak in workloads rather than infrastructure. Instead of creating an EC2 group, a load balancer, and a Kubernetes cluster, we think about what the developer wants to do. They want a Postgres database, or Redis, or a preview environment for their Node.js or Go application.

Northflank is a post-commit platform. You push your code to GitHub, and we build it, deploy it, and help you release it through preview, staging, and production. Once it's in production, we help with logs, metrics, autoscaling, and disaster recovery. We happen to use Kubernetes as an operating system, but the end user doesn't really need to know it's in the background.

#### Do you have your own cloud, or are you deploying to other clouds?

Both work. You can deploy on our managed infrastructure and not worry about a cloud at all. Underneath, that's Google Cloud or Azure. We take larger clusters and put our secure runtime on top, so that we can safely divide up those resources between customers.

Or you can connect your own AWS, Google Cloud, or Azure account, and Northflank powers that. You get the data residency and security of your own account, with the automation on top. We're also announcing general availability of our Civo integration here at the event. You connect your Civo credentials, we manage the full life cycle of the cluster, and in under 10 minutes you have a production-ready platform.

#### Lots of companies say they focus on the developer experience. Where are you really different?

The proof's in the pudding. Every single feature we've added is available in a real-time UI, an API, a CLI, and through GitOps. If you're a platform engineer who wants to build something special for your team, you can use our APIs. Or you can have your engineers self-serve through the UI.

In the past, Cloud Foundry and Heroku were very successful platforms. Cloud Foundry was sort of defeated by Kubernetes, and Heroku sold too early and then stopped innovating. Some companies in this space are very effective at marketing, and then you ask where you can actually use the product. We came at it from a different angle, and spent five years building something with depth and breadth that you can start using in minutes.

We have teams deploying a thousand microservices on the platform, but we also have mothers deploying glucose monitors for their kids.

#### Tell me about the glucose monitors. Is that running on an edge device?

No, it's an open source tool, and Northflank is one of the recommended places to run it. The glucose monitor uploads its data, and there's a database and a front end to view it in a dashboard. To Northflank, that's one database and one microservice in a template. You click a button and deploy it, and it fits in our free tier.

#### Often the biggest competition is people doing it themselves. Why not use Kubernetes directly?

I agree completely. 99% of our competition is DIY, and that's what we tell investors too. There's no breakaway product yet, which is an opportunity for us.

People do it themselves because it's the only credible option they have. A platform has to do everything. If you need it to do 100 tasks and it doesn't do 15 of them, that's not good enough. So we work closely with customers to understand what they actually need, and if we don't meet it, we build those features quickly.

### Running untrusted code safely

#### You explicitly mention using Kata Containers by default. Why did you choose that?

One of the core principles of building a multi-tenant platform is security. A platform like ours runs untrusted user code, and you can't put that straight on top of Kubernetes clusters. One customer attacking another, or a noisy neighbour, is a recipe for disaster.

So we've had a secure runtime since we first released to production. At the time it was gVisor, a fantastic tool from Google. At one point we were seeing an impact on performance, and customers weren't happy with how their websites performed, so we evaluated what else was on offer. Kata Containers is a sort of abstraction of KVM on top of Kubernetes. We've been live with it for a couple of years now, deploying millions of pods, and it's very performant.

#### Did you hit any compatibility issues?

It depends on the cloud, so you end up with a feature matrix of secure runtime, performance, price, and availability. AWS only gives you nested virtualisation on its metal nodes, which are very expensive. If you wanted high availability, you'd have to spend 21 grand just to have three nodes. Not many people want to do that, so we support gVisor there.

Google Cloud only supports nested virtualisation on Intel. It has some fantastic AMD nodes, but you have to run gVisor on those. Azure supports it on all CPU types. We work through that matrix for our customers, and people who deploy to their own cloud account get the choice.

### Golden paths, and leaving them

#### You also have opinions on service meshes, such as Istio and Linkerd. Can people bring their own?

We have a golden path to production, which means sane defaults at every level of the stack. But we also have a pick and mix approach. You can use Northflank for everything post-commit, or just for builds, or just for deployment.

By default we use Istio, and expose as many of its features as possible through a high-level abstraction. Some customers say they don't like its performance, or they don't like Envoy. We happen to love Envoy, but it is very memory and CPU intensive, and we do pay the Istio tax. About 30% of our cluster resources are dedicated to the mesh. So we offer Linkerd for the customers who need it.

#### Then there's bringing your own logs, DNS, and secrets. Is there no golden path for those?

If you use Northflank by default, you add a card and get started, and you don't need to worry about any of that. We could scale to hundreds of thousands of users on that model. But you saw with Heroku that there's a capped outcome.

So when you need more control, you can have it. If you don't want personal information going to our logging backend, you can use your own. If you want to manage DNS and secrets in AWS, have at it. People are trying to build serious platforms, and they need a serious platform to do that on.

#### How hard is it to make all these services and open source projects work together?

It's taken a long time and a lot of hard work. Kubernetes has gone a long way to help us, because the cloud providers have had to move towards a standard for networking, storage, and compute.

The open source tools haven't been solved in the same way. That takes a lot of engineering, and speaking with customers to understand their use cases. We also make it harder for ourselves, because we have to expose everything consistently through the UI, API, CLI, GitOps, and templates.

#### What do templates add?

I'd call it infrastructure as data. People are focused on Terraform and on defining static environments, such as this cluster and that autoscaling group. We're saying that you should define your workloads and your CI/CD workflows, and the infrastructure is provisioned from that.

#### Some companies want to infer the infrastructure from your application code. Is that something you're considering?

I understand the principle, but I'm not sure the juice is worth the squeeze. If you can build good high-level abstractions for infrastructure problems, maybe you don't need an even higher one that means you lose all control. Engineers always love more control.

### Clouds, public and private

#### Can people run Northflank on their own infrastructure too?

Yes. We have customers who require us to run in their data centres, on OpenShift, on Rancher, and on bare metal. If it has a Kubernetes endpoint we can access, Northflank can install on top.

#### Civo talks about a shift from public to private cloud, especially in Europe. Do you see that?

There's a weird shift. People on private cloud are trying to move to public cloud, and people on public cloud are trying to move to private cloud. Then in some cases one company is trying to do both.

I don't like the term multi-cloud, because it could mean so many things. It could be a workload running on two clouds at once, or one cloud for disaster recovery, or two teams in the same organisation making different choices. A lot of enterprises have invested billions of dollars in their data centres, and they're not going to throw that away. Our goal is that if there's compute, you install Kubernetes on it, install Northflank on top, and have a consistent way to deploy to all of it.

### Pricing and beginnings

#### You have a free sandbox and then usage-based pricing. How does that work?

We used to call it a free tier, but calling it a developer sandbox piqued people's interest more. You can deploy a couple of services, databases, and jobs for free on our cloud, or connect a cluster of your own.

After that you get a bill at the end of the month for what you used. If you run on your own cloud account and spend $20 there, you pay us about $2. If you run on our infrastructure, we're about half the price of Heroku.

#### Why did you start Northflank in the first place?

Probably by accident. My co-founder and I met playing online games when we were 11. We had to deploy a load of game servers on Hetzner and OVH bare metal with our pocket money, and doing that with Bash scripts was a painful experience.

Then we went to university, learned how to code properly, and built a game server hosting platform on top of Rancher. When Mesos came out, we moved to that. It lost the orchestrator wars, but I'm still a huge fan.

We realised that if we could put a game server in a Docker container, we could do the same with a database, a microservice, a data workflow, or a preview environment. So we asked ourselves what we'd want if we were building another application and needed to get it to production, and put that in one platform.

#### Do you use your own service to play games now?

We've deployed a few Minecraft servers and some other game servers on it. Until recently, Kubernetes didn't work too well with UDP and dynamic port assignment, which Mesos was exceptional at, but that has changed.
