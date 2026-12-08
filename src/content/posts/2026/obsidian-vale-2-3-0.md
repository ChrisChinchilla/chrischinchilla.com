---
title: 'Obsidian Vale 2.3.0: dependency security updates'
publishDate: 2026-12-01T00:00:00.000Z
author: Chris Ward
categories:
  - tech
tags:
  - Vale
  - Obsidian
  - Open Source
summary: >-
  Obsidian Vale 2.3.0 is a maintenance release that updates three npm dependencies and adds no new features.
---

[Obsidian Vale](/software/obsidian-vale) is a plugin that shows [Vale](https://vale.sh/) prose linting issues inline in Obsidian. [Version 2.3.0](https://github.com/ChrisChinchilla/obsidian-vale/releases/tag/2.3.0) is out.

## Upstream monitoring

The extension relies on one upstream projects, the Vale command line tool.

The release adds monitoring of new releases for the project. The project notes describe a weekly scheduled task that reviews new releases and records the last versions it looked at. It pushes a branch and sends a notification, but never opens a pull request, so a person still decides what changes.

## What changed

This is a maintenance release. It bumps three npm dependencies, with the update coming from Dependabot's grouped update for the project's npm packages ([pull request 18](https://github.com/ChrisChinchilla/obsidian-vale/pull/18)).

There are no new features or changed settings in the release notes, so you don't need to change anything in your Vale configuration.

## Updating

If you installed manually, download the latest release from the [releases page](https://github.com/ChrisChinchilla/obsidian-vale/releases/tag/2.3.0) and replace the files in your vault's `.obsidian/plugins/obsidian-vale/` folder. If you use [BRAT](https://github.com/TfTHacker/obsidian42-brat), it should pick up the new version for you.

The plugin needs Obsidian 1.7.0 or later, and Vale installed and configured on your system.
