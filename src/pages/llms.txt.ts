import { escapeMarkdownLabel } from '~/utils/markdown-listing';
import { getContentDates, type ContentDates } from '~/utils/content-dates';
import { getCollection } from 'astro:content';
import { SITE } from '~/config.mjs';
import { byDate, getContentApiData } from '~/utils/content-api';
import { STATIC_PAGES, getMarkdownPages } from '~/utils/markdown-pages';

const origin = SITE.origin;

const staticPages = [
  {
    title: 'Home',
    path: '/',
    summary: 'Highlights: the latest and featured writing, music, podcasts, events and games.',
  },
  ...STATIC_PAGES,
  { title: 'Courses', path: '/courses', summary: 'Video courses Chris has produced or contributed to.' },
  {
    title: 'Support my work',
    path: '/support',
    summary: 'Ways to support Chris, plus the tools and services he recommends.',
  },
];

function entryUrl(localPath: string, publicationUrl?: string): string {
  return publicationUrl ?? `${origin}${localPath}`;
}

function formatLink(title: string, url: string, summary?: string, data: ContentDates = {}): string {
  const desc = summary ? ` — ${summary.replace(/\n/g, ' ').trim()}` : '';
  const { modifiedDate } = getContentDates(data);
  return `- [${escapeMarkdownLabel(title)}](${url})${desc}${modifiedDate ? ` (updated ${modifiedDate})` : ''}`;
}

