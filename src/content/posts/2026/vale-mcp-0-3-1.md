---
title: 'Vale MCP 0.3.1: more text formats and a TypeScript 7 build fix'
publishDate: 2026-01-01T00:00:00.000Z
author: Chris Ward
categories:
  - tech
tags:
  - Vale
  - MCP
  - AI
  - Open Source
summary: >-
  Vale MCP 0.3.1 accepts more text formats in check_text, updates install links for Vale's new repository location, and builds with TypeScript 7.
---

%% TODO: publishDate above is a placeholder. Set the real date at review. %%

[Vale MCP](/software/vale-mcp) is an MCP server that lets AI assistants such as Claude Desktop and Cursor lint text with [Vale](https://vale.sh/). [Version 0.3.1](https://github.com/ChrisChinchilla/Vale-MCP/releases/tag/v0.3.1) is a small release that follows changes in Vale itself.

## More text formats

Vale 3.28 and 3.29 read reStructuredText, AsciiDoc, Markdoc, LaTeX and Typst without extra tools. The `text_file_ext` option of `check_text` now accepts the matching extensions: `rst`, `adoc`, `tex` and `typ`.

CI now tests against Vale 3.29.0, up from 3.27.0.

%% TODO: Confirm whether Markdoc has an extension that `text_file_ext` accepts (the release notes list only rst, adoc, tex and typ), and whether users need Vale 3.28 or later for these formats. %%

## Vale's new home

Vale has moved to `vale-cli/vale`. The install help links in Vale MCP now point there.

## Build fix

The project now builds with TypeScript 7. `tsconfig.json` lists `types: ["node"]` to make that work. This affects people building from source, not people running the published package.

## Try it

```bash
npx vale-mcp@latest
```

See the [README](https://github.com/ChrisChinchilla/Vale-MCP#readme) for setup, and the [release notes](https://github.com/ChrisChinchilla/Vale-MCP/releases/tag/v0.3.1) for the full list of changes.
