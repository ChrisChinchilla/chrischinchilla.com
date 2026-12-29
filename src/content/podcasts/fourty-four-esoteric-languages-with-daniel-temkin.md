---
player_embed: 0024203f-f088-47f3-b467-6058410874f0
categories:
  - tech
title: Forty-four esoteric languages with Daniel Temkin
summary: >-
  I speak with artist and programmer Daniel Temkin about his book Forty-Four
  Esolangs, code written as prayers and music, and why inventing strange
  languages is a way to push back against AI.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - Programming Languages
  - Art
  - Books
  - Programming
---

For this episode of the Tech Lounge, I spoke with [Daniel Temkin](https://danieltemkin.com), an artist who makes esoteric programming languages, or esolangs. I saw him speak at FOSDEM and told a friend it was the most FOSDEM talk ever. His book, Forty-Four Esolangs: The Art of Esoteric Code, is published by MIT Press, and I also [wrote about it for IEEE Spectrum](https://spectrum.ieee.org/esoteric-programming-languages-daniel-temkin). This episode is sponsored by [Manning](https://go.chrischinchilla.com/manning), the tech book publisher. This is a condensed Q&A of our conversation.

### Code with two meanings

#### Your FOSDEM talk was about a language that uses the Greek alphabet. What is it?

It's called [Valence](https://danieltemkin.com/Esolangs/Valence/About). I wanted a very small alphabet that would be unfamiliar and not have strong associations for people, so I used eight measuring and numeric signs from ancient Greek.

It's an experiment in bringing some aspects of natural language into code. In English, you can say, "Bob saw the group with the telescope", and you can't be sure whether Bob has the telescope or the group does. What if we wrote code that way? In Valence, every time you introduce something ambiguous, the program splits, and you have two running side by side. Add another ambiguity and it splits again. Depending on how you write, you could iron it all out and end up with one program, or have hundreds.

#### You must get asked this a lot. Why?

I think of it in the same way as any art project. There's an idea I want to explore, I make a language that explores it in one way, and that raises questions I explore in the next one. A lot of my recent work mixes natural language and code, probably as a reaction to how AI does that, to find other ways of pairing them.

### Who's in control?

#### The computing industry says it wants to make things easier. You seem to want to complicate them.

A lot of what I explore in the book is our default way of understanding our relationship with the machine, and how to complicate it. I come back often to an essay by Joseph Weizenbaum, the creator of the ELIZA chatbot, about compulsiveness in code. He describes a programmer who becomes obsessed with getting everything right. The computer does what they tell it to do, but not what they actually want it to do. We have this idea that we command the machine, but how much control do we really have?

#### Is there a language that shows that?

[Olympus](https://danieltemkin.com/Esolangs/Olympus/) does. You write pleas to different Greek gods, asking them to construct the code you want. You have to ask nicely. If you call Zeus "father of the gods", you can't call him that again straight away, because he'll think you're not trying very hard. You can't demand too much of him either, so you might turn to Athena, who can do a lot of the same things. Demeter is in charge of the cycles of nature, so you ask her for loops. And to end a block of code, you call on Hades to collect the souls of all the unused variables.

It's one of the more ridiculous ones, and it's fun. But everyone's Olympus code ends up looking much the same. One reason that Brainfuck is still interesting 30 years later is that its rules are so simple that people keep finding their own ways of doing things with it.

### Where esolangs came from

#### Is "esoteric languages" your term?

No, it long predates me. Experimental and theoretical languages have been part of academia for as long as computer science has existed. But what we think of as esolangs began to take off, very slowly, in 1993, with a language called FALSE by Wouter van Oortmerssen. The idea was that you could theoretically write any algorithm in it, but the compiler was only 1K.

Two more languages came out that year in reaction to it. Urban Müller said, "I'm going to make a compiler that's one quarter of that size", and stripped out everything, and that was Brainfuck. Chris Pressey took the single-character commands from FALSE and asked why we need to read code from left to right. In his language, Befunge, code can turn up, go off the top of the page, and come back in at the bottom. So you start to have a conversation between people making languages.

#### That reminds me of the Amiga demo scene. Is there a connection?

I think all three of those were for the Amiga, but I'm not sure how important that was. There's definitely crossover, because both involve artistry and technical wizardry. It's about how much you can do with something really minimal.

What interested me most about esolangs is that they're community-based. If you make a language, it's an invitation for other people to use it. Somebody will discover something about it that you couldn't have foreseen. As far as I know, Müller hasn't been very involved since the early days, and yet people have written web servers in Brainfuck.

### Forty-four ideas

#### How does the book work?

Much of it is a section called Prompts, which has short descriptions of languages that I may or may not have implemented. My model wasn't technical writing. It was Yoko Ono's Grapefruit, a book of scores for performances that people can perform or not. The performance can live in your mind, like a short poem.

In the second half, for about half of the languages, I describe what I call the realisation, which isn't the same as an implementation. I take the wider concept and anchor it in specifics, so you get a sense of what it would be like to use the language. Many are implemented, and you can find those on my website. It's an artist's monograph, so they're all my own ideas.

#### I loved the one where the interpreter only runs code that it writes itself, when it's convinced that it's necessary.

I didn't make that one, and I really hope somebody does. There's another where all numbers are approximate, such as "around half". That's a lot like the vague way we describe things to AI and hope good code comes out.

[Memo](https://danieltemkin.com/Esolangs/Memo/) is one I did make. It's like a running session you carry with you through the day. It only keeps 12 lines on the screen, and when you write a 13th, the first scrolls off, and whatever depended on it is locked in place. You write in natural language, and you can't be too picky, because every time you correct a line, you lose another one. It's about getting away from the perfectionism of code.

#### Have any of these languages made it into production?

No one's told me so. I'd love it if some financial system were running on [Folders](https://danieltemkin.com/Esolangs/Folders/), where all the code is a pattern of folders within folders. But the use cases these languages suit aren't ones where you need really reliable code.

### Surprises

#### As a musician, I liked the one that's written in music.

That's [Velato](https://velato.net). It's the opposite of computer-generated music. It's considered music written by a human being, who has to do it within constraints that might seem arbitrary but can bring them to an interesting place. One composer has written a Velato program that generates another Velato program, which then prints the word "Quine". It doesn't quite loop back to itself, but it's the closest anyone has come.

#### What other uses have surprised you?

[FatFinger](https://fatfingerjs.com) is a dialect of JavaScript that lets you write fast and sloppy. If you hit the wrong keys, it looks for the closest match and runs that. I imagined it as leaving all the typos in. Then Jeremy Douglass, who comes from the digital humanities, used it to write code poetry. Normally, code poets are stuck with the keywords of the language. He knew that FatFinger would translate certain words back into the ones JavaScript needed, so he had much more freedom to write a poem that also runs as a program. I hadn't anticipated that at all.

### Resistance

#### What would you like people to take away from the book?

For decades, there have been attempts to make code easier to write so that business people wouldn't need programmers. We had FLOW-MATIC and later Visual Basic, and I feel like AI is the latest version.

I think it's great to get more people involved in programming. But AI turns coding into a subscription service, where you need these tools to do your basic work. It also narrows the type of code we write and the way we think about it. Esolangs can be a form of resistance. You can create languages that AI doesn't yet understand.

More importantly, they show people that they can make their own. You don't need a degree in computer science. If your idea is simple enough, you can put an esolang together in an afternoon. The concept matters more than the technical mastery.
