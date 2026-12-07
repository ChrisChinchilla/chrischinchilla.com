---
title: 'Vale MCP 0.4.0: install packages for more clients and simpler config'
publishDate: 2026-12-07T00:00:00.000Z
author: Chris Ward
categories:
  - tech
tags:
  - Vale
  - MCP
  - AI
  - Open Source
summary: >-
  Vale MCP 0.4.0 adds install packages for Claude Desktop, Claude Code, Cursor, Codex and Gemini CLI, finds your Vale config without extra settings, and fixes how an empty or wrong config path was handled.
---

%% TODO: publishDate is a placeholder. Set the real date at review. %%

[Vale MCP](/software/vale-mcp) is an MCP server that lets AI assistants such as Claude Desktop and Cursor lint text with [Vale](https://vale.sh/). [Version 0.4.0](https://github.com/ChrisChinchilla/Vale-MCP/releases/tag/v0.4.0) makes it easier to install in more clients, and easier to configure.

## Install packages for more clients

Until now you installed Vale MCP by editing a client's JSON config. This release adds packages for:

- Claude Desktop, as a `.mcpb` bundle attached to each GitHub release
- Claude Code, as a plugin and marketplace
- Cursor, as a plugin
- Codex, as a plugin
- Gemini CLI, as an extension

The server's prompts also become slash commands in clients that support them. There are also listings in the MCP Registry (`server.json`) and on Glama.

%% TODO: The README says the Cursor plugin isn't in the Cursor marketplace yet. Confirm whether to say that here, and whether the Codex plugin and Glama listing are live. %%

All of these are generated from one source (`packaging/metadata.json`, `package.json` and the server itself), so the manifests should not drift apart. `npm run package` regenerates them and `npm run package:check` fails if they are stale. CI runs that check.

## Config is found for you

You no longer need to set `VALE_CONFIG_PATH`. Unless you set it, Vale finds your config files itself, including one that exists only in your home directory.

Two bugs in how the setting was handled are fixed:

- An empty `VALE_CONFIG_PATH` used to make every check report no issues. It now behaves as if unset.
- A path that doesn't exist used to give an empty result. It is now an error.

`vale_status` and the `vale://config` resource now show why a config can't be loaded, and list every config Vale combines. `vale_sync` resolves relative packages beside the `VALE_CONFIG_PATH` file.

## Release and build changes

- The publish workflow now also uploads the `.mcpb` file, and publishes stable releases to the MCP Registry, in separate jobs after npm.
- `npm run build` and `npm run package:mcpb` work on Windows as well as macOS and Linux, and CI checks packaging on Windows.

## Try it

```bash
npx vale-mcp@latest
```

You still need Vale installed. See the [README](https://github.com/ChrisChinchilla/Vale-MCP#readme) for setup in each client, and the [release notes](https://github.com/ChrisChinchilla/Vale-MCP/releases/tag/v0.4.0) for the full list of changes.
