---
player_embed: 3bd527a8-d0ea-474c-9e8c-2cabb05678ac
categories:
  - tech
title: Are bio processors the next step for computing?
summary: >-
  I speak with Ewelina Kurtys of FinalSpark about computing with living human
  neurons, why they use far less energy than silicon, what a bioserver might
  look like, and how you can already program neurons with Python.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - Biocomputing
  - AI
  - Hardware
  - Sustainability
---

For this episode of the Tech Lounge, I spoke with Ewelina Kurtys from [FinalSpark](https://finalspark.com), a Swiss company building a computer from living neurons. I recently finished a book on sustainable computing, just when no one seems to care about it any more, so a pitch about cutting the energy use of AI caught my attention. This episode is sponsored by [Mermaid Chart](https://go.chrischinchilla.com/mermaid), the commercial tool from some of the maintainers of the Mermaid diagramming language. This is a condensed Q&A of our conversation.

### Computing with neurons

#### I remember people proposing DNA storage a few years ago. Is this related?

It's a totally different field. What we have in common with DNA storage and quantum computing is that they're all unconventional computing, looking for an alternative to silicon. We decided to use living neurons, because they are one million times more energy efficient than silicon. We want to solve the problem of the increasing energy consumption of artificial intelligence.

#### When people hear "neurons and computing", they think of science fiction. Where do the neurons come from?

They're human neurons, the same building blocks as in the brain, and using living cells in the lab is quite standard. You take human skin, create stem cells from it, and from those you can theoretically create any human cells you want, including neurons. It's a commercialised method and relatively cheap, which is why this research is possible today.

#### How do you compute with them?

We use techniques from an old field of study, electrophysiology. You put living neurons on electrodes, and the neurons spike, which means that the voltage on their membrane changes rapidly. The information is in when and where those spikes happen. You can communicate in both directions, sending electrical signals, or chemical ones such as dopamine or serotonin, and measuring the response. The whole idea is to make sense of the relationship between that input and output, and use it to process information.

#### What does it physically look like?

When you put neurons close to each other, they naturally form connections. You don't have to force them. We put them in liquid and keep them moving, and they form 3D structures called organoids. Ours are around half a millimetre in diameter, with around 10,000 neurons each. The connections are random and we can't control them, so it's a real black box. Today, we only communicate with the surface.

### One bit so far

#### How does the capacity compare with a modern computer?

We're at a really early stage. Today we can store one bit of information, which we call a biobit, and we use a whole organoid of 10,000 cells to do it. We expect it to take around ten years to build the computer. It's very disruptive, but these things can't happen fast.

Storing a bit is copying a digital system, and we did it as an exercise, to show that we can control the behaviour of neurons, which is already very difficult. I don't think the future computer will work by scaling to millions of bits. Silicon has logic gates. Neurons have spikes that change in time and space.

#### Is that closer to quantum computing?

No, quantum, silicon and living neurons are all totally different ways of computing. That's why unconventional methods are so difficult. Quantum computing has a similar problem, in that nobody really knows how to program the computers.

### Energy and the bioserver

#### What do you hope people will use it for?

In the future, we imagine a huge central bioserver, similar to cloud computing today, that people connect to for cheaper computation. We believe the best use case will be generative AI, because it uses huge amounts of energy, and the brain does similar work much more efficiently. At this stage that's speculation, and we have to prove it in practice. For the end user there should be no difference, except that it's cheaper. A lot of AI models are underpriced now, which is normal in an adoption phase, and I don't think we appreciate yet how expensive AI is.

#### Why are neurons so much more efficient?

They process information in time and space, and that's more efficient by principle. Think about image analysis in a self-driving car. The brain analyses its field of view hierarchically, and doesn't treat every piece of information the same way. When the environment changes, we analyse only what is changing, while computers analyse all the details over and over. Generative AI makes the difference clear too, when you see how many billions of parameters you need to somehow reproduce the language processing in a human brain.

#### A data centre needs electricity, cooling and water. What does a bioserver need?

Every living cell has to be in liquid, called medium, which is usually pink and contains the nutrients it needs, such as glucose, vitamins and amino acids. It plays the role that blood plays in the body, bringing oxygen and nutrients and taking away waste, so it has to flow or be exchanged. You still need electricity for the lab, the signals and the digital computers that neurons interface with, but it's not comparable. Neurons work at 37 degrees Celsius, the temperature of the human body, and don't produce huge amounts of heat, so I think we could save water as well as energy.

We imagine a processor maybe 100 metres long, much bigger than a human brain, because we're not restricted by nature. That will have to be tested in practice, too.

### Programming neurons

#### You have a Python API. What's the developer experience like?

You can already rent our laboratory remotely, through what we call the [Neuroplatform](https://finalspark.com/neuroplatform/). Python is the most important skill, because everything is interfaced with digital systems, but you still need to know some biology. For example, you need to know which range of signals you can send without killing the neurons. Our engineer tells you these things.

We're also thinking about an interface where you tell a large language model what experiment you want to run, and it writes the script. If anyone has thoughts on whether that would help, I'd welcome them.

#### The idea that you could kill your computer isn't a dilemma most programmers have faced before.

It's more practical than ethical. These are just living cells, and when you scratch your skin, you also kill cells. In our heads, neurons can live for as long as we do, but conditions in the lab are different, and we can keep them alive for around three months on average. We want to extend that. Cells are fragile, and when you work with them you always have to be prepared to exchange them.

### Origins and what's next

#### Why do this in the first place?

FinalSpark was founded by Fred Jordan and Martin Kutter, Swiss entrepreneurs with PhDs in signal processing. Like many engineers, they had a dream of building a thinking machine. They did some fundamental research in artificial intelligence, and realised that it costs a lot of money to build a machine that looks like it thinks. A small startup can't do what big companies with huge budgets do, so they had to be more disruptive. Our first employee, Jean-Marc, is a physicist who had experience with living cells, and they thought neurons might be a good starting point. Now we're a mixture of biologists learning engineering and engineers learning biology.

#### Do you have competitors?

Not many, but we're very happy to have them, because it validates the idea. The biggest is Cortical Labs from Australia.

#### If generative AI turns out to be a bubble, what else could this be good for?

Any kind of computing where speed isn't crucial and you have complex information, the type of problem-solving that a human brain does well with very little energy. Cryptography, where you need very fast, repetitive computation, is the anti-use case.

#### What's the next milestone?

Learning in vitro. We want to send neurons a signal and receive a response that makes sense. Unlike a computer, neurons process and remember in the same place, and they learn by changing the connections between each other. We'd like to master that process.

If you're interested, get in touch through [the FinalSpark website](https://finalspark.com) or find me on LinkedIn. We always answer every message.
