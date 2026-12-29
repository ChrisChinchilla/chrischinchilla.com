---
player_embed: 793d4168-31d9-4387-adc0-c5af446dc8ac
categories:
  - tech
title: 30 years of pragmatic programming with Dave Thomas
summary: >-
  I speak with Dave Thomas, co-author of The Pragmatic Programmer, about
  languages that change how you think, Ruby, publishing, and whether we're
  really engineers.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - Programming
  - Ruby
  - Books
  - History
---

For this episode of the Tech Lounge, I spoke with Dave Thomas, co-author of *The Pragmatic Programmer* and co-founder of [The Pragmatic Bookshelf](https://pragprog.com). I'm lucky to interview a lot of people doing new things, and every now and then I also get to speak with someone who's been shaping the industry for decades. We recorded this while wandering around outside the venue of [EuRuKo](https://2024.euruko.org), the European Ruby conference, in Sarajevo in September 2024, the day before Dave's [keynote on programming languages](https://www.rubyevents.org/speakers/dave-thomas). Since then, Dave has published [Simplicity](https://gotopia.tech/books/128/simplicity-sustainable-humane-and-effective-software-development), a book about sustainable and humane software development. Unison, the language Dave calls a current favourite, has reached [version 1.0](https://www.unison-lang.org/unison-1-0/). This episode is sponsored by [Descript](https://go.chrischinchilla.com/descript), which lets you edit audio and video like text. This is a condensed Q&A of our conversation.

### Starting out

#### Let's begin with your journey into programming, as far back as you want to go.

It goes back to the dinosaurs, really. I was at secondary school in England, and I took a bunch of my A levels a year early. The school ran out of things to do with me before the end of the year. The technical college across the road had just started teaching this thing called programming, and they were looking for guinea pigs.

So I went across the street, sat in one of those temporary huts, and learnt how to program in BASIC. That was 1972, and I fell in love with it. I'd been going to study maths, but this just suited me, so I found a university that was going to do computer science. There weren't many at the time.

I was incredibly lucky. It was only their second year, so they were still feeling their way, and we got to play with so much stuff. I started a PhD, but I felt I'd much rather be doing real things. I got a job with a startup that would say yes to anything, so I experienced many different environments and projects. That was it, for the next 40 years or so.

### Languages that change how you think

#### Which of those early languages did you really connect with?

That's the subject of my talk tomorrow. I went back and thought about the languages that had a big enough impact to change how I think about programming, and some of them are surprising.

A fairly obvious one is Simula, which we did in college. It was invented in the 1960s, and it's arguably the first object-oriented language. It influenced Smalltalk. The idea of encapsulating data and putting things together in classes was brand new and mind-blowing. Simula still has ideas that haven't been adopted today. It's also remarkably ugly.

#### And one of the surprising ones?

We did a course in the numerical control of machinery, and learnt a language called APT, which is used to control milling machines. You don't tell it to move the head to a particular location. You define a geometry in terms of constraints, and then tell it to follow the outline of that geometry. You programmed it by intent, and that was revolutionary to me.

#### When you look at old research from places like Bell Labs and Xerox, you wonder how they came up with it all. Why does some of it seem wilder than what we do now?

I've been thinking about exactly that, especially when you consider the resources they had. I think the limitation plays into it. You're forced to focus so hard on what you want to get done that you produce something that's minimal and expandable at the same time.

They also weren't working under the burden of 50 years of "this is how you do it".

One of my favourite examples is a language called Pic, from Bell Labs. They needed a documentation system for Unix, so they had a program called nroff for things like man pages. They extended it into troff so they could typeset academic papers. Then it occurred to them that, with Unix pipelines, they could write preprocessors that took in something else and converted it to troff. There was one for equations, called eqn, and Pic was the one for drawings.

#### What makes Pic special?

It's gorgeous, because it's declarative. You don't specify the locations of things, you say how they are in relation to each other. You can ask for a box with its northwest corner two inches to the east of the last box's southwest corner, in almost those words, and it does it.

It's written using a compiler compiler called Yacc, and the whole program exists as side effects of parsing the rules. It's a nightmare, but it's absolutely brilliant.

#### Can you still experiment with these languages today?

Most of them, yes. They often won't be the originals, but there are several variants of Pic, for example.

One of my favourites is that you can get an emulator for the PDP-11. You can buy a kit for a scale model of the PDP-11/70 console, with all the lights and switches, and a Raspberry Pi inside. You can boot up RSX and RT-11 and run all the programs. They actually had to slow it down.

If we just stopped running forward and looked behind us every now and then, we'd learn so much more.

### Discovering Ruby

#### What brought you to Ruby?

I view languages as tools, but also as partners in development. I'm always experimenting and dipping my toe into different ones to see what I like.

In the 1990s, I was predominantly writing C and C++, and downloading one or two new languages a week to try. You'd get them from Usenet as maybe 50 separate files that you joined together and decoded back into a binary. I'd play with each for about an hour, and it was usually yet another one of those.

Then I came across Ruby, and I was absolutely blown away. It had so many of the things I liked about Smalltalk, but in a much more accessible manner. I played with it for a day, and then the next day. I phoned up Andy Hunt and said, you've got to play with this.

We were just finishing *The Pragmatic Programmer* at the time. After that, it became my personal language of choice for anything that didn't involve a customer. I evangelised it to the people in the agile movement, and I wrote the first edition of the "Pickaxe" book, *Programming Ruby*. We put the documentation from that back into the Ruby source code. I also met David Heinemeier Hansson when he was still a young lad in the back row of a conference in Denmark, and came across him again three years later.

#### Ruby may not be at its peak of cool any more, but 30 years is a long time. What has contributed to that longevity?

Different languages have different life cycles. Some flare up, go down, and no one ever sees them again. Objective-C was the new hotness for a whole generation of developers, if you take a generation as two years. Whereas C is still going strong.

If it weren't for Rails, you'd look at Ruby and see a language that's been growing steadily year on year. What happened was that everybody jumped on the hype train, and not everybody stayed, so it looks like a decline. But there are 700 people at this conference.

I think it's because it suits people. It lets you find ways to express yourself without dictating too much. If you're a writer, you spend time trying to find the right words, phrasing, and structure. You can do the same with Ruby. You get a really nice creative buzz from it, because you feel you've done more than just turn out code.

It also means your style can evolve. The Ruby I write now is totally different to the Ruby I was writing 10 or 20 years ago.

#### Is it still your language of choice?

It's the one I reach for by default. I'm not writing enterprise software, but I am writing software for my own business and for myself, and Ruby works best for that.

It's not a hill I'll die on, though. I tend to distrust programmers who say, "I'm a Java programmer". I'd be very happy if they said, "I'm a programmer, and currently I'm writing Java". Whenever people become religious about a language or a technique, they blind themselves to all the other things they could be doing.

#### What does a language need to survive another 30 years?

I think the idea of programming is undergoing a fundamental change, and I don't necessarily mean all this AI stuff. In 10 years, writing a program to do something will be seen as fairly quaint. I think we'll be writing modules, or nodes, or whatever the word will be, that all exist in some kind of cloud and interact with each other. We'll be orchestrating as much as writing. It has to be that way, because as code becomes more complex, it's crazy to think we can manage the whole thing ourselves.

My current favourite is a language called Unison. It doesn't have source code. Well, it does, but you throw it away.

### Books and teaching

#### Many people know you from *The Pragmatic Programmer*. Why did you feel it was necessary at the time?

Andy and I were consulting. We'd go and see a team that complained their builds didn't work consistently, and discover that the build instructions were two sheets of paper that no one followed exactly. Or they'd complain that their software didn't work, and there wasn't a single test.

We got a bit sick of telling people to do what we thought were obvious things, so we started writing notes to give to our clients. My wife said we should make it into a book.

To test the waters, we came up with a cunning plan. We'd send the first 100 pages or so to the best publisher in our area, which was Addison-Wesley. They would of course turn it down, but they'd give us feedback, and we could make it better. The bastards accepted it. It wasn't a big mission from God. It was just pragmatic, I guess.

#### Do you think those practical principles get lost in how programming is taught now, or is that old men shouting at clouds?

I'm all for shouting at clouds. But my education was remarkably practical. We had at least one hands-on programming class a day, and we worked with hardware and wrote compilers.

I don't think computer science degrees teach people programming nowadays. I became an adjunct professor for a couple of years to see what was going on. I told third- and fourth-year students that their coursework was to make these tests pass, and they asked, "What's a test?"

It's possibly because the subject is so big now. When I was learning it, one person could know most of computing.

#### How did you go from writing a book to being a publisher?

The bottom dropped out of consulting for a while after 2000, and we were looking for alternatives. I'd just finished the first edition of the Ruby book. We'd done all the typesetting and layout for our books ourselves, just being the kind of people we are. So we thought that all we were missing was a connection with a printer, and that turned out to be pretty easy to find.

We published a series of three books, called The Pragmatic Starter Kit, on version control, unit testing, and automation. We thought of those as the three legs of the tripod of a good team. It went relatively well, and then people came and asked if they could write a book too. It grew from there.

### Are we engineers?

#### What do you think will change in programming over the next few decades?

I honestly don't think that what we do is engineering. Glenn Vanderburg has a gorgeous talk that covers this, and talks about building bridges. In the Middle Ages, people over-engineered bridges because they didn't really know what they were doing. That was expensive, so they'd chip away a bit here and there until a bridge fell down, and then add things back in. Every 100 years or so, someone would invent something really cool, like the arch, and the cycle would start again.

You could order a bridge and you'd get a bridge, but it was built on experience and not on theory. Then along came the theory, and we started to see some wilder bridges.

I don't think we're at that stage yet. We understand things like formal grammars, and we can in theory prove that certain kinds of code are correct. But you can't get a book of tables, put this here and that there, and know that you'll have a working system. I'm looking for an evolution towards that.

#### Could the current wave of AI provide some of that?

They call it generative AI, but it's exactly the opposite. It's all based on matching historical patterns. If you want to innovate with the current generation, the only way is to let it make a billion mistakes, and somehow have a fitness function that tells you which one's better. So no, I don't think AI will produce engineering for us.

What I think we will see is AI making it a lot easier for people to produce software for themselves.

#### That's what I'm hoping for. But part of me still feels I should read a book and learn first.

I think computing is best learnt by doing, but be efficient when you do it. Don't sit there floundering, trying every possible combination until you find the one that works. Use whatever tools it takes. Historically, that was cutting and pasting off the web. Now it's cutting and pasting out of Claude. They're different aspects of the same thing.

#### We've always copied from each other. I remember typing in programs from magazines, and there was always a mistake.

That's the interesting thing about software compared to just about every other discipline. The cost of manufacturing is zero. In the old days it was only very close to zero. Every now and then, a magazine like *Dr. Dobb's* would come with a floppy disk, to save you from copying the code off the page. That cost them maybe 20 cents. Nowadays it's whatever you pay each month for your internet.
