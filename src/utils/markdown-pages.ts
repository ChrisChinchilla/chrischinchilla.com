// Markdown versions of the site's pages: add `.md` to a page URL (`/` → `/index.md`); listings
// are also at `<listing>/llms.txt`. Served by src/pages/[...mdPath].md.ts and
// src/pages/[...listing]/llms.txt.ts, negotiated for `Accept: text/markdown` by
// netlify/edge-functions/markdown.ts. Entries come from the JSON content API (content-api.ts), so
// its publication policy (externally published = link only) and video data apply here too.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

import { SITE } from '~/config.mjs';
import type { ContentDetail } from '~/shared/content-tools';
import { escapeMarkdownLabel, listingLink, markdownPath } from '~/utils/markdown-listing';
import { byDate, getContentApiData } from '~/utils/content-api';
import { SITE_CATEGORIES, getCategoryContentTypes, getCategoryTypePermalink } from '~/utils/content-categories';
import { bodyToMarkdown, resolveMarkdownLinks } from '~/utils/html-to-markdown';
import { getRandomSponsorMarkdown } from '~/utils/sponsor';
import { servicesMarkdown } from '~/utils/services';
import { formatClock } from '~/utils/video-data';

const origin = SITE.origin;

export interface MarkdownPage {
  /** Site path of the HTML page, no trailing slash (`/` for home). */
  path: string;
  /** Listing pages are also published as `<path>/llms.txt`. */
  listing: boolean;
  /** Listing pages' title, for the "Sections" list in /llms.txt. */
  title?: string;
  render: () => Promise<string>;
}

// Types whose HTML pages use MarkdownLayout, which shows the sponsor block.
const SPONSORED_TYPES = new Set(['blog', 'stories', 'books', 'newsletters', 'music', 'software', 'gear']);
const EXTERNAL_LABEL: Record<string, string> = { podcasts: 'Listen', videos: 'Watch on YouTube' };
const CATEGORY_SAMPLE = 10;

