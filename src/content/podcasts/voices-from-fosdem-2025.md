---
player_embed: 3dd52c99-8423-4ed6-ab0a-258af5f2b2a9
categories:
  - tech
title: Voices from FOSDEM 2025
summary: >-
  From FOSDEM 2025, I speak with the Rust Foundation, the Sysdig team behind
  Stratoshark, Frank Karlitschek of Nextcloud, and Andy Piper of Mastodon about
  open source.
publishDate: '2026-12-29T00:00:00.000Z'
youtubeId: WVNaerFFbfc
tags:
  - FOSDEM
  - Open Source
  - Nextcloud
  - Events
---

[FOSDEM](https://fosdem.org) is a decades-long gathering of open source minds in Brussels every February, and I've been six or so times. For this episode of the Tech Lounge, I packed four of the interviews I recorded there in 2025 into one. You'll hear from Rebecca Rumbul, executive director of the [Rust Foundation](https://rustfoundation.org), Gerald Combs and Nigel Douglas of [Sysdig](https://www.sysdig.com) on Stratoshark (I also have [an interview with its founder, Loris Degioanni](/podcast/loris-degioanni-of-sysdig)), Frank Karlitschek, founder of [Nextcloud](https://nextcloud.com), which began as a fork of his earlier project, ownCloud, and Andy Piper from [Mastodon](https://joinmastodon.org). I did my best to tidy up the background noise, but thousands of nerds in a university space don't make it easy.

A few things have changed since. Sysdig has [donated Stratoshark to the Wireshark Foundation](https://www.sysdig.com/press-releases/sysdig-donates-stratoshark-to-wireshark-foundation). Mastodon founder Eugen Rochko has [stepped back into an advisory role](https://blog.joinmastodon.org/2025/11/the-future-is-ours-to-build-together/), Andy is now its head of communications, and [quote posts have arrived](https://blog.joinmastodon.org/2025/11/mastodon-4.5). This episode is also available as [video](https://www.youtube.com/watch?v=WVNaerFFbfc). This episode is sponsored by [Tower](https://go.chrischinchilla.com/tower), a Git client for Mac and Windows, and [Mermaid Chart](https://go.chrischinchilla.com/mermaid), the commercial tool from the maintainers of the Mermaid diagram language. This is a condensed Q&A of our conversations.

### Rust Foundation: ten years of Rust

#### For those who don't know it, what is Rust?

**Rebecca:** It's a relatively new programming language. It's performant, it's fast, and it's memory safe, which is what an awful lot of people notice it for. This year is our 10-year anniversary since the first stable release. It's still growing, but the great thing is that people who come to it love it, and the Stack Overflow surveys consistently show that. Governments and regulators have also become a lot more concerned about security, and the White House published a paper suggesting that new code should be in memory-safe languages.

#### It came from Mozilla originally, didn't it?

**Rebecca:** Yes. The story is that its author, Graydon Hoare, lived high up in an apartment building where the lift kept breaking down, and it was a software issue. You don't really want to walk up all those flights of stairs, so he thought that there had to be a better way. He was tinkering with it at Mozilla, and other people there wanted to work on it with him.

Eventually, Mozilla realised that for Rust to flourish, it needed independent stewardship. A lot of companies won't invest in a language that sits inside one organisation. So the foundation started in 2021.

#### Do most people come to it from C and C++?

**Rebecca:** A lot of them, but more and more people come from Python or Java. It was designed as a systems language for the back end, but it's popping up everywhere now. There's lots of potential in safety-critical areas, and while Python is the language of large language models, Rust is increasingly under the hood to make things faster.

#### The compiler is famous for its helpful error messages. How much work is still involved in keeping it that way?

**Rebecca:** The project people are amazing, and they do everything they can to make it easy to write good code. We're always limited by how many people we have. The compiler is the sexy thing to work on, so we have a lot of really good people making contributions there. Documentation is so important, but people are much less excited about it.

What I love about the community is the shared ethos that we won't settle for good enough. If this is fine, can we be better? That covers how they behave as a community too, and not just the code.

#### How do the foundation and the project relate to each other?

**Rebecca:** When I joined, I looked at other foundations for a model, and there isn't one. No two are the same. We're the steward of the language. We make sure that it's sustainable and well-funded, and that the community can build it without worrying about all the boring stuff that I do. We're hands-off with the direction of the language itself.

Our board has directors from member companies, but five seats are for people from the Rust Project. Important votes need a supermajority, so the members can never outvote the project.

We also fill the gaps that you shouldn't leave to a volunteer, such as security, and the governance that needs lawyers. The EU's Cyber Resilience Act has made us an open source steward, so that's a new thing for us to work with.

#### What are you particularly proud of at the moment?

**Rebecca:** With support from Google, we're investing in interoperability between Rust and C++. There are people on the internet who say, "Just rewrite it in Rust." No one from the foundation or the project would ever really say that. We're realists. C++ code isn't going anywhere, but you can make it safer. It's easy to lose sight of the fact that this work affects a real person down the line, like my dad using internet banking.

We also work with other language foundations and with OpenSSF, as a lot of security threats are similar. Some people try to make it a zero-sum game between languages, but it's great to only invent the wheel once.

### Stratoshark: Wireshark for system calls

#### I've spoken with Sysdig before. Can you give us a quick recap?

**Gerald:** Loris Degioanni founded Sysdig. We'd worked together at a company called CACE Technologies, which built products that complemented Wireshark. Loris had the bright idea of adapting that approach to system calls. They sit between the programs running on an operating system and the operating system itself. If you tilt your head and squint just right, it looks like a network segment. Anything relevant has to go through that layer, so if you tap into it, you have a really rich source of information.

#### How do Sysdig, Falco, and Stratoshark fit together?

**Nigel:** It's a continuous evolution. Wireshark has the libpcap library, and Sysdig mirrors that design with libscap, down to the file names. Falco uses the same libraries for a different purpose. You add rules on top, and it detects threats, whereas the others are for forensics and troubleshooting. Stratoshark brings all of that together with the Wireshark interface.

#### What does it give you that a command-line tool doesn't?

**Nigel:** It's effectively a graphical tool for troubleshooting. You open a capture, and you can filter it to look for something like an outbound connection, with the same colour-coded view and filters that Wireshark users know. You can also drag a value into the search and it writes the filter for you. The command line can return all of the data, but it's not the same experience.

You can open a file, or bring in data from elsewhere, such as audit logs from AWS CloudTrail. There's also a tool that runs Sysdig on a remote machine over SSH and streams the data back.

#### Why a desktop application, when most people make web-based tools now?

**Gerald:** Stratoshark uses Wireshark's code base. We literally split out the interface code and formed a separate application. Conceptually, that was pretty easy, in the same way that mitosis makes sense conceptually, but it gets really hairy once you try it inside the cell.

There's also an advantage to a desktop application. If your network is down, you can't access a cloud server to analyse your network.

#### What was the motivation to make it?

**Gerald:** Loris invited me over to his house one day, and we got out a big sheet of paper and started drawing. You had the Sysdig command-line tool, and you had Falco, but there was a hole. You didn't have an interactive desktop tool for deep analysis that let you drill down, the way that you would with Wireshark on the network side.

It's a weird mix of a fully mature application and a greenfield space. One of the coolest features in Wireshark is following a TCP stream, and somebody contributed that out of the blue one day. I'm really looking forward to that happening with Stratoshark.

#### What's next?

**Gerald:** There are some obvious gaps to fill. We don't have local system call capture for macOS or Windows, and I don't know when that will come. The SSH tool only lets you save one configuration right now, and obviously you're not going to connect to only one machine.

### Nextcloud: your data, where you want it

#### What is Nextcloud?

**Frank:** It's a tool for people to work together over the internet, so it's comparable to Microsoft 365, Google Workspace, Slack, Zoom, or Dropbox. The difference is that Nextcloud is 100% open source, and you can install and run it how you want.

#### Your biggest competitor must be people running it themselves. How do you make a business of that?

**Frank:** That's true, and I hear it from our salespeople too. They usually don't need to convince anyone that Nextcloud is good. They need to convince them to buy our support subscription. That covers what you want if you run it professionally, such as support, certification, training, and help with security and scaling.

We don't do open core. That's one of the principles we gave ourselves when 12 of us founded Nextcloud. We don't host it ourselves either, because I don't want a central instance. It's all about decentralisation, and we have lots of partners who offer hosting.

#### Who uses it?

**Frank:** At the beginning, I thought that we'd sell a lot to companies, and that governments and universities would be very slow. The opposite is true. Our main customers are government organisations, cities, schools, and universities. They're all over the world, but there's a lot in Europe, where people are a bit paranoid about privacy, and rightfully so.

#### Why did you start this in the first place?

**Frank:** I was always an idealist. About 15 years ago, it became obvious that everything was moving from our computers to the cloud. We were heading to a world where five or six big companies would have all the data and all the communication, and I thought that this wasn't a good thing.

I'd been invited to give a keynote at a conference in San Diego, and I thought that I needed something interesting to say. So I sat down over the Christmas holidays and started writing the software. I released it as open source, people immediately looked at it and contributed, and it kept growing.

#### How do you keep all the parts of such a big ecosystem working together?

**Frank:** Nextcloud is very modular. If you switch off every app, not a lot is left. We call them apps and not plug-ins, because they're full applications that run on top of our stack, such as calendars, chat, and video conferencing.

My developers maintain the most important ones, and we help the community with documentation, tools, and a conference. It's impossible to do everything. But if somebody drops an open source app because they have other priorities in life, someone else can pick it up. With proprietary software, it would just die.

Integration is our strongest point. If you create a calendar invite, you can create a chat and video room and link them. But someone mentioned recently that there are five different ways to track to-dos in Nextcloud. I don't like that, and we have to see if we can unify them.

#### I ran it on a Raspberry Pi for a while. How do you support that and huge deployments?

**Frank:** It's one of our design goals, and I'm a little bit proud of it. If you unzip the PHP files on a Raspberry Pi, it immediately works, and you can even do video calls. Those go directly between the attendees, so it works for three or four people, and the interface tells you that. For calls with hundreds of people, you install an additional component that collects and distributes the video streams.

#### And what about AI?

**Frank:** Everything we do can run locally, but then you need a good GPU, which not everybody has. You can use OpenAI or Google if you want, but then they have your data. There are also European companies that offer models as a service, and we've integrated those.

It's useful to have this in Nextcloud because it can interact with your data. You can ask, "Where am I meeting for lunch next week?" and it goes through your mail and calendar. With agents, you can ask it to arrange the meeting too.

#### What's next?

**Frank:** To keep providing a privacy-friendly alternative to big tech companies, which is a big job. The latest changes in the world show how important it is to know where your data is, who controls it, and who can switch it off.

### Mastodon: a network that no one owns

#### What is Mastodon, and what does decentralised mean here?

**Andy:** It's an open source, decentralised social network, funded by donations and not by venture capital. The first thing that one person asked us about today was blockchain. It is not that.

Decentralised means that there isn't one central server that everybody has an account on. There are many servers, which we call instances, and you join one with the rules and culture that you prefer. You can still talk to anybody on the network. Underneath, it uses a W3C standard called ActivityPub.

There's also no algorithm that determines what you see. Posts arrive in order of time. The problem with that is that you can miss things if you're not there, so I use a couple of third-party apps that send me a summary of popular posts and topics I'm interested in.

#### I heard at a conference that it's one of the biggest Ruby on Rails apps. Is that true?

**Andy:** I can't tell you where it is on the scale, but there are thousands of instances running in the world, so it has to be a pretty big deployment. I'm not a Rubyist, but I spoke at RubyWorld in Japan, and our developers really appreciate its flexibility and convenience.

#### You've just announced a change to how Mastodon is run. Why?

**Andy:** We're forming a new European non-profit to own the trademarks and run the software project. We want to remove the individual ownership of those assets. Mastodon, as a community, is bigger and more important than one person, and we want it to be sustainable. It's very difficult to do that as a one or two person organisation.

#### What do you do there?

**Andy:** At the moment, I work one day a week on a freelance basis. My background is in developer relations, and I tend towards the storytelling side. One of the first things I did was go through the list of third-party libraries and apps on our website and update it. If you write a high-quality wrapper for someone else's API, you become the support person for that language's community. Those people are heroes, and I wanted to make sure that they were recognised.

I've also kept us talking to the other projects in the Fediverse, which is the network of everything that uses ActivityPub. WordPress has a plug-in, Ghost is adding support, and Threads has some, although it's not very integrated.

#### How do you stay reliable on donations as you grow?

**Andy:** We think about that a lot. Eugen chose not to take venture capital, so that we don't need to sell user data, but that does limit our resources. A non-profit in the US has made donations more tax efficient there.

It's not only laziness that stops people donating. It's also their own resources, so we need to make it easy. I'd like people to be able to give to the part they care about, whether that's the software or the person who runs their instance. There are also some interesting social models, such as [social.coop](https://social.coop), a cooperative where members get a vote.

We also run an instance for the European Union. I've been encouraging more public institutions to own their own channel to the public, which can't be cut off by someone else.

#### What's coming up?

**Andy:** Mastodon knows what it is and what it isn't. We don't need to add online shopping and live video. We do need better safety features and better tools for moderators.

People firmly believe that quote posts will never come, because Eugen once said that he didn't think they were a good idea. Times have changed. We're looking at how to let you choose not to have your posts quoted. Anybody can take a screenshot, but adding some friction gives you some agency over how people use your content.

We're also working on a project called Fediverse Discovery Providers, with EU funding. Right now, search is limited to what your instance knows about. This would let an instance opt in to a broader pool.

#### And the other days of the week?

**Andy:** I was laid off from a company called Twitter that no longer exists, so I had an opportunity to do something different. I describe myself as a freelance technologist. I have an art studio in London with my wife, where we use pen plotters and 3D printers to create art.

I also send drive-by pull requests to lots of open source projects. I don't know every programming language in the world, but we can all help with things like documentation and screenshots. I grew up with a mindset of giving back, and that's what I've tried to do across my life.
