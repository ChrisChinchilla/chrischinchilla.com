import { escapeMarkdownLabel } from '~/utils/markdown-listing';
import { getContentDates, type ContentDates } from '~/utils/content-dates';
import { getCollection } from 'astro:content';
import { getArticleVideos, getVideoArticleMap } from '~/utils/video-articles';
import { formatClock } from '~/utils/video-data';
import { SITE } from '~/config.mjs';
import { getRandomSponsorMarkdown } from '~/utils/sponsor';
import { STATIC_PAGES, readStaticPage } from '~/utils/markdown-pages';

const origin = SITE.origin;

const staticPages = [
  ...STATIC_PAGES.map((page) => ({ ...readStaticPage(page), path: page.path })),
  { title: 'Courses', path: '/courses', body: 'Video courses Chris has produced or contributed to.' },
];

function entryUrl(localPath: string, publicationUrl?: string): string {
  return publicationUrl ?? `${origin}${localPath}`;
}

// "Updated:" / "What changed:" lines for entries with a substantive edit (modifiedDate set).
function updateLines(data: ContentDates & { updateNote?: string }): string[] {
  const { modifiedDate } = getContentDates(data);
  if (!modifiedDate) return [];
  const lines = [`Updated: ${modifiedDate}`];
  if (data.updateNote?.trim()) lines.push(`What changed: ${data.updateNote.trim().replace(/\n+/g, ' ')}`);
  return lines;
}

function sectionSeparator(
  title: string,
  url: string,
  date: string,
  summary?: string,
  data: ContentDates & { updateNote?: string } = {}
): string {
  const lines = [`## [${escapeMarkdownLabel(title)}](${url})`, ``, `Date: ${date}`, ...updateLines(data)];
  if (summary) lines.push(``, summary);
  lines.push('', '---', '');
  return lines.join('\n');
}

