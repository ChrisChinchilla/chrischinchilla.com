---
player_embed: d6df1bb4-e093-4f2c-a9ac-146ab5ce1577
categories:
  - tech
title: The PyTorch Foundation with Mark Collier
summary: >-
  I speak with Mark Collier, executive director of the PyTorch Foundation, at
  PyTorchCon in Paris about what PyTorch does, how AI is changing open source,
  and why Safetensors and Helion have joined the foundation.
publishDate: '2026-12-29T00:00:00.000Z'
tags:
  - AI
  - PyTorch
  - Open Source
  - Machine Learning
---

For this episode of the Tech Lounge, I welcomed back Mark Collier. Last time we spoke, he was at the Open Infrastructure Foundation, the home of OpenStack. Now he's executive director of the [PyTorch Foundation](https://pytorch.org/foundation), part of the Linux Foundation, and we met at PyTorchCon in Paris when he was still new to the job. This episode is sponsored by [Tower](https://go.chrischinchilla.com/tower), the Git client for Mac and Windows. This is a condensed Q&A of our conversation.

### From OpenStack to PyTorch

#### How did you end up at the PyTorch Foundation?

I've been involved in open source for almost 20 years, mostly focused on OpenStack, which I helped start in 2010 and which became one of the most popular open source projects for cloud computing. We put it into a non-profit foundation, which later expanded into the OpenInfra Foundation. About a year ago, we merged that into the Linux Foundation, which gave our projects a stable, long-term home. It also gave me and my co-founder, Jonathan Bryce, the chance to work in other areas of open source. He's now executive director of the CNCF, and I was recently appointed to the same role at the PyTorch Foundation.

#### For people new to it, where does PyTorch fit into the AI landscape?

When you use an AI service, there's a model behind it, and that model was almost certainly trained using PyTorch. It's a deep learning framework that AI researchers use during the training phase. Broadly, you can think of AI as having three parts. There's training, then inference, which is serving the model once you've baked it, and then agents, which are long-running loops that call tools and get more use out of the models.

It all comes back to how you created the model in the first place. A training run takes a huge data centre full of GPUs and puts tons of data and tons of compute in. PyTorch manages the coordination of all that. TensorFlow is an equivalent, alternative choice for the same type of work.

### Who uses it

#### I heard in the keynotes that nine out of ten research papers use PyTorch. How do you know?

Thousands of AI research papers are published every year, and the citations say plainly how the research was done and with what tools. It's PyTorch, over and over again. Real-world usage is harder, because with open source you never know every single person using it. But people in the major AI labs come to this conference, ask questions and want to contribute code. They're usually pretty proud of it, and grateful that a mature tool exists so they don't have to reinvent the wheel internally.

#### Do proprietary models use it too?

Yes, it's very much the standard for proprietary labs as well. When a company finishes training a model, it can choose to publish the weights or not. Nothing about PyTorch forces a model to be open. I think it's a good thing that the closed labs use it. The bigger the user and the more complex their use case, the better their feedback, and that improves the project for everyone, including people who want to release their models in the open.

### AI and open source

#### Some people say AI is ruining open source, and others say it's amazing for it. Which is it?

All of the above. I think open source development and communities will look a lot different a year from now, and anyone who says they know exactly how doesn't have that crystal ball. It will need new thinking, new processes and new norms.

On the negative side, people are flooding projects with pull requests for code they didn't write. Maybe it's good, maybe it's not, but as generating code gets cheaper, the people reviewing it are getting overwhelmed by the volume. Part of the social contract of open source is that reviewers can ask why you made a design decision, or what a line of code does. If you didn't write it, you can't necessarily answer. We need to come up with a new equilibrium.

On the positive side, Greg Kroah-Hartman, one of the leading Linux kernel developers, was I think fairly sceptical about these tools six months ago. But something has turned the corner, and they're now doing quality work in identifying bugs and security vulnerabilities. The sceptics weren't wrong back then. The tools are making huge leaps every few weeks and months.

### Safetensors and Helion

#### The foundation announced that Hugging Face is contributing Safetensors. Its page says "ML safer for all". Safe in what way?

When you download a model, probably from Hugging Face, you then want to run it in production. The older file formats used to distribute models weren't as secure, and left open the possibility of untrusted code hidden in the file. You went to run the model and, lo and behold, there was a vulnerability. [Safetensors](https://github.com/huggingface/safetensors) is a file format that helps ensure that what you download and run is what the original author intended.

#### It reminds me of the conversations about software supply chains and Docker images a couple of years ago.

I think that's a pretty good analogy. It's already quite widely adopted, so it doesn't need much of a process change. It's a natural fit for a neutral foundation, because that gives people a clear signal that it will be around for the long term, and encourages more adoption.

#### And what is Helion, which came from Meta?

Teams training models every day run into the difficulty of doing it, so they create new tools and layers of abstraction. They make things easier internally, and then they want to share them with the world. Writing the kernels that run on GPUs and do all that fancy parallel matrix maths is highly complex, even using Triton. [Helion](https://github.com/pytorch/helion) provides a layer of abstraction above Triton, which lowers the barrier for researchers and anyone else who wants to program these systems. It's now a hosted project in the foundation, alongside PyTorch, Ray, vLLM and DeepSpeed.

#### How do you decide what joins the foundation?

It's only been about a year since we became a multi-project foundation, whereas the CNCF has been doing this for more than ten years, so we're wrestling with that as a community right now. I think it's important to have focus, and not add projects just because it's a bigger number. Training, inference and agents is still a pretty big scope, but what PyTorch has historically been strong in, and what's adjacent to it, is something of a North Star.

### What's next

#### If we sat here again in a year, what would you like to have seen?

This is just a hunch, but I think the lines between training and inference will blur. You can already see it with reinforcement learning. Cursor takes open weight models from Kimi, uses reinforcement learning to improve them for coding agents, and can release a new version every five hours instead of every five months. That kind of continuous learning is the holy grail of AI, or dystopian, depending on which sci-fi author you pick. I think we'll see tighter feedback loops between hardware and software, and between creating a model and serving it.

#### Kubernetes and Docker had a loose nautical theme. PyTorch, Helion, Triton… is there a naming theme here too?

That's a good question. It's quite possible there is, and I don't know. I've been in open source a long time, but I'm relatively new to PyTorch and still learning the lore. I'm going to find out.
