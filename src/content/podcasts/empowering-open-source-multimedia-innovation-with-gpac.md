---
player_embed: bdd25790-c1c7-4d33-b501-48f17e17a804
categories:
  - tech
title: Empowering open source multimedia innovation with GPAC
summary: >-
  I speak with Romain Bouqueau of Motion Spell about GPAC, the open source
  multimedia framework behind Netflix's video packaging, and how to make a
  20-year-old project sustainable.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - Open Source
  - Video
  - Streaming
---

For this episode of the Tech Lounge, I spoke with Romain Bouqueau, founder of [Motion Spell](https://motionspell.com) and a long-time developer of [GPAC](https://gpac.io), an open source multimedia framework. It's one of those tools you may never have heard of but have probably used without realising, as it helps to package video for Netflix, among others. I encode a lot of video myself, so I wanted to know how the pieces fit together, and how you build a business on top of them. We recorded this in 2025, just after FOSDEM. This episode is sponsored by [Simple Screenshot](https://go.chrischinchilla.com/simple-screenshot), a replacement for the built-in macOS screenshot tool. This is a condensed Q&A of our conversation.

### What GPAC is

#### Where does GPAC come from?

GPAC is a multimedia framework that's been around for more than 20 years. It's rooted in MPEG-4, a set of standards that was the open competitor to Flash, so it was about interactivity and more than just a 2D TV screen. It started at a startup in New York City around 2000. Then the dot-com bubble burst, the founder came back to France, and it became open source within a university.

We gathered users from startups, standardisation, academia, and video enthusiasts who wanted to process and replay their videos with the newest possible standards. Some of those people went on to start new companies, and we were getting messages from people at all kinds of businesses.

Around 12 years ago, I decided to build a business around commercialising GPAC. We had so much expertise, and we saw so many companies building things around it. Being based mainly around a university wasn't a good structure for that.

#### When did you know it was working?

I think the high point was when Netflix agreed to a [press release with us](https://gpac.io/2022/11/08/press-release-motion-spell-deploys-gpac-open-source-software-with-netflix/) explaining that we were doing all the packaging for them. That's for the content they distribute, but also on the production side, and for the previews that journalists see.

There are so many projects like us. We're a middle-sized project with quite a sane community of people who know each other. The bad side is that at this scale, it's sometimes difficult to make open source sustainable, and to show people that you have the size and legitimacy for them to choose you over bigger projects.

#### There are a lot of terms in this space. What are MPEG, GPAC, and GStreamer, and how do they relate?

MPEG is a group within ISO, which makes international standards. It's a group of people around motion pictures who define how you compress and code text, audio, video, and metadata, and how those relate to each other. When you use a web browser, you're using hypermedia, where different types of media link together to create an interactive experience. Those are the kinds of things that MPEG standardises.

Then there are people who implement the standards. GPAC is one of them. We started with MPEG-4 and extended to MPEG-H and others that the industry relies on. We're also active in standardisation and R&D, thanks to our academic side. GStreamer is another open source project. Both are programs that other people can look at, modify, and reuse for free, as long as they abide by the licence.

### Codecs, patents, and batteries

#### How does an open source project deal with codecs that aren't open?

When you distribute source code, it's generally considered OK. The moment you distribute the software in binary form, or someone executes it, is when you need to get the rights. That's why it's so complex. There are exemptions for some uses, such as personal use or use only on the web. Elsewhere, people pay for distributing content, encoding it, playing it back, or only for chips.

Innovation is a difficult business. Some people make things progress with open standards that are royalty-free, such as the Alliance for Open Media with AV1, or Opus for audio. Then there are companies that invest heavily in research, patent what they create, and expect to make money from it. It's a real problem to find the right business model, but it's super important for progress.

#### What decides whether a codec succeeds?

Until recently, people thought you needed hardware acceleration on the end device. Otherwise, you'd play an hour or two of video on your smartphone, and the battery would be drained. But you don't have infinite space on a chip, so chip makers had to make difficult decisions about which codecs to support.

Then an engineer at Meta, who I got to know when he was at Netflix, measured the power consumption of a highly optimised software decoder from the VideoLAN community, the people behind VLC. It turned out that decoding was only a tiny proportion of the battery drain compared to keeping your display on. You could play for hours. If it's 15 hours with hardware or nine with software, people are pretty OK with that.

That disrupts the whole chain of value. Hardware is rigid, and a bug in it is hard to fix. With software, you can deploy fast and update. It changes completely how quickly a codec can spread.

### Using GPAC, and paying for it

#### How does a company adopt GPAC?

It's open source, so it's easy to start. You use it from the command line, and there's no registration and no telemetry at all. That's even a problem for us, because all we have is analytics on the website. We also have a WebAssembly version now, so people can try it without installing anything.

There are two types of users. The first are power users and developers, who look for a solution to their video problem, find us, and see if it works. The second are big companies, where a manager has seen a reference such as Netflix and says, "We should evaluate this."

Past a certain point, they need experts. Companies often start with a market leader, then build their own customisation, and then discover that maintaining your own implementation is far more expensive than using open source. There's also a real problem with keeping talent. You can't keep people in a company for 20 years, because they want to do AI, or video games, or take a sabbatical.

#### So what does Motion Spell do?

Mostly professional services. We're also the exclusive licensor of GPAC. It's open source, but we control the IP, so we can provide commercial licences to companies.

I don't want to restrain the creativity of the people using it. If I go away, if Motion Spell goes away, and even if all the GPAC contributors go away, I want people to be able to continue to use it and experiment with it. But I have a problem with companies that use it extensively and don't contribute back, which is what they call the free rider problem.

#### Do those companies have to buy a licence?

Not necessarily. But most of the time, because of the legal complexities, it's just easier to have a proprietary licence. And as big as they are, they need someone to train them, or to take on the maintenance. Netflix had its own implementation before GPAC, and the cost of maintaining it at a Silicon Valley company was just too high.

#### Open source idealism against paying people's wages is a recurring topic. Where do you stand?

Open source isn't a communist thing done by idealists who don't want you to pay. It's really the contrary. It's the most libertarian, chaotic approach you can see. Someone has a problem, decides to solve it, and puts it on a website, and whoever wants to follow does. There's fierce competition between projects, and between people inside a project.

To keep it sane, you need a sustainable environment, with friendly people who have the freedom to do what they love, because that's what they're best at. Remember the security problems with OpenSSL, which so much depended on and so few people maintained.

### What's next

#### What's next for Motion Spell?

Continuing to establish open source as a viable option. Companies need to ask where the core of their business is. For Netflix, packaging wasn't the differentiator. The content is. So everything we do for them becomes open source immediately.

There's also a difference between open source handled by a community and open source created by a company. The day the company cuts the funding, there's a problem. That's why I keep saying sustainable. I'd like us to be the part of the video infrastructure that companies can rely on, where they pay a fee, a bunch of people take care of it, and they can focus on their job.

#### What's the next trend in video and audio streaming?

It's going to be counterintuitive, because people would have bet on it a couple of years ago, but for me it's everything that's more than traditional 2D TV. Genius Sports, one of GPAC's sponsors, provides data around sports, and I think people want that. Sometimes you're watching something, you see something you like, and you'd like to buy it.

Every platform has an ad-based tier these days, and they make a lot of money from it. They could make much more with advertising that's better integrated, and then show less of it. I'm not against advertising. The problem is the format, when it happens, who it targets, and most of all that it's used to track you, even when you didn't consent. We can do better. You don't need to spy on people.