export const GET = async () => {
  const [posts, stories, newsletters, books, music, av, gear, software, podcasts, games, events, clients] =
    await Promise.all([
      getCollection('posts'),
      getCollection('stories'),
      getCollection('newsletters'),
      getCollection('books'),
      getCollection('music'),
      getCollection('av'),
      getCollection('gear'),
      getCollection('software'),
      getCollection('podcasts'),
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

  const sortedPodcasts = podcasts.sort((a, b) => (a.data.title ?? '').localeCompare(b.data.title ?? ''));

  const sortedGames = games.sort(
    (a, b) => new Date(b.data.publish_date ?? 0).valueOf() - new Date(a.data.publish_date ?? 0).valueOf()
  );

  const sortedEvents = events.sort(
    (a, b) => new Date(b.data.start_date).valueOf() - new Date(a.data.start_date).valueOf()
  );

  const sortedClients = clients.sort((a, b) => (b.data.end_date ?? 0) - (a.data.end_date ?? 0));

  const lines: string[] = [
    `# ${SITE.name} — Full Content`,
    '',
    `> ${SITE.description}`,
    '',
    `> Index at [${origin}/llms.txt](${origin}/llms.txt)`,
    '',
  ];

  // About — static pages with no shared content collection schema
  lines.push('# About', '', '---', '');
  for (const page of staticPages) {
    lines.push(`## [${escapeMarkdownLabel(page.title)}](${origin}${page.path})`, '');
    if (page.body) lines.push(page.body, '');
    lines.push('---', '');
  }

  // Articles that are the canonical version of a video list the video and its chapters. The
  // transcript is left out here (it would double the size of this file); it is in the JSON API.
  const videoArticles = await getVideoArticleMap();
  const videoLines = async (id: string, title: string): Promise<string[]> => {
    if (!videoArticles.byArticleId.has(id)) return [];
    const out: string[] = [];
    for (const video of await getArticleVideos(id, { title })) {
      out.push(
        `${video.role === 'primary' ? 'Video version' : 'Related video'}: [${escapeMarkdownLabel(video.title)}](${video.watchUrl})`,
        ''
      );
      if (video.chapters.length) {
        out.push('Video chapters:', ...video.chapters.map((c) => `- ${formatClock(c.start)} ${c.label}`), '');
      }
      if (video.transcript) out.push(`Video transcript: ${origin}/api/content/blog/${id}.json`, '');
    }
    return out;
  };

  // Blog Posts
  lines.push('# Blog Posts', '', '---', '');
  for (const post of sortedPosts) {
    const url = entryUrl(`/blog/${post.id}`, post.data.publication_url);
    const date = new Date(post.data.publishDate).toISOString().split('T')[0];

    if (post.data.publication_url) {
      // Externally published — link only, no body
      lines.push(
        `## [${escapeMarkdownLabel(post.data.title)}](${url})`,
        '',
        `Date: ${date}`,
        ...updateLines(post.data),
        '',
        `Originally published at: ${url}`,
        ''
      );
      if (post.data.summary) lines.push(post.data.summary, '');
      lines.push(...(await videoLines(post.id, post.data.title)));
      lines.push('---', '');
    } else {
      lines.push(sectionSeparator(post.data.title, url, date, post.data.summary, post.data));
      lines.push(...(await videoLines(post.id, post.data.title)));
      const body = post.body ?? '';
      if (body) lines.push(body, '', await getRandomSponsorMarkdown(), '', '---', '');
    }
  }

  // Stories
  lines.push('# Fiction & Stories', '', '---', '');
  for (const story of sortedStories) {
    const url = entryUrl(`/stories/${story.id}`, story.data.publication_url);
    const date = new Date(story.data.date).toISOString().split('T')[0];

    if (story.data.publication_url) {
      lines.push(
        `## [${escapeMarkdownLabel(story.data.title)}](${url})`,
        '',
        `Date: ${date}`,
        ...updateLines(story.data),
        '',
        `Originally published at: ${url}`,
        ''
      );
      if (story.data.summary) lines.push(story.data.summary, '');
      lines.push('---', '');
    } else {
      lines.push(sectionSeparator(story.data.title, url, date, story.data.summary, story.data));
      const body = story.body ?? '';
      if (body) lines.push(body, '', await getRandomSponsorMarkdown(), '', '---', '');
    }
  }

  // Newsletters
  lines.push('# Newsletters', '', '---', '');
  for (const newsletter of sortedNewsletters) {
    const url = entryUrl(`/newsletter/${newsletter.id}`, newsletter.data.publication_url);
    const date = new Date(newsletter.data.date).toISOString().split('T')[0];

    if (newsletter.data.publication_url) {
      lines.push(
        `## [${escapeMarkdownLabel(newsletter.data.title)}](${url})`,
        '',
        `Date: ${date}`,
        ...updateLines(newsletter.data),
        '',
        `Originally published at: ${url}`,
        ''
      );
      if (newsletter.data.summary) lines.push(newsletter.data.summary, '');
      lines.push('---', '');
    } else {
      lines.push(sectionSeparator(newsletter.data.title, url, date, newsletter.data.summary, newsletter.data));
      const body = newsletter.body ?? '';
      if (body) lines.push(body, '', '---', '');
    }
  }

  // Podcasts — metadata + body/transcript
  lines.push('# Podcasts', '', '---', '');
  for (const podcast of sortedPodcasts) {
    const url = entryUrl(`/podcast/${podcast.id}`, podcast.data.publication_url);
    const title = podcast.data.title ?? podcast.id;

    lines.push(`## [${escapeMarkdownLabel(title)}](${url})`, '');
    if (podcast.data.category) lines.push(`Category: ${podcast.data.category}`, '');
    if (podcast.data.publishDate)
      lines.push(`Published: ${new Date(podcast.data.publishDate).toISOString().split('T')[0]}`, '');
    if (podcast.data.modifiedDate)
      lines.push(`Updated: ${new Date(podcast.data.modifiedDate).toISOString().split('T')[0]}`, '');
    if (podcast.data.tags?.length) lines.push(`Tags: ${podcast.data.tags.join(', ')}`, '');
    const summary = podcast.data.summary ?? podcast.data.description;
    if (summary) lines.push(summary, '');
    if (podcast.data.youtubeId) lines.push(`Video: https://www.youtube.com/watch?v=${podcast.data.youtubeId}`, '');
    // A stub body is the episode's condensed Q&A; a transcript, if present, takes precedence.
    const body = podcast.data.transcript || podcast.body || '';
    if (body) lines.push(body, '');
    lines.push('---', '');
  }

  // Books — metadata + body
  lines.push('# Books', '', '---', '');
  for (const book of sortedBooks) {
    const url = entryUrl(`/books/${book.id}`, book.data.publication_url);
    const date = new Date(book.data.publish_date).toISOString().split('T')[0];

    lines.push(
      `## [${escapeMarkdownLabel(book.data.title)}](${url})`,
      '',
      `Date: ${date}`,
      ...updateLines(book.data),
      `Publisher: ${book.data.publisher}`,
      `Role: ${book.data.role}`,
      ...(book.data.store_urls ?? []).map((l) => `Buy (${l.label}): ${l.url}`),
      ''
    );
    if (book.data.summary) lines.push(book.data.summary, '');
    const body = book.body ?? '';
    if (body) lines.push(body, '');
    lines.push('---', '');
  }

  // Music — metadata + body
  lines.push('# Music', '', '---', '');
  for (const release of sortedMusic) {
    const url = `${origin}/music/${release.id}`;
    const date = new Date(release.data.release_date).toISOString().split('T')[0];

    lines.push(
      `## [${escapeMarkdownLabel(release.data.title)}](${url})`,
      '',
      `Date: ${date}`,
      ...updateLines(release.data),
      `Band: ${release.data.band}`
    );
    if (release.data.record_label) lines.push(`Label: ${release.data.record_label}`);
    if (release.data.role) lines.push(`Role: ${release.data.role}`);
    for (const l of [...(release.data.store_urls ?? []), ...(release.data.stream_urls ?? [])]) {
      lines.push(`Listen/buy (${l.label}): ${l.url}`);
    }
    lines.push('');
    if (release.data.summary) lines.push(release.data.summary, '');
    const body = release.body ?? '';
    if (body) lines.push(body, '');
    lines.push('---', '');
  }

  // AV / Courses — metadata + body
  lines.push('# Video Courses & Audio/Visual', '', '---', '');
  for (const item of sortedAv) {
    const url = item.data.store_urls?.[0]?.url ?? `${origin}/courses`;
    const date = new Date(item.data.publish_date).toISOString().split('T')[0];

    lines.push(
      `## [${escapeMarkdownLabel(item.data.title)}](${url})`,
      '',
      `Date: ${date}`,
      `Client: ${item.data.client}`,
      `Type: ${item.data.video_type}`,
      ''
    );
    if (item.data.summary) lines.push(item.data.summary, '');
    const body = item.body ?? '';
    if (body) lines.push(body, '');
    lines.push('---', '');
  }

  // Games — no individual detail pages exist yet, so entries link to the list page
  lines.push('# Games', '', '---', '');
  for (const game of sortedGames) {
    const url = game.data.store_urls?.[0]?.url ?? `${origin}/games`;
    const date = game.data.publish_date ? new Date(game.data.publish_date).toISOString().split('T')[0] : 'unknown';

    lines.push(`## [${escapeMarkdownLabel(game.data.title)}](${url})`, '', `Date: ${date}`);
    if (game.data.publisher) lines.push(`Publisher: ${game.data.publisher}`);
    lines.push(`Role: ${game.data.role}`, '');
    if (game.data.summary) lines.push(game.data.summary, '');
    const body = game.body ?? '';
    if (body) lines.push(body, '');
    lines.push('---', '');
  }

  // Events — no individual detail pages exist yet, link to the talk/press source when available
  lines.push('# Events & Talks', '', '---', '');
  for (const event of sortedEvents) {
    const url = event.data.pres_url ?? `${origin}/events`;
    const date = new Date(event.data.start_date).toISOString().split('T')[0];
    const title = event.data.title ?? event.data.event;

    lines.push(
      `## [${escapeMarkdownLabel(title)}](${url})`,
      '',
      `Type: ${event.data.type}`,
      `Date: ${date}`,
      `Event: ${event.data.event}`
    );
    if (event.data.venue) lines.push(`Venue: ${event.data.venue}`);
    if (event.data.slides_url) lines.push(`Slides: ${event.data.slides_url}`);
    if (event.data.video_url) lines.push(`Recording: ${event.data.video_url}`);
    if (event.data.related_post_url) lines.push(`Related post: ${event.data.related_post_url}`);
    lines.push('');
    if (event.data.summary) lines.push(event.data.summary, '');
    const body = event.body ?? '';
    if (body) lines.push(body, '');
    lines.push('---', '');
  }

  // Clients — no individual detail pages exist yet, link to the client's site when available
  lines.push('# Clients', '', '---', '');
  for (const client of sortedClients) {
    const url = client.data.company_url ?? `${origin}/clients`;

    lines.push(`## [${escapeMarkdownLabel(client.data.title)}](${url})`, '', `Type: ${client.data.type}`);
    if (client.data.start_date) {
      const range = client.data.current
        ? `${client.data.start_date} — present`
        : `${client.data.start_date}${client.data.end_date ? ` — ${client.data.end_date}` : ''}`;
      lines.push(`Engagement: ${range}`);
    }
    lines.push('');
    if (client.data.summary) lines.push(client.data.summary, '');
    if (client.data.description) lines.push(client.data.description, '');
    const body = client.body ?? '';
    if (body) lines.push(body, '');
    lines.push('---', '');
  }

  // Gear — metadata + body
  lines.push('# Gear', '', '---', '');
  for (const item of sortedGear) {
    const url = `${origin}/gear/${item.id}`;
    lines.push(`## [${escapeMarkdownLabel(item.data.title)}](${url})`, '');
    const gearUpdate = updateLines(item.data);
    if (gearUpdate.length) lines.push(...gearUpdate, '');
    if (item.data.tags?.length) lines.push(`Tags: ${item.data.tags.join(', ')}`, '');
    if (item.data.affiliate_url) lines.push(`Affiliate link: ${item.data.affiliate_url}`, '');
    if (item.data.summary) lines.push(item.data.summary, '');
    const body = item.body ?? '';
    if (body) lines.push(body, '');
    lines.push('---', '');
  }

  // Software — metadata + body
  lines.push('# Software', '', '---', '');
  for (const item of sortedSoftware) {
    const url = `${origin}/software/${item.id}`;
    lines.push(`## [${escapeMarkdownLabel(item.data.title)}](${url})`, '');
    const softwareUpdate = updateLines(item.data);
    if (softwareUpdate.length) lines.push(...softwareUpdate, '');
    if (item.data.tags?.length) lines.push(`Tags: ${item.data.tags.join(', ')}`, '');
    if (item.data.project_url) lines.push(`Project link: ${item.data.project_url}`, '');
    if (item.data.summary) lines.push(item.data.summary, '');
    const body = item.body ?? '';
    if (body) lines.push(body, '');
    lines.push('---', '');
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
