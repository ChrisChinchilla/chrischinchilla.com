---
player_embed: 1592d3c3-e15b-42cf-b67a-5eb2c0c8e820
categories:
  - tech
title: AI and tech writing with Selvaraaju Murugesan
summary: >-
  I speak with Selvaraaju Murugesan of Kovai.co, the company behind Document360,
  about writing documentation for machines as well as people, and how AI changes
  the technical writer's job.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - Technical Writing
  - AI
  - Writing
  - Documentation
---

For this episode of the Tech Lounge, I spoke with Selvaraaju Murugesan, a data scientist at Kovai.co, the company behind [Document360](https://document360.com). He also spent time managing its technical documentation team, so he sees AI and technical writing from both sides. It's a subject close to my heart. We recorded this in March 2025, a while before I published it, so some of the tools have moved on, but the advice still holds up. This episode is sponsored by [Sudowrite](https://go.chrischinchilla.com/sudowrite), an AI writing tool for fiction. This is a condensed Q&A of our conversation.

### Writing for two audiences

#### How do chatbots change what technical writers do?

Traditionally, someone types keywords into your documentation site, finds the right article, and reads it. The technical writer has a one-to-one connection with the audience. That's not happening any more. A chatbot now sits between the documentation and the user, and the answer it gives isn't the exact words you wrote. It's paraphrased, and it might use synonyms. So the responsibility changes slightly, because you now have to cater for the AI as well.

Writing for a human is also very different to writing for AI. We've always written for the audience's attention span, so we try to be concise and precise. Generative AI loves lots of text. Meanwhile, audiences are changing too. After years of short posts and short videos, they want an answer quickly, and chatbots suit that trend.

#### People have always preferred to ask questions, so documentation was a bit of a compromise. Where does this end up?

What's the end goal of documentation? Most of your users are trying to accomplish a task, and they're stuck. If a chatbot can give the right answer, why not automate the task from end to end? Maybe there's a button that says "take action", and it does what the documentation says. If it needs something only a human can provide, such as an API key, it asks for it. That would fundamentally change how we value our work, because we'd be helping people to finish the task.

The other change is that most documentation is generic, but I have a very specific use case. I want to configure a custom domain with my SSL certificate in my environment. Documentation will be able to adapt to that.

### Less drudgery, more responsibility

#### What happens to work such as taking screenshots?

I've seen people waste time drawing boxes and arrows on screenshots. You could give a tool access through a service account, and it can take the screenshots, apply your company's image style guide, and add them to the page. When it finds that one is outdated, it can go and take it again.

I believe technical writers will focus more on the writing, asking better questions of stakeholders, and making sure they cover all the nuances of a feature, rather than fixing typos, screenshots, and formatting.

#### Some people like doing the small jobs. What will replace them?

I understand that, but it's mundane work, and you can automate it. Some responsibilities will go away, and new ones will be added.

One is that technical writers are the gatekeepers of the source of truth. If you put a chatbot on top of your documentation, someone has to evaluate its answers. You write test cases, you know what the correct answer is, and you work out whether to refactor the content, change the system prompt, or change the model.

Another is identifying gaps in knowledge. If someone searches for "SSO", you have no idea whether they want to configure it or find out what it is. When they ask a chatbot a full question, you understand their intent. You can then create or update content quickly to suit what customers need. Now imagine doing that for a company in 16 countries, with documentation in several languages. Without AI, it's very hard at that scale.

### Tools to learn

#### Which tools should technical writers look at?

For automating user interfaces, Playwright is good, and so is Selenium. Then there are the newer agents that can use a computer, from companies such as Anthropic and OpenAI.

For evaluating responses, look at open source frameworks such as [OpenAI Evals](https://github.com/openai/evals) and [Ragas](https://github.com/vibrantlabsai/ragas). Technical writers should understand what these are and try to use them day to day. For creating content, I find Claude better tuned than OpenAI's models, which feel a lot more robotic. And learn the fundamentals of prompt engineering.

### Making content AI-friendly

#### How can writers make their content work better for these tools?

Let me start with tables. Humans love them, because they reduce redundancy and are easy to understand. Large language models find them hard to parse, and if you merge a few columns or rows, they're completely lost. The same goes for tick marks and crosses, or a table with "Y" and "N" in it. A human knows what those mean, but a machine might not unless you add a legend.

Then look at titles. You can't use something generic such as "Pricing". Pricing for what? Keep article titles simple, but add enough context for the tool to understand them.

#### You also mentioned chunking. Why does that matter to writers?

Most chatbots use retrieval-augmented generation, which splits your content into chunks, finds the few that match a question, and sends them to the language model. Let's say it picks a chunk that starts with the word "it". What does "it" refer to? The answer might be in the previous paragraph, which wasn't picked. So instead of using a pronoun, repeat the subject. That goes against the ethos of technical writing, because that's what pronouns are for.

#### Isn't most of that what we should have been doing anyway, for people arriving from search or using a screen reader?

Exactly. After ChatGPT, everybody jumped on it, but the ideas aren't all new. What's changed is who's consuming the content. I read a report recently that said search volume had gone down across most search engines, because tools such as ChatGPT and Perplexity are taking a share.

### The next opportunities

#### What are the opportunities for technical writers now?

They need to embrace this new wave of technology, focus on writing, and let AI take over the rest. Most companies have a style guide, and a lot of their knowledge is in meetings. You can give all of that to an AI tool, apply the style guide, and have the first draft of an FAQ or a troubleshooting guide within seconds.

Then you review and correct it, and move up the value chain. Instead of being only a technical writer, you do the job of an editor or a strategist, which AI can't do at this point. You're the subject matter expert, so use that to your advantage.

#### Are there enough of those jobs for everyone?

That comes down to how the economy works. It used to take 10 people to dig up a road, and now it takes one person operating a machine. It's more efficient.

But I think people should focus on honing their fundamental writing skills, because I feel those are being eroded. Paul Graham wrote an essay called [Writes and Write-Nots](https://paulgraham.com/writes.html), which argues that the world will be divided into people who can write and people who can't. If you can't put what you think into words, you're not thinking clearly.

We're also not mentoring newcomers on how to write. It's lazy to rely on a machine for something you don't know how to do. If you know how to do it, and you use the tool to be more efficient, then that's better. You need to be a master of your trade.
