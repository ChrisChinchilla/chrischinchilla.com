// Self-check for html-to-markdown.ts: `node src/utils/html-to-markdown.check.ts`
import assert from 'node:assert/strict';

import { bodyToMarkdown, htmlToMarkdown, resolveMarkdownLinks, SPONSOR_SLOT } from './html-to-markdown.ts';

const origin = 'https://example.com';

assert.equal(
  resolveMarkdownLinks('[Docs](/docs) ![Photo](photo.png) `[Example](/local)`', new URL('/blog/post', origin)),
  '[Docs](https://example.com/docs) ![Photo](https://example.com/blog/photo.png) `[Example](/local)`'
);

const md = await htmlToMarkdown(
  [
    '<h2 id="intro"><a class="heading-link" href="#intro">Intro</a></h2>',
    '<p>See <a href="/blog/x">a post</a> and <img src="/img/a.png" alt="A">.</p>',
    '<p><img __ASTRO_IMAGE_="{&#x22;src&#x22;:&#x22;../a.png&#x22;,&#x22;alt&#x22;:&#x22;Menu&#x22;}"></p>',
    '<iframe src="//www.youtube.com/embed/abc"></iframe>',
    '<table><thead><tr><th>A</th></tr></thead><tbody><tr><td>1</td></tr></tbody></table>',
  ].join('\n'),
  origin
);

assert.match(md, /^## Intro$/m, 'heading self-links are unwrapped');
assert.match(md, /\[a post\]\(https:\/\/example\.com\/blog\/x\)/, 'relative links become absolute');
assert.match(md, /!\[A\]\(https:\/\/example\.com\/img\/a\.png\)/, 'relative images become absolute');
assert.match(md, /\(Image: Menu\)/, 'unresolved local images keep their alt text');
assert.match(md, /\[Embedded content\]\(https:\/\/www\.youtube\.com\/embed\/abc\)/, 'embeds become links');
assert.match(md, /\| A \|/, 'tables survive');

const withSlot = await bodyToMarkdown(`<p>One</p>${SPONSOR_SLOT}<p>Two</p>`, origin, 'SPONSOR');
assert.equal(withSlot, 'One\n\nSPONSOR\n\nTwo', 'sponsor goes at the slot');
assert.equal(await bodyToMarkdown('<p>One</p>', origin, 'SPONSOR'), 'One\n\nSPONSOR', 'sponsor goes at the end');

console.log('html-to-markdown self-check passed');
