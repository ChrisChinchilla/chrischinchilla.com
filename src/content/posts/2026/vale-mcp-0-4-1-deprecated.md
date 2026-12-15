---
title: 'Vale MCP 0.4.1: deprecated in favour of the built-in vale mcp'
publishDate: 2026-12-16T09:00:00.000Z
author: Chris Ward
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

%% TODO: publishDate is a placeholder. Set the real date at review. %%

[Vale MCP](/software/vale-mcp) is deprecated and no longer maintained. [Version 0.4.1](https://github.com/ChrisChinchilla/Vale-MCP/releases/tag/v0.4.1) is the last release.

## Why

Vale 3.31 and later has a built-in MCP server, started with `vale mcp`. Vale MCP no longer needs to exist as a separate package. The built-in server is experimental.

%% TODO: Add your own reason or context for deprecating, and say whether the built-in server covers everything Vale MCP did (tools, the `vale://config` resource, prompts). The release notes do not say. %%

## What changed in 0.4.1

- The server prints a deprecation notice on start and sends it to clients as its instructions.
- The Claude Code plugin and marketplace entry (`plugin/` and `.claude-plugin/`) are removed. They were never released.

%% TODO: The release notes cover only 0.4.1. Decide whether to mention 0.4.0 (7 December), which added install packages for more clients and config discovery fixes. %%

## How to migrate

First, check that your Vale has the built-in server:

```bash
vale mcp --help
```

Then change your client's MCP configuration. Replace the command `npx` with the argument `vale-mcp@latest` by the command `vale` with the argument `mcp`.

`vale mcp` reads `VALE_CONFIG_PATH`. Set it if your client doesn't start servers in your project.

%% TODO: Add an example client config snippet if you want one, and confirm the Vale install or upgrade instructions to link to. %%

## More

See the [release notes](https://github.com/ChrisChinchilla/Vale-MCP/releases/tag/v0.4.1) for the full details.
