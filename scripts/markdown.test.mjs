import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import negotiate from '../netlify/edge-functions/markdown.ts';
import { listingLink } from '../src/utils/markdown-listing.ts';
import { AGENT_SKILLS_SCHEMA, buildAgentSkillsIndex } from '../src/utils/agent-skills.ts';
import { createListingDateLookup } from '../src/utils/listing-dates.ts';

const origin = 'https://example.com';

test('mixed video listings link both standalone videos and canonical articles', () => {
  const videos = [
    { title: 'Standalone', url: '/videos/one' },
    { title: 'Paired', url: '/blog/2026/two' },
  ];
  assert.deepEqual(
    videos.map((video) => listingLink(video, '/videos', origin)),
    ['- [Standalone](https://example.com/videos/one.md)', '- [Paired](https://example.com/blog/2026/two.md)']
  );
  assert.equal(listingLink({ title: 'Talk', url: '/events' }, '/events', origin), undefined);
});

test('listing links escape unmatched brackets and inline formatting', () => {
  const article = { title: 'Replex.Io [Audio *clip*', url: '/blog/replex' };
  assert.equal(listingLink(article, '/blog', origin), `- [Replex.Io \\[Audio \\*clip\\*](${origin}/blog/replex.md)`);
});

const request = (path, accept = 'text/markdown', method = 'GET') =>
  new Request(origin + path, { method, headers: { accept } });
const html = { next: async () => new Response('HTML', { headers: { Vary: 'Origin' } }) };

test('HTML varies on Accept without fetching Markdown', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response('unexpected'));
  const response = await negotiate(request('/cv', 'text/html'), html);
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal(response.headers.get('Vary'), 'Origin, Accept');
  assert.equal(await response.text(), 'HTML');
});

test('excluded, unrelated and lower priority Markdown ranges leave HTML in place', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response('unexpected'));
  for (const accept of [
    'text/html, text/markdown;q=0',
    'text/markdown;q=0',
    'text/markdown-extra',
    'text/html;note="a,text/markdown,b"',
    'text/html;note="a;q=0", text/markdown;q=0.5',
    String.raw`text/html;note="a\",text/markdown,b"`,
    'text/html, text/markdown;q=0.5',
  ]) {
    const response = await negotiate(request('/cv', accept), html);
    assert.equal(await response.text(), 'HTML', accept);
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test('Markdown stays on site and preserves existing cache headers', async (t) => {
  const fetch = t.mock.method(
    globalThis,
    'fetch',
    async () => new Response('# Page', { headers: { Vary: 'Origin', 'X-Robots-Tag': 'noindex' } })
  );
  const response = await negotiate(request('//other.example/page/?q=1'), html);
  const [url, options] = fetch.mock.calls[0].arguments;
  assert.equal(url.href, origin + '//other.example/page.md');
  assert.equal(options.redirect, 'manual');
  assert.equal(response.headers.get('Vary'), 'Origin, Accept');
  assert.equal(response.headers.has('X-Robots-Tag'), false);
  assert.match(response.headers.get('Content-Type'), /^text\/markdown/);
  assert.equal(await response.text(), '# Page');
});

test('HEAD on the homepage returns Markdown headers without a body or duplicate Accept', async (t) => {
  const fetch = t.mock.method(
    globalThis,
    'fetch',
    async () => new Response('# Home', { headers: { Vary: 'Origin, ACCEPT' } })
  );
  const response = await negotiate(request('/', 'text/html;q=0.2, Text/Markdown; Q=0.8', 'HEAD'), html);
  assert.equal(fetch.mock.calls[0].arguments[0].href, origin + '/index.md');
  assert.equal(response.headers.get('Vary'), 'Origin, ACCEPT');
  assert.equal(response.body, null);
});

for (const [name, fetchMarkdown] of [
  ['missing file', async () => new Response(null, { status: 404 })],
  ['redirect', async () => Response.redirect('https://other.example/')],
  [
    'network error',
    async () => {
      throw new TypeError('fetch failed');
    },
  ],
]) {
  test(`HTML fallback preserves Vary on ${name}`, async (t) => {
    const fetch = t.mock.method(globalThis, 'fetch', fetchMarkdown);
    const response = await negotiate(request('/cv'), html);
    assert.equal(fetch.mock.callCount(), 1);
    assert.equal(response.headers.get('Vary'), 'Origin, Accept');
    assert.equal(await response.text(), 'HTML');
  });
}

test('agent skills index matches the published SKILL.md files', () => {
  const dir = path.resolve('public/.well-known/agent-skills');
  const index = buildAgentSkillsIndex(dir);
  assert.equal(index.$schema, AGENT_SKILLS_SCHEMA);
  assert.ok(index.skills.length > 0);
  for (const skill of index.skills) {
    const bytes = fs.readFileSync(path.join(dir, skill.name, 'SKILL.md'));
    assert.equal(skill.digest, `sha256:${createHash('sha256').update(bytes).digest('hex')}`);
    assert.equal(skill.url, `/.well-known/agent-skills/${skill.name}/SKILL.md`);
    assert.equal(skill.type, 'skill-md');
  }
});

test('agent skills index rejects a skill whose name does not match its folder', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agent-skills-'));
  fs.mkdirSync(path.join(dir, 'good-name'));
  fs.writeFileSync(path.join(dir, 'good-name', 'SKILL.md'), '---\nname: other-name\ndescription: Test.\n---\n');
  assert.throws(() => buildAgentSkillsIndex(dir), /frontmatter name/);
  fs.rmSync(dir, { recursive: true });
});

