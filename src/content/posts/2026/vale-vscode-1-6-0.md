---
title: 'Vale VSCode 1.6.0: upstream release monitoring'
publishDate: 2026-01-01T00:00:00.000Z
author: Chris Ward
categories:
  - tech
tags:
  - Vale
  - VS Code
  - Open Source
summary: >-
  Vale VSCode 1.6.0 adds monitoring of new Vale and Vale Language Server releases, so the extension is checked against upstream changes sooner.
---

%% TODO: Set the real publishDate (currently a placeholder). %%

[Vale VSCode](/software/vale-vscode) is the Visual Studio Code extension for [Vale](https://vale.sh/), the prose linter. [Version 1.6.0](https://github.com/ChrisChinchilla/vale-vscode/releases/tag/v1.6.0) is out. It is a small release, and its one change is about how the project keeps up with Vale itself.

## Upstream monitoring

The extension relies on two upstream projects: the Vale command line tool and the [Vale Language Server](https://github.com/vale-cli/vale-ls). When either changes, the extension may need updating, for example to bump the language server version it downloads.

The release adds monitoring of new releases of both projects. The project notes describe a weekly scheduled task that reviews new releases and records the last versions it looked at. It pushes a branch and sends a notification, but never opens a pull request, so a person still decides what changes.

%% TODO: Confirm how the monitoring is set up and whether you want this much detail. The release notes only say "Vale upstream monitoring" (PR #142); this section comes from `.claude/notes/upstream-watch.md` in the project. %%

## What it means for you

You shouldn't see any difference in the extension from this change. The aim is that support for new Vale releases arrives sooner. The first recorded review covered Vale 3.27.0 to 3.29.0 and found that most changes needed no extension work, because the `vale` binary handles them.

%% TODO: The project notes say `typst` and `markdoc` were added to the `vale.startOnLanguages` default, but the release notes don't list it and I couldn't confirm it shipped in 1.6.0. Check, and add a line here if it did. %%

## Try it

Install or update from the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=chrischinchilla.vale-vscode). You need VS Code 1.109.0 or later and Vale 3.10.0 or later. See the [README](https://github.com/ChrisChinchilla/vale-vscode#readme) for setup, and the [release notes](https://github.com/ChrisChinchilla/vale-vscode/releases/tag/v1.6.0) for the full changelog.
