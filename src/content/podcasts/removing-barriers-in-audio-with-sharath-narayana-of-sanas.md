---
player_embed: 3d591348-6f3e-43d2-8fcb-11d4659aaaf6
categories:
  - tech
title: Removing barriers in audio with Sharath Narayana of Sanas
summary: >-
  I speak with Sharath Narayana, co-founder and CEO of Sanas, about breaking
  speech down into sounds instead of text, changing accents without losing the
  speaker's voice, and why running on-device matters for cost and reach.
publishDate: '2026-12-23T00:00:00.000Z'
tags:
  - AI
  - Speech
  - Audio
  - Startups
---

For this episode of the Tech Lounge, I spoke with Sharath Narayana, co-founder and CEO of [Sanas](https://www.sanas.ai), which builds speech AI that tackles the barriers of accents, languages and noise. There are a lot of AI tools for understanding speech and audio these days, but Sanas didn't jump on the bandwagon in the past few years. It dates back to 2020, which is a relatively long time in tech startup land. This episode was sponsored by [FlexClip](https://go.chrischinchilla.com/flexclip), an AI-powered platform for audio and video editing, image generation and more. This is a condensed Q&A of our conversation.

### From April Fools' joke to company

#### How did Sanas begin?

It started as an April Fools' joke, incorporated on 1 April 2020. My three co-founders, Max, Shawn and Andrés, were students at Stanford, all aged between 18 and 20. One of their closest friends took a year out, went home to Nicaragua and got a technical support job in a call centre. The friend was let go within 30 days, not for a lack of computer knowledge, but because of how they sounded. That stuck with the three of them, so they decided that if they ever started a company, it should have something to do with spoken sound. They liked the name Sanas, which is a palindrome, incorporated it, and more or less forgot about it.

Six or seven months later, Shawn, the youngest, said there was another way to break down speech, and that got all three excited again. In early 2021 they went to the Stanford speech lab, where a professor helped them work out how to prove the idea and introduced them to their first investors.

#### How did you get involved?

They put up a one-page website with a tagline and a contact form. I came across it, I don't remember how, and wrote to them. Shawn tells me I'm the only person who ever did. I was the founder of Observe.AI at the time and lived in Palo Alto, so we met, and I fell in love with the team and the mission of bringing people closer by removing the miscommunication and discrimination that happens because of speech. I put in a cheque, and we started hanging out at weekends. As I was leaving Observe.AI towards the end of 2021, I asked if they wanted to play around with this or build a real company. They said they didn't know how to do that, and that was something I could contribute.

#### What problem did you set out to solve?

The most human problem there is, which is for people to be understood by one another. I split it into two. When people speak the same language, what stops them from understanding each other? It could be dialect, or how fast they speak. It's also noise. If I call my mum from the car, there's road noise, the air conditioning next to my phone, my son yelling and my wife talking to someone else. Then there's when people speak different languages, which is a whole other ball game. Each of those became an algorithm we built, and I think around a million people use Sanas today.

### How it works

#### What makes your approach different from other speech tools?

Most transcription companies do speech-to-text, and most of the companies on the AI agent bandwagon do text-to-speech. We don't convert speech to an intermediate format. We go from speech to speech by breaking it down into phonetic sounds. The first phonetic sound in your name, Chris, is "K". At that level there's no language, and it's the most natural form of how you pronounce a word. It also means you can do it in real time, with low latency and very little compute, so it can run on a device.

The lightest algorithm is noise cancellation, with a latency of about 14 milliseconds. The most complex is language translation, which takes a second or slightly more.

#### Can you remove noise without the artefacts you often get?

We can. Traditionally, noise reduction assumed that most human speech falls between 30 and 70 decibels, and cut everything outside that range. Because we work with phonetic sounds, we can detect the speaker. If four people are yelling into a phone, Sanas can pick out your voice and cancel the other three. The AirPods I'm wearing can cancel noise up to 70 or 75 decibels, and our algorithm goes up to 123. That's Times Square on New Year's Eve.

#### How do you handle accents?

That algorithm works slightly differently. We started with enterprises, which all have customer experience teams, and collected voice samples from the regions where those teams are based, including India, the Philippines, Africa and Latin America. We now have 20 million hours of conversation audio from over a million people, covering about 6,300 dialects and 30 languages. We've also analysed over 10,000 noise profiles, because everyone takes calls somewhere different, from a room with high ceilings to a microphone with a torn cushion.

From that we built a dialect matching algorithm that can take any input dialect and turn it into any output dialect. I have an Indian accent, and I can transform my speech to sound British while keeping my core identity. It sounds like I've spent a lot of time in London and picked up the nuances.

#### What about more niche combinations, or smaller languages?

I think we've covered about 80 to 85% of the possible combinations, but there will always be gaps. Somebody reached out today to ask if we could do Welsh. I asked if they had any data, because with the foundations we've built, a set of samples is enough for us to do something in about a week.

#### If you change someone's accent, do they still sound like themselves?

That was one of our founding principles. If we work together, talk every day, and I suddenly sound different, you'll wonder if you're speaking to an AI avatar. So we preserve your timbre, which is your individual voice signature and what a voice biometric test essentially checks. It's why you don't fail one when you have a cold. We protect that and tweak everything around it.

It matters to our customers, too. We work with the six largest healthcare companies in North America, and they might outsource some functions, but they don't want those people to feel awkward or stop sounding like themselves. Fraud is also the number one fear people have about AI. I could build a voice cloning tool in a day, but why would you want to impersonate somebody else?

### Running on (almost) any device

#### Why was running on-device so important?

While the world was building the largest models with the most compute, I thought that at some point a CFO would wake up and say the margins don't work. I didn't want my ability to raise capital to dictate how long my company lasts, and running on-device lets us aim for a 95% gross margin.

The other principle was to work with whatever an enterprise already has. Consumers will use something as long as it's free, and often stop when they hit a paywall, so enterprises are how you build a sustainable business. But their IT teams hate products that don't conform to their standards. Anything we build should work on any operating system and hardware, and in any environment.

#### There must be some minimum requirements?

There are two limits: how much space your app takes, and how much processing power it needs. A 10 MB app might run on a device, but a 10 GB app has no chance. The hardware is changing quickly. A year ago a phone might have managed 10 to 20 TOPS (trillions of operations per second), the latest have 60 to 80, and at 100 you can run a billion-parameter model.

But I tell the team they get demerit points for building a billion-parameter model. Come and tell me you've built one with single-digit millions, and that it works on a 10-year-old laptop with a 1.4 GHz processor. The companies that make $2,000 phones also make $50 phones, and in many countries that's still an expensive purchase. If you want to democratise speech, it has to be available everywhere.

Our current challenge is headsets. We're putting Sanas on a Qualcomm chip that can run in one, and it has to work in a headset that sells for $50 to $100, as not everybody is Apple.

#### And it works without an internet connection?

Yes. When we first rolled it out at [Wyndham](https://www.sanas.ai/customer-stories/wyndham-hotels), the hotel group, someone in the meeting stood up and said they'd turned off the internet and Sanas was still working. To me it was obvious, because it's a matching algorithm on the device that takes in, say, an Irish accent and outputs standard American speech in real time. For them it was a light bulb moment.

### Building a company in a crowded market

#### How has the way you build changed since 2020?

It's a fascinating time to build, because the barriers have never been lower. Our own engineering team has automated more than 60% of its coding work. Everybody is now an architect, checking that what Claude has written is right. With decent product and business sense, and some knowledge of syntax, you can be an incredible coder, and that's liberating for a lot of people.

But it's also insanely competitive. You can build the best model today, and 30 minutes later somebody elsewhere in the world has a better one and you look like an idiot. I recently met the founder of a company with one of the most expressive text-to-speech models around, and told them it was probably the 60th I knew of.

#### So how do you stand out?

By staying at the core infrastructure layer, because it's a harder problem to crack. There won't be 10 OpenAIs or 10 Anthropics, and I think the same is true of speech. We've built everything in-house, with no third-party wrappers. When we started, there were no references on Google Scholar for true phonetic speech-to-speech, so we had to build our own inference architecture, and a lot of us had to go back to C++. That gives you a moat, and we patent a lot of what we build. I wouldn't build another application today and get stuck in that crowded middle.

### Where you'll find Sanas, now and next

#### Where might people have already heard it without realising?

Most likely when speaking to a sales, collections or customer support team. If you call a healthcare provider in the US, your digital bank or a delivery company, there's a good chance they're using our noise cancellation, speech enhancement, translation or accent software. 21 of the Fortune 100 use it.

#### Where do you go after enterprises?

Enterprises came first, and that's now a profitable $60 million business. This year's focus is telcos, because they have the largest user bases, and our speech enhancement can make a call on an old network sound like you're on Zoom. That led to device manufacturers, who are all being told to make AI devices with a voice-first interface, and want Sanas in their chips, laptops and headsets.

The fourth channel is developers. Until now our algorithms have been a black box that we gave to enterprises, and in June we plan to open them up so anyone can build on Sanas. I started my career at Akamai, which much of the web runs on. My aspiration is that one day the world builds on Sanas for anything to do with speech.

#### Are you worried that companies replacing support and sales staff with AI will hurt your business?

I don't think so. As long as there's a human in the conversation, that human needs to be understood, even by a machine. One of the largest text-to-speech companies told us that its voice agents don't understand accents and dialects. One of the largest speech-to-text companies told us that background noise stops it from knowing when someone has started or finished speaking, which is known as turn-taking. Those are core speech infrastructure problems that I think we can solve. The number of voice interactions will explode, and there will be enough work in both human-to-human and human-to-machine communication.

### Wrapping up

You can find out more about Sanas at [sanas.ai](https://www.sanas.ai). We recorded this conversation in April 2026, and the [developer platform](https://sanas.ai/developer-platform) that Sharath mentions now has its own page.
