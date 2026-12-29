---
player_embed: 3cbd5f27-71ca-4079-8a01-8f6ffb433680
categories:
  - tech
title: Connecting all the things with Avery Pennarun of Tailscale
summary: >-
  I speak with Avery Pennarun, CEO and co-founder of Tailscale, about fixing
  what the internet lost, getting through hostile networks, making money from
  open source, and why a boring roadmap is a good one.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - VPN
  - Security
  - Open Source
  - Startups
youtubeId: XRn2ALp3e3A
---

For this episode of the Tech Lounge, I spoke with Avery Pennarun, CEO and co-founder of [Tailscale](https://tailscale.com), at Web Summit in Lisbon. I use Tailscale to connect my remote machines, and when I finally tried it, I wished I'd found it years earlier. This episode is also available as [video](https://www.youtube.com/watch?v=XRn2ALp3e3A). It's sponsored by [Setapp](https://go.chrischinchilla.com/setapp), a subscription for Mac and iOS apps. This is a condensed Q&A of our conversation.

### What Tailscale is

#### How would you describe Tailscale in 30 seconds?

I have a few different versions, and none of them is quite right. Some people call it a VPN. The usual response is "I don't know if I want a VPN", but if you have a VPN, or you need one, you'd probably prefer Tailscale. It's also a mesh network. And I've been experimenting with a new mission statement, which isn't locked in yet, where we call it [the new internet](https://tailscale.com/blog/new-internet), a layer that should run on every device everywhere. It's lofty.

#### When people think of a VPN, they often think of something like ExpressVPN. How is this different?

As a networking nerd, the term VPN literally just means something that operates at layer three. What else operates at layer three? The internet. The reason you have to do all these contortions to run services on your home network and then reach them from elsewhere is that the internet has been failing us.

In the 1990s, I was working on dial-up ISPs, and it was a different world. Every computer on the internet had a fixed IP address, and you could get from any machine to any other machine by connecting to its address. Now everybody's address changes, and it belongs to the interface you're plugged into, not the machine.

Tailscale brings back a world where every device you should have access to has its own fixed address. We have encryption, so we know for sure who's trying to contact you, and it doesn't care about firewalls and NATs. We deal with those so you can ignore the problem.

### Opposite of internet scale

#### How did the project start?

My co-founders, David Crawshaw and David Carney, and I started the company in 2019. We didn't know exactly what we wanted to do, but the name came first. What if you built the opposite of internet scale? Everybody was building hyper-scalable, complicated things. What about people who just want to launch an internal dashboard for their team? Why is that so hard? It turns out those people exist everywhere, including inside the companies that serve billions of users.

Then a friend who was CEO of a bank in Canada contacted me with a networking problem. They needed to connect to legacy production systems that didn't support two-factor authentication, which left them open to phishing. I said, "You probably just need a VPN that ties into your identity system. Let me find one for you, and then I'll go on my way." I looked, and there was no good system that worked that way, so we built it.

Then my co-founder dared me. He said, "You know a lot about mesh networks, and you never got to do what you wanted at your last job. Why don't we make this into a mesh network?" So we spent several months turning the thing we'd just built into a mesh, and it worked.

#### You make it sound simple. How hard was it really?

It was pretty hard, but it's the culmination of my whole career of failing to do this. In my first startup, which I began from my university dorm room, we built Linux appliances for small businesses. They needed a VPN, and I made one that joined up five offices over ISDN in a mini mesh. It had lots of bugs, and I learned a lot. Later I wrote [sshuttle](https://github.com/sshuttle/sshuttle), which turns an SSH connection into a VPN. That was popular with everyone except IT teams, whose restrictions it was made to get around. Some of those IT teams are now Tailscale customers.

Then I worked on Wi-Fi at Google Fiber. About 99% of the work of making a Wi-Fi router is convincing the Wi-Fi chip not to crash, which leaves you 1% of your time for the mesh. So the subtext of my co-founder's dare was: what if you spent all your time on the mesh part? That's a heck of a lot easier. There's a Hacker News-style joke that someone could do this in a weekend. It's true. We made the first version in a weekend, and we've spent the last six and a half years debugging it.

### Getting through hostile networks

#### Hotels and airports often block VPNs. How does Tailscale still connect?

We try a lot of different things simultaneously, then send packets over whichever path works. The most reliable path is also the slowest. It looks like an HTTPS session to one of our relay servers, which we call DERP. It's hard to block HTTPS without accidentally blocking a lot of other things, so mostly people don't. But you don't want to carry network traffic over HTTPS if you can avoid it, so we layer faster methods on top.

#### Should companies be able to block it?

I consider it a lost cause to stop people sending information out at the network layer, because it's all encrypted now. If you allow Google Docs, people can upload things to Google Docs. High school kids worked out they could use its chat feature instead of doing their homework.

If you don't want Tailscale, don't try to block it on the network, because you won't block every VPN in the world. Control what people can install on the laptop. We do make Tailscale traffic easy to detect, because the packets have known signatures. You can find out which laptop is using it and go and ask that employee what they're up to. That's about the level of security that's truly achievable.

### Building for every platform

#### Your clients behave well on every platform. How much work is that?

To be honest, it's quite annoying, and it makes Tailscale a harder code base to work on than a typical SaaS app. People are tempted to use one gigantic platform and make the app look the same everywhere, but it's surprising how little time that saves. Most of our work is integrating with each platform's network layer, which is a huge pain in the neck, especially DNS. We have a blog post called "The Sisyphean Task Of DNS Client Config on Linux".

The ideal networking product has no user interface. But people have asked for more over time, and the macOS version now has an actual window, in beta, instead of just a menu bar item.

### Open source and making money

#### How much of Tailscale is open source?

Our rule of thumb is that if your operating system is open source, then the GUI is open source. The code shared across all the platforms is in Go and is fully open source. You can also run Tailscale as a library inside your own app, and a growing number of apps quietly do that.

Our control server is commercial, but there's a free, compatible one called [Headscale](https://github.com/juanfont/headscale), and we hired one of its main developers. So depending on how you draw the lines, we're open source or open core.

#### Where do you make money?

I wrote [a blog post about how our free plan stays free](https://tailscale.com/blog/free-plan). The short answer is from companies that want to pay for very specific things. Our seed investors, Heavybit, were clear about pricing. Consumers are free, engineers are mostly free, and then on an increasing scale people pay for control and auditability.

My favourite analogy is Google Docs. You can share documents with individuals for free, but if you want to control who can share what outside your organisation, your IT team pays for it, and they're not mad about that. A traditional VPN gets you into the network, and then you have access to everything. With Tailscale, every connection is checked against access controls.

#### Does my data go through you?

We have a centralised control plane and a distributed data plane. Companies want control, and if you want control, you have to centralise it. It's a small amount of data in one place. But you don't want bottlenecks on the data itself. Most VPNs have it backwards and send everything through a single point. Tailscale is a mesh that tries very hard not to forward traffic through us. Sometimes your firewall is so messed up that you need one of our relays, but we never see the decrypted traffic.

### AI and a boring roadmap

#### You're speaking here about AI and security. What are you hearing?

Every CISO has an unticked checkbox that says "do something about AI security", because the CEO or CTO has a different one that says "get the whole company to use AI more". They can't say no, so it's a ticking time bomb.

A lot of AI companies already use Tailscale. We were there when some of them started, and people move between those companies a lot. They arrive at a new startup, ask what's wrong with the network, and bring Tailscale with them. If you need to connect an LLM to a data source on your network, in a SaaS product, or in the cloud, we're an easy way to do it. And once we're in the path, you can have the control and auditability that CISOs want. The logging happens on your own nodes, so we never see it.

#### What's next?

My favourite thing about the Tailscale roadmap is that it's extremely boring. We just launched five things in five days, and I'd describe them all as making the product better. There's [a new way to route traffic](https://tailscale.com/blog/peer-relays-beta) when direct connections are blocked, and one node can now advertise 10 different services under 10 different names. If I described those in the abstract, nobody would think they needed them, but people who use Tailscale feel an itch go away. The internet doesn't need more features to become more popular. It needs to work better and better.

#### Investors usually push for constant new features. How do you avoid that?

We're certainly lucky, and I've been honest with every investor. We're not planning to launch five more product lines or spend the money as fast as we can. We plan to spend it in a reasonable, Canadian-style way, improving the product that exists and getting it to more people. My board has started calling me "big C Canadian, small c capitalist".

Making the network work correctly is an absolutely gigantic market, and we're only scratching the surface. Even free users who email our support team get an answer, which is a tough promise to make. We can do it because we've refined the product to the point where most people don't need to email us. It's not bragging. It's Canadian to say true things.