test('listing pages take the newest past date of the entries they list', () => {
  const item = (type, url, date, extra = {}) => ({
    type,
    url,
    date,
    id: url.split('/').at(-1),
    title: url,
    summary: '',
    tags: [],
    categories: [],
    ...extra,
  });
  const lookup = createListingDateLookup({
    items: [
      item('blog', '/blog/2026/a', '2026-01-10', { tags: ['AI'], categories: ['tech'] }),
      item('blog', '/blog/2025/b', '2025-03-01', {
        modifiedDate: '2026-02-01',
        tags: ['Writing'],
        categories: ['writing'],
      }),
      item('events', '/events', '2026-01-20'),
      item('events', '/events', '2099-01-01'),
      item('videos', '/blog/2026/a', '2026-03-01'),
    ],
    types: [
      { slug: 'blog', listUrl: '/blog' },
      { slug: 'events', listUrl: '/events' },
      { slug: 'videos', listUrl: '/videos' },
    ],
    categories: ['tech', 'writing'],
    slug: (tag) => tag.toLowerCase(),
    today: '2026-06-01',
  });
  assert.equal(lookup('/'), '2026-03-01');
  assert.equal(lookup('/blog'), '2026-02-01', 'a substantive update counts');
  assert.equal(lookup('/blog', ['a']), '2026-01-10');
  assert.equal(lookup('/blog/3', ['b']), '2026-02-01');
  assert.equal(lookup('/blog/3', []), undefined);
  assert.equal(lookup('/tech/blog/2', ['a']), '2026-01-10');
  assert.equal(lookup('/blog/tag/4', ['AI']), '2026-01-10');
  assert.equal(lookup('/blog/2026/a'), '2026-01-10', 'an entry page, not the paired video');
  assert.equal(lookup('/blog/tag/ai'), '2026-01-10');
  assert.equal(lookup('/blog/3'), undefined, 'never guess a page date from the entire section');
  assert.equal(lookup('/blog/tag/4'), undefined);
  assert.equal(lookup('/events'), '2026-01-20', 'upcoming events are ignored');
  assert.equal(lookup('/tech'), '2026-01-10');
  assert.equal(lookup('/writing/blog'), '2026-02-01');
  assert.equal(lookup('/support'), undefined);
});

test('internal links to built pages get a trailing slash; everything else is left alone', async () => {
  const { addTrailingSlashes } = await import('../src/utils/trailing-slash-links.mjs');
  const pages = new Set(['/blog', '/blog/2023/post']);
  const html = [
    '<a href="/blog">',
    '<a href="/blog/2023/post#intro">',
    '<a href="https://chrischinchilla.com/blog?x=1">',
    '<a href="/blog/">',
    '<a href="/">',
    '<a href="/blog/2023/post.md">',
    '<a href="/old-redirected">',
    '<a href="https://example.com/blog">',
  ].join('');
  assert.equal(
    addTrailingSlashes(html, (p) => pages.has(p)),
    [
      '<a href="/blog/">',
      '<a href="/blog/2023/post/#intro">',
      '<a href="https://chrischinchilla.com/blog/?x=1">',
      '<a href="/blog/">',
      '<a href="/">',
      '<a href="/blog/2023/post.md">',
      '<a href="/old-redirected">',
      '<a href="https://example.com/blog">',
    ].join('')
  );
});