export const GET = async () => {
  const [posts, stories, newsletters, books, music, av, gear, software, games, events, clients] = await Promise.all([
    getCollection('posts'),
    getCollection('stories'),
    getCollection('newsletters'),
    getCollection('books'),
    getCollection('music'),
    getCollection('av'),
    getCollection('gear'),
    getCollection('software'),
    getCollection('games'),
    getCollection('events'),
    getCollection('clients'),
  ]);

  const sortedPosts = posts.sort(
    (a, b) => new Date(b.data.publishDate).valueOf() - new Date(a.data.publishDate).valueOf()
  );

  const sortedStories = stories.sort((a, b) => new Date(b.data.date).valueOf() - new Date(a.data.date).valueOf());

  const sortedNewsletters = newsletters.sort(
    (a, b) => new Date(b.data.date).valueOf() - new Date(a.data.date).valueOf()
  );

  const sortedBooks = books.sort(
    (a, b) => new Date(b.data.publish_date).valueOf() - new Date(a.data.publish_date).valueOf()
  );

  const sortedMusic = music.sort(
    (a, b) => new Date(b.data.release_date).valueOf() - new Date(a.data.release_date).valueOf()
  );

  const sortedAv = av.sort((a, b) => new Date(b.data.publish_date).valueOf() - new Date(a.data.publish_date).valueOf());

  const sortedGear = gear.sort((a, b) => a.data.title.localeCompare(b.data.title));

  const sortedSoftware = software.sort((a, b) => a.data.title.localeCompare(b.data.title));

  const sortedGames = games.sort(
    (a, b) => new Date(b.data.publish_date ?? 0).valueOf() - new Date(a.data.publish_date ?? 0).valueOf()
  );

  const sortedEvents = events.sort(
    (a, b) => new Date(b.data.start_date).valueOf() - new Date(a.data.start_date).valueOf()
  );

  const sortedClients = clients.sort((a, b) => (b.data.end_date ?? 0) - (a.data.end_date ?? 0));

  const lines: string[] = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `> Full content available at [${origin}/llms-full.txt](${origin}/llms-full.txt)`,
    '',
    `> Structured access: remote MCP server at ${origin}/mcp (Streamable HTTP, read-only), JSON content API at ${origin}/api/content/index.json`,
    '',
    `> Markdown: content pages, sections, categories, CV, community, contact and AI pages have Markdown versions at their URLs plus \`.md\` (home: ${origin}/index.md), also available with \`Accept: text/markdown\`. Listing pages also have their own llms.txt, e.g. ${origin}/blog/llms.txt or ${origin}/tech/llms.txt`,
    '',
    `> Agent Skills (task instructions for agents): ${origin}/.well-known/agent-skills/index.json`,
    '',
  ];

  // About — static pages with no shared content collection schema
  lines.push('## About', '');
  for (const page of staticPages) {
    lines.push(formatLink(page.title, `${origin}${page.path}`, page.summary));
  }
  lines.push('');

  // Sections: listing and category pages (pagination and tag pages are left out).
  lines.push(
    '## Sections',
    '',
    'Listing and category pages. Each also has a Markdown version (add `.md`) and its own llms.txt (add `/llms.txt`).',
    ''
  );
  const listings = [...(await getMarkdownPages()).values()].filter((page) => page.listing);
  for (const page of listings.sort((a, b) => a.path.localeCompare(b.path))) {
    lines.push(`- [${escapeMarkdownLabel(page.title ?? page.path)}](${origin}${page.path})`);
  }
  lines.push('');

  // Blog Posts
  lines.push('## Blog Posts', '');
  for (const post of sortedPosts) {
    const url = entryUrl(`/blog/${post.id}`, post.data.publication_url);
    const video =
      typeof post.data.youtubeId === 'string'
        ? ` Video version: https://www.youtube.com/watch?v=${post.data.youtubeId}`
        : '';
    lines.push(formatLink(post.data.title, url, `${post.data.summary ?? ''}${video}`.trim() || undefined, post.data));
  }
  lines.push('');

  // Stories
  lines.push('## Fiction & Stories', '');
  for (const story of sortedStories) {
    const url = entryUrl(`/stories/${story.id}`, story.data.publication_url);
    lines.push(formatLink(story.data.title, url, story.data.summary, story.data));
  }
  lines.push('');

  // Newsletters
  lines.push('## Newsletters', '');
  for (const newsletter of sortedNewsletters) {
    const url = entryUrl(`/newsletter/${newsletter.id}`, newsletter.data.publication_url);
    lines.push(formatLink(newsletter.data.title, url, newsletter.data.summary, newsletter.data));
  }
  lines.push('');

  // Podcasts and videos come from the live feeds (via the content API), so the list matches the
  // episode and video pages that exist. Videos that have an article are listed with the article.
  const { details } = await getContentApiData();
  const feedSection = (heading: string, type: string) => {
    lines.push(heading, '');
    for (const item of [...(details.get(type) ?? [])].sort(byDate)) {
      if (!item.url.startsWith(type === 'podcasts' ? '/podcast/' : '/videos/')) continue;
      lines.push(formatLink(item.title, `${origin}${item.url}`, item.summary, item));
    }
    lines.push('');
  };
  feedSection('## Podcasts', 'podcasts');
  feedSection('## Videos', 'videos');

  // Books
  lines.push('## Books', '');
  for (const book of sortedBooks) {
    const url = entryUrl(`/books/${book.id}`, book.data.publication_url);
    lines.push(formatLink(book.data.title, url, book.data.summary, book.data));
  }
  lines.push('');

  // Music
  lines.push('## Music', '');
  for (const release of sortedMusic) {
    const url = `${origin}/music/${release.id}`;
    lines.push(formatLink(release.data.title, url, release.data.summary, release.data));
  }
  lines.push('');

  // AV / Courses
  lines.push('## Video Courses & Audio/Visual', '');
  for (const item of sortedAv) {
    const url = item.data.store_urls?.[0]?.url ?? `${origin}/courses`;
    lines.push(formatLink(item.data.title, url, item.data.summary));
  }
  lines.push('');

  // Games — no individual detail pages exist yet, so entries link to the list page
  lines.push('## Games', '');
  for (const game of sortedGames) {
    const url = game.data.store_urls?.[0]?.url ?? `${origin}/games`;
    lines.push(formatLink(game.data.title, url, game.data.summary));
  }
  lines.push('');

  // Events — no individual detail pages exist yet, link to the talk/press source when available
  lines.push('## Events & Talks', '');
  for (const event of sortedEvents) {
    const url = event.data.pres_url ?? `${origin}/events`;
    const label =
      event.data.type === 'speaking' ? ' (speaking)' : event.data.type === 'organising' ? ' (organising)' : '';
    lines.push(formatLink(`${event.data.title ?? event.data.event}${label}`, url, event.data.summary));
  }
  lines.push('');
  lines.push(`Subscribe to upcoming events: ${origin}/events.ics`, '');

  // Clients — no individual detail pages exist yet, link to the client's site when available
  lines.push('## Clients', '');
  for (const client of sortedClients) {
    const url = client.data.company_url ?? `${origin}/clients`;
    lines.push(formatLink(client.data.title, url, client.data.summary || client.data.description));
  }
  lines.push('');

  // Gear
  lines.push('## Gear', '');
  for (const item of sortedGear) {
    const url = `${origin}/gear/${item.id}`;
    lines.push(formatLink(item.data.title, url, item.data.summary, item.data));
  }
  lines.push('');

  // Software
  lines.push('## Software', '');
  for (const item of sortedSoftware) {
    const url = `${origin}/software/${item.id}`;
    lines.push(formatLink(item.data.title, url, item.data.summary, item.data));
  }
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