// Static, non-collection pages: read their body from src/pages (imports and self-closing
// components stripped), since an .mdx page has no rendered HTML outside a page render.
export function readStaticPage({ file: filename, path: pagePath }: { file: string; path: string }): {
  title: string;
  body: string;
} {
  const raw = fs.readFileSync(path.resolve(process.cwd(), 'src/pages', filename), 'utf-8');
  const { data, content } = matter(raw);
  const body = content
    // shortcut: only the bare <Services /> is expanded (no ids/level props); parse props if a static page needs them.
    .replace(/^<Services \/>$/m, () => servicesMarkdown())
    .split('\n')
    .filter((line) => !/^import .+ from ['"].+['"];?$/.test(line.trim()) && !/^<[A-Za-z][^>]*\/>$/.test(line.trim()))
    .join('\n')
    .trim();
  return { title: data.title ?? filename, body: resolveMarkdownLinks(body, new URL(pagePath, origin)) };
}

export const STATIC_PAGES = [
  {
    title: 'CV and resume',
    file: 'cv.md',
    path: '/cv',
    summary: 'Work history, publications, talks, and community involvement.',
  },
  {
    title: 'Community and volunteering',
    file: 'community.md',
    path: '/community',
    summary: 'Communities and volunteering efforts Chris organises or contributes to.',
  },
  {
    title: 'Work with me',
    file: 'contact.mdx',
    path: '/contact',
    summary: 'Services offered (writing, editing, video/audio production, workshops) and how to get in touch.',
  },
  {
    title: 'Use this site with AI',
    file: 'ai.md',
    path: '/ai',
    summary:
      'How to connect to the MCP server, WebMCP tools, JSON API, Markdown versions of pages, Agent Skills, and llms.txt.',
  },
];

// gray-matter's YAML dump rejects undefined, so drop empty values.
const withFrontmatter = (body: string, data: Record<string, unknown>): string =>
  matter.stringify(
    `${body.trim()}\n`,
    Object.fromEntries(
      Object.entries(data).filter(([, v]) => v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0))
    )
  );

const videoMarkdown = (detail: ContentDetail): string[] =>
  (detail.videos ?? []).flatMap((video) => [
    `## ${video.role === 'primary' ? 'Video version' : 'Related video'}: [${escapeMarkdownLabel(video.title)}](${video.watchUrl})`,
    ...(video.chapters.length
      ? ['', 'Chapters:', '', ...video.chapters.map((c) => `- ${formatClock(c.start)} ${c.label}`)]
      : []),
    ...(video.transcript
      ? [
          '',
          `### Transcript${video.transcript.source === 'auto-generated' ? ' (auto-generated captions)' : ''}`,
          '',
          video.transcript.text,
        ]
      : []),
    '',
  ]);

// Podcast feed links point back at the episode page, which isn't an external URL.
const externalUrlOf = (detail: ContentDetail): string | undefined =>
  detail.externalUrl === `${origin}${detail.url}` ? undefined : detail.externalUrl;

const linkMarkdown = (detail: ContentDetail, heading: string): string[] => {
  const links = [...detail.links];
  const externalUrl = externalUrlOf(detail);
  if (externalUrl && !links.some((l) => l.url === externalUrl)) {
    links.unshift({ label: EXTERNAL_LABEL[detail.type] ?? 'Original', url: externalUrl });
  }
  return links.length ? [heading, '', ...links.map((l) => `- [${escapeMarkdownLabel(l.label)}](${l.url})`), ''] : [];
};

/** Title, body (or summary when the body isn't ours to publish), video and links, as Markdown. */
const entryContent = async (detail: ContentDetail, html: string | undefined, level: 1 | 2): Promise<string> => {
  const sponsor = SPONSORED_TYPES.has(detail.type) ? await getRandomSponsorMarkdown() : '';
  const lines = [`${'#'.repeat(level)} ${detail.title}`, ''];
  if (level === 2) {
    const meta = [
      detail.date && `Date: ${detail.date}`,
      detail.modifiedDate && `Updated: ${detail.modifiedDate}${detail.updateNote ? ` (${detail.updateNote})` : ''}`,
      ...Object.entries(detail.fields).map(([key, value]) => `${key}: ${value}`),
      detail.tags.length && `Tags: ${detail.tags.join(', ')}`,
    ].filter(Boolean);
    if (meta.length) lines.push(...meta.map((m) => `- ${m}`), '');
  }
  if (detail.body && html) {
    lines.push(await bodyToMarkdown(html, origin, sponsor), '');
  } else {
    if (detail.summary) lines.push(detail.summary, '');
    if (sponsor) lines.push(sponsor, '');
  }
  // Inline (list-only) entries have no videos, and no headings that would clash with the listing's.
  if (level === 1) lines.push(...videoMarkdown(detail), ...linkMarkdown(detail, '## Links'));
  else lines.push(...linkMarkdown(detail, 'Links:'));
  return lines.join('\n').trim();
};

const entryPage = async (detail: ContentDetail, html: string | undefined): Promise<string> =>
  withFrontmatter(await entryContent(detail, html, 1), {
    title: detail.title,
    type: detail.type,
    url: `${origin}${detail.url}`,
    date: detail.date,
    modifiedDate: detail.modifiedDate,
    updateNote: detail.updateNote,
    summary: detail.summary,
    tags: detail.tags,
    categories: detail.categories,
    externalUrl: externalUrlOf(detail),
    ...detail.fields,
  });

const listingHeader = (title: string, description: string, pagePath: string): string[] => [
  `# ${title}`,
  '',
  `> ${description}`,
  '',
  `Web page: ${origin}${pagePath}. Content and listing pages on this site have a Markdown version: add \`.md\` to the URL. Site index: ${origin}/llms.txt`,
  '',
];

let cache: Promise<Map<string, MarkdownPage>> | undefined;

const build = async (): Promise<Map<string, MarkdownPage>> => {
  const { index, details, html } = await getContentApiData();
  const pages = new Map<string, MarkdownPage>();
  const add = (page: MarkdownPage) => {
    if (!pages.has(page.path)) pages.set(page.path, page);
  };
  const htmlOf = (d: ContentDetail) => html.get(`${d.type}/${d.id}`);
  const listUrlOf = new Map(index.types.map((t) => [t.slug, t.listUrl]));
  // Entries with their own page; others (clients, events, games, courses) only appear in listings.
  const ownsPage = (d: ContentDetail) => d.url.startsWith(`${listUrlOf.get(d.type)}/`);

  const listLine = (d: ContentDetail) => listingLink(d, listUrlOf.get(d.type)!, origin);

  const listingBody = (entries: ContentDetail[]): Promise<string[]> =>
    Promise.all(
      [...entries].sort(byDate).map(async (d) => listLine(d) ?? `${await entryContent(d, htmlOf(d), 2)}\n\n---\n`)
    );

  // Home: the site index.
  add({
    path: '/',
    listing: false,
    render: async () => (await (await import('~/pages/llms.txt')).GET()).text(),
  });

  for (const entries of details.values()) {
    for (const detail of entries.filter(ownsPage)) {
      add({ path: detail.url, listing: false, render: () => entryPage(detail, htmlOf(detail)) });
    }
  }

  // Category landings and their per-type archives. Added before the type listings because
  // /music and /games are category pages.
  for (const category of SITE_CATEGORIES) {
    const types = await getCategoryContentTypes(category.slug);
    const members = (slug: string, ids: Set<string>) => (details.get(slug) ?? []).filter((d) => ids.has(d.id));

    for (const type of types) {
      const typePath = getCategoryTypePermalink(category.slug, type.slug);
      const ids = new Set(type.entries.map((e) => e.id));
      add({
        path: typePath,
        listing: true,
        title: `${category.title}: ${type.label}`,
        render: async () =>
          [
            ...listingHeader(
              `${category.title}: ${type.label}`,
              `${type.label} in the ${category.title} category.`,
              typePath
            ),
            ...(await listingBody(members(type.slug, ids))),
          ].join('\n'),
      });
    }

    add({
      path: `/${category.slug}`,
      listing: true,
      title: category.title,
      render: async () => {
        const lines = listingHeader(category.title, category.description, `/${category.slug}`);
        for (const type of types) {
          const entries = members(type.slug, new Set(type.entries.map((e) => e.id))).sort(byDate);
          const typePath = getCategoryTypePermalink(category.slug, type.slug);
          lines.push(`## ${type.label}`, '', `All ${entries.length}: ${origin}${markdownPath(typePath)}`, '');
          lines.push(
            ...entries
              .slice(0, CATEGORY_SAMPLE)
              .map((d) => listLine(d) ?? `- ${d.title}${d.date ? ` (${d.date})` : ''}`),
            ''
          );
        }
        return lines.join('\n');
      },
    });
  }

  for (const type of index.types) {
    add({
      path: type.listUrl,
      listing: true,
      title: type.label,
      render: async () =>
        [
          ...listingHeader(type.label, type.description, type.listUrl),
          ...(await listingBody(details.get(type.slug) ?? [])),
        ].join('\n'),
    });
  }

  for (const page of STATIC_PAGES) {
    add({
      path: page.path,
      listing: false,
      render: async () => {
        const { title, body } = readStaticPage(page);
        const sponsor = await getRandomSponsorMarkdown();
        return withFrontmatter(`# ${title}\n\n${body}${sponsor ? `\n\n${sponsor}` : ''}`, {
          title,
          url: `${origin}${page.path}`,
        });
      },
    });
  }

  return pages;
};

/** Every page that has a Markdown version, by site path. */
export const getMarkdownPages = (): Promise<Map<string, MarkdownPage>> => (cache ??= build());
