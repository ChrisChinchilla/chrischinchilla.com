---
player_embed: 4b2b477b-bdb6-4a8a-8da4-a0ffd72ffe0d
categories:
  - tech
title: Container management and security with Platform9 and Root
summary: >-
  I speak with Madhura Maskasky of Platform9 about moving from VMware to a
  private cloud, and John Amaral of Root about patching containers without
  changing your images.
publishDate: '2026-12-29T00:00:00.000Z'
youtubeId: zWpJjieZOMg
tags:
  - Containers
  - Kubernetes
  - Virtualisation
  - Security
---

This episode of the Tech Lounge squashes two container-related interviews into one. First, I spoke with Madhura Maskasky, co-founder of [Platform9](https://platform9.com), about private clouds and what happens when people want to leave VMware. Then I spoke with John Amaral, co-founder of [Root](https://www.root.io), which patches vulnerabilities in container images. You may know Root under its old name, as John joined me before [to talk about Slim.AI](/podcast/creating-production-ready-containers-with-john-amaral-of-slimai). We recorded these in 2025, and [Aikido has since bought Root](https://www.bankinfosecurity.com/aikido-buys-root-for-70m-to-automate-open-source-patching-a-32118). This episode is also available as [video](https://www.youtube.com/watch?v=zWpJjieZOMg). This episode is sponsored by [Raycast](https://go.chrischinchilla.com/raycast), the launcher I've used almost since it began, and [Setapp](https://go.chrischinchilla.com/setapp), a subscription service for Mac and iOS apps. This is a condensed Q&A of our conversations.

### Platform9: private clouds after VMware

#### Platform9 has been around this space for a while. How did it start?

**Madhura:** We founded it in late 2013 and early 2014. Between us, my co-founders and I had spent almost three decades at VMware. Our goal was to create an alternative for private clouds, similar to what VMware has offered for years, but built with the best open source technology.

The second aspect was to give private clouds the same agility as public clouds. We host the management software in the cloud, but you still run your service on premises. You don't have to worry about managing the software that runs your cloud, but you get the benefit of running your own hardware in your own data centre.

#### If you come from the open source world, you may have heard of VMware without knowing what it does. What do people use it for?

**Madhura:** The word VMware became almost synonymous with virtual machines, because it was the pioneer. Its core technology is a hypervisor called ESXi, which let enterprises turn their physical servers into virtualised environments. Then it built a management platform on top, with features such as live migration, fault tolerance, and high availability. Enterprises still use it to run large private clouds, so the equivalent of what you do in the public cloud, but in your own data centres.

#### Why do people want to move away?

**Madhura:** Before Broadcom acquired VMware, it was mainly to reduce costs, or to manage infrastructure in a more cloud-native way. VMware's APIs and constructs come from before that era, so you didn't necessarily have the best self-service experience or the best APIs for automation.

Since the acquisition, the main thing is the price increase. Three to four times has been talked about publicly, and sometimes up to almost 10 times. There's also a trust factor. Some enterprises fear that this will be a pattern with every renewal. With that kind of increase, a private cloud is no longer significantly more cost-effective than a public one, unless you go to another vendor.

#### Why does someone need a private cloud at all?

**Madhura:** The first reason is trust and compliance. Public clouds have done very well with that, but some environments need to be completely isolated from the network, and some enterprises don't want to do business with a particular provider for competitive reasons.

The second is cost. At scale, it's still significantly cheaper to run your infrastructure in a private cloud, and GPUs will bring that into focus, because they're so expensive.

The third is more of a vision for the future. If all of the world's infrastructure runs in three large public clouds, you get a very homogenised stack. Lots of companies build great storage hardware, for example, and that innovation goes away if the cloud provider chooses the storage for you.

#### Does it suit everybody?

**Madhura:** Not really. When we started, we ran some of our own infrastructure in the public cloud, even though we were a private cloud company. It made the most business sense. The risk is that you continue to grow and don't revisit that strategy, and that often comes back to bite organisations.

#### What does best-of-breed open source mean in practice?

**Madhura:** Our flagship product is Private Cloud Director. KVM is the hypervisor at its core, and we use some key components of OpenStack, such as Cinder for storage and parts of Neutron for networking. A benefit of OpenStack is that it created a standard, so any storage vendor that supports Cinder can integrate with us easily. We also use Prometheus and Grafana for monitoring, and Terraform for automation.

We built the cluster management layer ourselves. That includes high availability, and automatically moving machines around behind the scenes to get the best use out of the whole cluster.

#### Kubernetes can manage virtual machines too. Why not use that?

**Madhura:** There's a component called KubeVirt, and we ran it internally to evaluate it. We decided not to go that route, mainly because a lot of cloud-native constructs are still very foreign to the administrators who run virtual machines at large scale. When you're changing platform, you want to minimise your risk, and a familiar experience helps. The KubeVirt ecosystem was also still limited in what it could provide.

#### How do you make a migration less painful?

**Madhura:** Migrations are mostly done as large professional services exercises, where you hire an army of engineers to move a few virtual machines at a time. It's expensive, you don't know how long it'll take, and it can go on for months or years.

We built an open source tool called [vJailbreak](https://platform9.github.io/vjailbreak) to automate it. We take a vSphere cluster one physical server at a time and dehydrate it. We bring your storage and networking configuration over, rehydrate that same server on Private Cloud Director, and then move the virtual machines a few hundred at a time. Not even an IP address changes. We track the content as it changes, so you can keep running in production, with a short pause at the end.

#### Did anything turn out to be harder than you expected?

**Madhura:** Raw device mappings definitely stumped our team. It's a certain way that VMware gives virtual machines direct access to disks, and we had to build an equivalent. These are all bespoke clouds, and enterprises use features that may not be among the 10 most popular, so it's always a work in progress.

#### What's next, and where does the name come from?

**Madhura:** VMware migration will stay in focus for maybe the next two to three years. Beyond that, we want to be the best place to run something equivalent to a public cloud on infrastructure of your choice, including GPUs. We're adding more services on top, such as databases, object storage, and load balancers. There's also a free community edition, if you want to try it on a single machine or in your home lab.

As for the name, we're huge Harry Potter fans, and it comes from Platform 9¾. If you don't know what that spot means, it's just another spot in the train station. For those who do, it's a portal into a magical world.

### Root: patching what you already have

#### What does Root do?

**John:** We automate vulnerability remediation. Our platform connects to your registry, looks at your container images, and assesses the vulnerabilities in their packages. Then we apply a patching plan that replaces the vulnerable packages with patched ones, and produce a new image where all those changes live in one layer. The other layers stay the same.

Behind the scenes, we have AI agents and a very capable research team that create the patches. Often, they find a fix in a later version of a library and backport it.

#### I last met you as Slim. Why the name change?

**John:** We used to remove things from containers that weren't being used, and the Slim name was great for a company that slimmed things. Our users' real goal was to get vulnerabilities out of their images, and we found a better way to do that. It wasn't a 180-degree turn. It was more of a 45-degree course correction. We've always been good at pulling container images apart and putting them back together, so we could reuse a lot of that.

#### There's a lot of competition. What do you do differently?

**John:** Most of the money in this market goes on detection, so you get long lists of vulnerabilities, but removing them has lagged behind.

One approach to removing them is slimming, which we know well. It's really hard to tell what should be in a container, so there's a lot of break and fix, and a lot of testing. Another is what companies such as Chainguard do, which is to build images with no known vulnerabilities on their own Linux distribution. That can work, but it's a heavy lift for your engineering teams to change all their base images.

Our approach is to let you use the containers you know. We surgically patch the things that have vulnerabilities, with the smallest possible change to the code. If you're on Debian, Ubuntu, or Alpine, you can stay there, and there's no work for your developers.

#### The sceptic might say you should just contribute these patches upstream.

**John:** Everything we do is transparent, and the patches are in a public hub. Often, though, the author has already made a fix. It's just not in the version you're using. To them, it's a solved problem. But you depend on the older version, and upgrading is painful because it breaks things. We help organisations to stay secure in the meantime.

If we're confident that you can move to the proper upstream version, we prefer to do that upgrade and not use our patch. That's extremely non-trivial to work out, but I'm hopeful that AI will help us to get better at judging whether code is compatible.

#### AI tools make things up, and that's risky with security. What guardrails do you have?

**John:** AI augments human beings. These machines can do a lot of work and do it pretty well, but you need to set things up so that it's obvious when they've made a mistake. We do that with tests, especially those that the library's own author wrote. And no code ships to our customers unless humans have reviewed and approved it.

#### What trends did you see at KubeCon?

**John:** The first is moving away from a mindset of detecting and counting vulnerabilities, towards automating security work around containers. Shift left is kind of waning, in my opinion. Developers need to focus on building things, and they don't like these security tasks.

The second is pressure from all sides to prove security through outcomes. Standards such as PCI DSS 4 have more teeth, and that kind of mandate drives behaviour.

The undercurrent is AI. People are reaching levels of productivity never seen before, but a lot of the code that AI emits mimics code that already existed, and it doesn't know whether that code is risky. The answer isn't going to be to have developers review every line.

#### What would you like to be able to show in a year?

**John:** I'd love it to be as simple as connecting us to your registry and no longer thinking about curating golden images, because we can do that for you on the images you already have.
