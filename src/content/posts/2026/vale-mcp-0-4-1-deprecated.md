---
title: 'Vale MCP 0.4.1: deprecated in favour of the built-in vale mcp'
publishDate: 2026-12-16T09:00:00.000Z
author: Chris Ward
image: articles/vale-mcp-farewell-chinchilla.jpg
categories:
  - tech
tags:
  - Vale
  - MCP
  - AI
  - Open Source
summary: >-
  Vale MCP 0.4.1 deprecates the project. Vale 3.31 and later has a built-in, experimental MCP server, and this post explains how to move to it.
---

[Vale MCP](/software/vale-mcp) is deprecated and no longer maintained. [Version 0.4.1](https://github.com/ChrisChinchilla/Vale-MCP/releases/tag/v0.4.1) is the last release.

## Why

Vale 3.31 and later has a built-in MCP server, started with `vale mcp`. Vale MCP no longer needs to exist as a separate package. The built-in server is experimental. I will move some functionality from Vale MCP to the built-in server and also work on packaging the server for various tools.

## What changed in 0.4.1

- The server prints a deprecation notice on start and sends it to clients as its instructions.
- The Claude Code plugin and marketplace entry (`plugin/` and `.claude-plugin/`) are removed. They were never released.

## How to migrate

First, check that your Vale has the built-in server:

```bash
vale mcp --help
```

Then change your client's MCP configuration. Replace the command `npx` with the argument `vale-mcp@latest` by the command `vale` with the argument `mcp`.

`vale mcp` reads `VALE_CONFIG_PATH`. Set it if your client doesn't start servers in your project.

## More

See the [release notes](https://github.com/ChrisChinchilla/Vale-MCP/releases/tag/v0.4.1) for the full details.
