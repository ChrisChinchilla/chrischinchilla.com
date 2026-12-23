---
player_embed: 74e9eb77-8d74-44b7-a4b0-21fe08bb9d08
categories:
  - tech
title: Enjoy a better, fairer experience browsing the web with Rewarded Interest
summary: >-
  I speak with Thede Loder, co-founder and CTO of Rewarded Interest, about
  making cookie banners disappear, giving people a say in who tracks them, and
  paying them a share of the ad spend when they agree to it.
publishDate: '2026-12-23T00:00:00.000Z'
tags:
  - Privacy
  - Advertising
  - Browsers
  - Startups
---

For this episode of the Tech Lounge, I spoke with Thede Loder, co-founder and CTO of [Rewarded Interest](https://rewardedinterest.com). There have been several projects over the years that aim to help you monetise your data as you browse the internet. Rewarded Interest's approach is through cookie banners and consent preferences, and I wanted to know how it's different. Instead of a sponsor, it seems appropriate to mention that there are [other ways you can support me and the show](/support), which is highly appreciated in the current market. This is a condensed Q&A of our conversation.

### Getting rid of cookie banners

#### What is Rewarded Interest?

It's the name of both the company and our first product, which is a browser extension for Chrome. We call it a personal consent agent, and its job is to represent you, the consumer. Our goal is to be wherever you are, so that we can represent your intent around privacy, and whether and how you want to receive personalised ads.

In Europe especially, many websites are legally required to get your permission before they track you for marketing and analytics, or store something like a cookie on your device. There are easily 100 companies making the consent management platforms (CMPs) that publishers use to get that permission, and we experience them as cookie pop-ups. That leads to consent fatigue. We help get rid of it, and increase your confidence that your choices are going to be respected.

#### There are already tools that skip cookie banners, such as Consent-O-Matic, and others like Brave that tried rewards. Where do you fit in?

Our aim is to do all of those things better than the rest of them do. For example, some extensions turn on Global Privacy Control (GPC), a simple on or off flag that tells every website not to track you or sell your data. We include that, but you can choose it site by site.

We share two goals with [Consent-O-Matic](https://addons.mozilla.org/en-US/firefox/addon/consent-o-matic), which are making the banners go away and passing your choices on to the consent platforms. We want to do that in spades. We communicate directly with a CMP if we have an integration for it, we send GPC if your policy calls for it, and we support the ad industry's Transparency and Consent Framework, with the Global Privacy Platform coming soon.

#### Does it work with European rules?

About two years ago, when we were first delving into this, we spoke with various ex-regulators, including from the CNIL in France and the CMA in the UK. Unofficially, as no one can go on record, what we heard from most of them was that this is what they were trying to achieve. You deliberately install something to express your consent, and make your choices during onboarding. That's a better time to think about privacy than when a dialogue hits you in the face while you're trying to do something else.

### How the rewards work

#### If I visit a page full of ads, do you block them and replace them with your own?

No. Some ad blockers and browsers do that. They block a publisher's ads, resell the space and take the money, which essentially robs the publisher. We're not an ad blocker, and we don't want to harm publishers or ad networks.

A lot of good content on the open web depends on a verifiable record of consent. Without it, publishers can only show contextual ads, such as a spatula next to an article about grilling bratwurst. Targeted ads cost more and perform better, so if you're OK with being targeted, the publisher earns more. We want them to sell their existing inventory through their existing channels, but with an ID that says you agreed to it, and with advertisers paying you for access to it.

#### So what happens when I visit a site?

If we have your permission, the extension publishes an ID that looks and behaves an awful lot like a cookie, although it isn't kept in the browser's cookie store. It gets passed along in the bid request, which is the auction advertisers use to place their ads. Publishers don't need to do anything.

Only the ad buyers that have agreed to our contract terms and privacy requirements can decode that ID. To everyone else, it looks like a random number that changes every time you visit somewhere. So our users are untrackable to anybody who hasn't agreed to pay them. You could think of it as collective bargaining. The consumer gets 5% of what the ad placement cost.

#### And you offset that 5% by saying your users will convert better?

Yes. There have been compelling studies showing that targeted ads outperform untargeted ones by something like 50%. If one of our users shows up on a publisher's site, that publisher should make more money, even after everybody else in the value chain gets their little bit and we share with the consumer.

#### What if I already use an ad blocker?

We probably won't conflict with it. But if no one can deliver an ad to you, your ID probably won't be used, and that's the way it should be. Nobody wants advertisers paying for an ad that then gets blocked.

#### What could someone realistically earn?

We have a two-step value proposition, and the rewards are the second step. We need a critical mass of users before the ad-buying platforms start to buy. They tell us that's somewhere around 50,000 to 100,000, and by a million I think every one of them will want to reach our audience. For now, the value is that the banners go away and we block the trackers you haven't agreed to.

Once the rewards begin, it depends on the price of the ads you see. Advertisers spend more to reach households with more discretionary income. It might be as little as $15 a year, or $200 for a dual-income household in a very high income bracket. Nobody should be getting rich renting out their ID. You get a little bit of cash, but you also get a say in the matter.

### Trust and identity

#### Why should I trust you?

It's a great question, because ad tech is either not known about at all, or known about and disliked. The industry hasn't been too forthright about what it's been doing with consumers for more than 20 years. It's a swamp. There's nothing about our model that we have to hide, and we've published a lot of detail about how the sausage is made in digital advertising, and how we fit in.

Most consumers have a target on their back, like a piece of paper stuck on with tape. They don't know it's there, and they can't take it off. We block all those other forms of ID, so the only one left is ours. That gives you a monopoly on the ability to be identified, and you can charge ad tech for it.

#### What do you collect, and is that ID stored locally or sent to you?

We collect no more data than we need to operate the service. All we share is the ID plus your consent, with no other data attached.

Every once in a while, the extension calls our back end and gets a new allotment of IDs. The underlying ID is called a CMAID, or Consumer Mediated Advertising Identifier. What websites see is always a new number, but our partners can decode it back to a fixed ID. You can also press the plunger and detonate it. That disassociates any data that was connected to your browser or devices, and you get a new ID that's never been seen before.

#### How do you make money?

We only make money when our consumers make money, so our interests are highly aligned.

### Do people care?

#### There's been a long-term promise of controlling and monetising your identity. It's never been realised, as it's too complicated, or most people don't actually care. What's different now?

We feel that people will if it's made convenient. The idea behind GDPR and the ePrivacy Directive, that consumers need awareness and should give informed consent, is absolutely correct. The way the industry chose to implement it gave us death by a thousand cookie banners. With an agent, you make your choices once or twice, maybe with a few differences for specific sites, and then it just works.

Privacy also gets treated as binary, where you either have it or you don't. There are shades of grey that depend on your preferences, and we make sure that the shade represents your choices.

#### I used to get very relevant ads on Instagram, and reached a point where I didn't actually mind them. Do you find that with others?

We ran a focus group with about 45 undergraduates, and it ran the gamut. There were the privacy actives, who say no on every banner, install blockers and regularly toss their cookies. The majority were deliberate about what they disclose and when. The third group said they didn't care, and some of those felt there wasn't much they could do about it, which is a shame.

But what really blew me away was that about five of them said they go on Facebook and Instagram to discover new products, because the ads are so good. At the moment, we're aiming at people who care about their time and convenience, and want to feel a bit more in control. When the rewards start, I think we'll have a much broader appeal.

### Where it came from, and what's next

#### Why did you want to create this?

I was the 12th employee at Match.com, and the last thing I did there was implement the billing system. At the time, there were rabid debates about whether anyone would ever trust the internet enough to buy things on it. Then the card companies took the risk away from consumers, and e-commerce took off.

I went back to grad school and studied information economics. This was around 2002 and 2003, when spam was really bad, and I was getting a deluge of it on the mail server I ran at home. I was in a great class with [Marshall Van Alstyne](https://www.bu.edu/questrom/profile/marshall-van-alstyne/), and realised that spam is basically untargeted marketing. If you raise the cost of getting the targeting wrong, and lower the cost of the information needed to get it right, then people mostly receive messages that are valuable to them. That became [Boxbe](https://en.wikipedia.org/wiki/Boxbe), which was permission-based marketing over email. We got it to about a million users, and it was sold in 2012.

I then spent the better part of eight years in email security, where I ran across GDPR. I thought that consumers having data rights could be the beginning of permission-based marketing again.

#### And how did that become a company?

I started pitching the idea to people at Google, and eventually worked my way to Scott Spencer, who built Google's ad exchange and is now my business partner. The first time, he loved the idea but couldn't do it. I went off and did other things for two years, then reached back out in 2023. He also felt that consumers had been getting a raw deal, and that everybody can win if you're transparent with them. We got going that April.

We had a prototype in autumn 2024, and closed our pre-seed round in January 2025. We spent most of that year turning the prototype into something real with our first 200 users, and formally launched in January 2026.

#### What's next?

Growth. We need to build the first side of a two-sided network, so we're considering a limited reward for members who bring in other members. Once people have it installed, we fade into the background, so we'll probably get a little bit noisier, with some soft nudges to tell somebody else about it.

#### That's a delicate line to tread. I've paid for VPNs that keep trying to sell me more things.

It is. And some of the free ones track your IP address, use cookies and sell all that data, which is really ironic. What I love about what we're doing is that we don't have to hide anything.

### Wrapping up

You can find out more about Rewarded Interest at [rewardedinterest.com](https://rewardedinterest.com). We recorded this conversation in early 2026, when it was only available for Chrome. The website now also lists Edge and Brave, plus an app for iPhone and iPad.
