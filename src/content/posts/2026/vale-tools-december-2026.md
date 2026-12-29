---
title: 'Vale tool updates: Vale MCP 0.3.1, Vale VSCode 1.6.0 and Obsidian Vale 2.3.0'
publishDate: 2026-12-02T00:00:00.000Z
author: Chris Ward
image: articles/vale-tools-workshop-chinchilla.jpg
categories:
  - tech
tags:
  - Vale
  - MCP
  - AI
  - VS Code
  - Obsidian
  - Open Source
summary: >-
  Releases of three Vale tools: Vale MCP 0.3.1 accepts more text formats, Vale VSCode 1.6.0 adds upstream release monitoring and starts on Typst and Markdoc files, and Obsidian Vale 2.3.0 updates dependencies.
---

[Vale](https://vale.sh/) 3.28 and 3.29 added support for more text formats and the project moved to `vale-cli/vale`. Three of the Vale tools I maintain have new releases that follow those changes.

## Vale MCP 0.3.1

[Vale MCP](/software/vale-mcp) is an MCP server that lets AI assistants such as Claude Desktop and Cursor lint text with Vale. [Version 0.3.1](https://github.com/ChrisChinchilla/Vale-MCP/releases/tag/v0.3.1) is a small release.

### More text formats

Vale 3.28 and 3.29 read reStructuredText, AsciiDoc, Markdoc, LaTeX and Typst without extra tools. The `text_file_ext` option of `check_text` now accepts the matching extensions: `rst`, `adoc`, `tex` and `typ`.

CI now tests against Vale 3.29.0, up from 3.27.0.

### Vale's new home

The install help links in Vale MCP now point to `vale-cli/vale`.

### Build fix

The project now builds with TypeScript 7. `tsconfig.json` lists `types: ["node"]` to make that work. This affects people building from source, not people running the published package.

### Try it

```bash
npx vale-mcp@latest
```

See the [README](https://github.com/ChrisChinchilla/Vale-MCP#readme) for setup, and the [release notes](https://github.com/ChrisChinchilla/Vale-MCP/releases/tag/v0.3.1) for the full list of changes.

## Vale VSCode 1.6.0

[Vale VSCode](/software/vale-vscode) is the Visual Studio Code extension for Vale. [Version 1.6.0](https://github.com/ChrisChinchilla/vale-vscode/releases/tag/v1.6.0) is mostly about how the project keeps up with Vale itself.

### Upstream monitoring

The extension relies on two upstream projects: the Vale command line tool and the [Vale Language Server](https://github.com/vale-cli/vale-ls). When either changes, the extension may need updating, for example to bump the language server version it downloads.

The release adds monitoring of new releases of both projects. A weekly scheduled task reviews new releases and records the last versions it looked at. It pushes a branch and sends a notification, but never opens a pull request, so a person still decides what changes.

The monitoring changes nothing in how the extension behaves. The aim is that support for new Vale releases arrives sooner. The first review covered Vale 3.27.0 to 3.29.0 and found that most changes needed no extension work, because the `vale` binary handles them.

### Typst and Markdoc support

This release adds `typst` and `markdoc` to the default list for the `vale.startOnLanguages` setting, so opening a Typst or Markdoc file starts Vale, even in a workspace without a Vale config file. Vale 3.29.0 added support for both formats, so make sure your `vale` binary is up to date.

If you've customised `vale.startOnLanguages`, your list replaces the default, so add the two language IDs yourself.

### Try it

Install or update from the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=chrischinchilla.vale-vscode). You need VS Code 1.109.0 or later and Vale 3.10.0 or later. See the [README](https://github.com/ChrisChinchilla/vale-vscode#readme) for setup, and the [release notes](https://github.com/ChrisChinchilla/vale-vscode/releases/tag/v1.6.0) for the full changelog.

## Obsidian Vale 2.3.0

[Obsidian Vale](/software/obsidian-vale) is a plugin that shows Vale prose linting issues inline in Obsidian. [Version 2.3.0](https://github.com/ChrisChinchilla/obsidian-vale/releases/tag/2.3.0) is a maintenance release.

It bumps three npm dependencies, from Dependabot's grouped update for the project's npm packages ([pull request 18](https://github.com/ChrisChinchilla/obsidian-vale/pull/18)). The project also gained the same weekly monitoring of new Vale releases as Vale VSCode.

There are no new features or changed settings, so you don't need to change anything in your Vale configuration.

### Updating

If you installed manually, download the latest release from the [releases page](https://github.com/ChrisChinchilla/obsidian-vale/releases/tag/2.3.0) and replace the files in your vault's `.obsidian/plugins/obsidian-vale/` folder. If you use [BRAT](https://github.com/TfTHacker/obsidian42-brat), it should pick up the new version for you.

The plugin needs Obsidian 1.7.0 or later, and Vale installed and configured on your system.
