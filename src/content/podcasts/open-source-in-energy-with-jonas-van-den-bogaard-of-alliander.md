---
player_embed: cdac3e54-f96a-442d-9126-b5064a12ae85
categories:
  - tech
title: Open source in energy with Jonas van den Bogaard of Alliander
summary: >-
  I speak with Jonas van den Bogaard of Dutch grid operator Alliander about why
  the energy sector is turning to open source, the projects behind LF Energy,
  and what AI means for the grid.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - Energy
  - Open Source
  - Sustainability
  - Europe
---

For this episode of the Tech Lounge, I spoke with Jonas van den Bogaard of [Alliander](https://www.alliander.com/en/open-source/projects/), a Dutch energy network company, at the LF Energy Summit in Aachen. LF Energy is the part of the Linux Foundation that focuses on energy. I knew very little about open source in energy supply and distribution, so it was interesting to dig into. This episode is sponsored by [Mermaid](https://go.chrischinchilla.com/mermaid), the tool for creating diagrams from text. This is a condensed Q&A of our conversation.

### Why energy needs open source

#### Why did the Linux Foundation set up something specifically for energy?

It goes back to 2018. Projects such as Linux and Kubernetes had proven that open source is a great way to stimulate collaborative R&D at the infrastructure level. Vertical industries started to adopt it too, such as automotive, and finance with FINOS. So what could open source bring to energy?

We're in a huge energy transition, moving from the traditional power system to one based on renewables. Solar and wind are far less predictable than fossil fuel power plants, so the energy transition is also very much a digital transition. How can we bundle the powers of developers all around the world who are working on digital solutions?

We were very lucky to have Shuli Goodman leading the effort. She believed this had to be done for energy, and she brought together organisations like ours and a few others. The first summit was small, and I'm told everyone barely fitted in the room. You can see how big the event is today.

#### Do the projects come from inside the industry or from individuals?

Not so much from individuals, because energy requires a lot of specific domain knowledge. They tend to start in one of three ways. Some come from end users like Alliander, where we build a new capability and see open source as a way to develop it further with others. Some start as research projects that have broader potential, but need an ecosystem to get them into production. And some come from vendors, especially new ones, who want to build the general foundations with a community and focus on what they add on top.

### Standards and old equipment

#### Energy works differently in every country. How do you standardise it?

It's challenging. The good thing is that there was already a big need for interoperability before open source, so we have multiple good standards for exchanging data across nations. The problem is that standards can be interpreted and implemented in many ways. Open source can provide a reference implementation, which helps companies adopt a standard in a similar way.

We're not yet at the point where you can run the same thing anywhere, as you can in IT. Running containers in the cloud is quite common practice for us now, but operational technology and the edge are still often seen as a totally separate world.

#### I picture power stations as dials and knobs. Is it mostly computers now?

Yes and no. Parts of the grid have a life cycle of 40 to 100 years, so we still have things in place from before the internet. It's expensive to replace them, and you can't replace everything at once. New assets are smarter, with digital meters and sometimes digital control, but you're only ever replacing or expanding a small portion of the grid.

We're also adding devices to old assets to measure what's happening in them, but that's slow and won't cover everything. That's where simulation comes in. If I have measurements at five points in the grid, I can make a pretty good assumption about what's happening at five other points where I don't. That's vital for deciding where to expand, where to expect problems, and where there's room to connect new customers.

#### The energy sector has always had to trade and exchange. Does that help?

Yes. The energy market has long been a network of many players who have to interact, and standards have always played a key role in that. It used to be enough to agree on how we exchanged data, and each side could be a black box. But the last 10 years have changed faster than all the years before. Now we need to work together not only on the interfaces, but also on the capabilities to build this new power system. We can only do that at the scale we need through cooperation.

### Digital sovereignty

#### Are global shifts changing your work?

The narrative around open source is changing. In the early years, it was that we had to speed up the energy transition, and collaboration would help. That's still true. But another narrative has become important, especially here in Europe, and that's digital sovereignty. For critical infrastructure like energy, we need to be in control not only of the physical assets, but also of the digital ones that sustain the power system. There are multiple strategies for that, and open source is one of them. It's bringing in players who weren't that interested before.

### Projects to know

#### Which LF Energy projects would you highlight?

It's always a hard question, because we have so many great ones. [EVerest](https://lfenergy.org/projects/everest/) speaks to consumers, because it's about charging electric vehicles. It gives you an open stack for chargers. We had a case in the Netherlands where a charging company got into trouble and its charge points were no longer usable. With an open stack, you can hire another company to take care of them.

Alliander is involved in two others. [Power Grid Model](https://lfenergy.org/projects/power-grid-model/) is for grid simulations, so we can play out scenarios. What happens tomorrow if it's very windy and sunny? What if it's neither? And [OpenSTEF](https://lfenergy.org/projects/openstef/) forecasts what the grid will do, both for consumption and for generation.

### What slows things down

#### What are the biggest blockers?

We're a very risk-averse sector. That's always been a good thing, because every company and household depends on electricity. But it can slow down innovation. New technologies and ways of working are sometimes seen with scepticism. We have a saying that what we don't know, we don't eat.

It takes time to show that open source doesn't have to be risky and can be used in mission-critical environments. It also requires skills that many organisations in our sector don't have. In the tech industry, it's common to have an open source programme office that helps teams to use and contribute to open source. In our sector, only a few organisations have one, though luckily that number is growing.

#### Some software companies are cutting those roles at the moment.

Then we should hire them!

### AI and the grid

#### How much is the growth of data centres affecting you?

There's lots of disruption. The need for data centres was already growing, and I think that will only speed up in the next decade. They consume a lot of energy, and they need to be connected and supplied. That puts more pressure on a transition that already includes electric vehicles and moving from gas heating to electric. Grid simulations and forecasting can help by increasing the capacity that's available.

But AI is also an opportunity. The systems are getting more complex, and we already use machine learning for forecasting. Deep learning, and maybe in future even foundation models for energy, could take those capabilities to the next level.

#### Do we need to worry about AI models hallucinating power cuts?

That's a big topic, because this is critical infrastructure. We need guardrails, and the EU's AI Act will require more of them. I think open source and open models can play an important part there.
