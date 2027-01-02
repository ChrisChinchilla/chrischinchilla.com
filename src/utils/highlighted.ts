import { pickSoftware } from './software-highlight';
import type { ImageMetadata } from 'astro';
import { getCollection } from 'astro:content';

export interface HighlightedItem {
  id: string;
  slug: string;
  title: string;
  image: string | ImageMetadata | undefined;
  summary?: string;
  date: Date | null;
}

interface HeroFlaggedEntry {
  id: string;
  data: {
    title?: string;
    herotext?: string;
    heroimage?: string | ImageMetadata;
    summary?: string;
    publication_url?: string;
    [key: string]: unknown;
  };
}

const mapToHighlightedItem = (
  item: HeroFlaggedEntry,
  basePath: string,
  dateField: string | null,
  /** List-only collections (events, games) have no per-entry page, so link to the listing. */
  listOnly = false
): HighlightedItem | null => {
  if (!item.data.herotext || !item.data.heroimage) return null;

  let date: Date | null = null;
  if (dateField) {
    const dateValue = item.data[dateField];
    date = dateValue instanceof Date ? dateValue : typeof dateValue === 'string' ? new Date(dateValue) : null;
  }

  return {
    id: item.id,
    slug: item.data.publication_url ?? (listOnly ? `/${basePath}` : `/${basePath}/${item.id}`),
    title: item.data.title ?? item.id,
    image: item.data.heroimage,
    summary: item.data.herotext ?? item.data.summary,
    date,
  };
};

/** Manual highlights and one automatically selected software project, newest first. */
export const findHighlightedItems = async (): Promise<Array<HighlightedItem>> => {
  const [posts, books, events, podcasts, newsletters, stories, music, games, gear, software] = await Promise.all([
    getCollection('posts'),
    getCollection('books'),
    getCollection('events'),
    getCollection('podcasts'),
    getCollection('newsletters'),
    getCollection('stories'),
    getCollection('music'),
    getCollection('games'),
    getCollection('gear'),
    getCollection('software'),
  ]);

  const items = [
    ...posts.map((post) => mapToHighlightedItem(post, 'blog', 'publishDate')),
    ...books.map((book) => mapToHighlightedItem(book, 'books', 'publish_date')),
    ...events.map((event) => mapToHighlightedItem(event, 'events', 'start_date', true)),
    ...podcasts.map((podcast) => mapToHighlightedItem(podcast, 'podcast', 'publishDate')),
    ...newsletters.map((newsletter) => mapToHighlightedItem(newsletter, 'newsletter', 'date')),
    ...stories.map((story) => mapToHighlightedItem(story, 'stories', 'date')),
    ...music.map((release) => mapToHighlightedItem(release, 'music', 'release_date')),
    ...games.map((game) => mapToHighlightedItem(game, 'games', 'publish_date', true)),
    // Gear has no publish date; its last substantive edit is the closest equivalent.
    ...gear.map((item) => mapToHighlightedItem(item, 'gear', 'modifiedDate')),
  ].filter((item): item is HighlightedItem => item !== null);

  // The static homepage makes this choice once per build. Keep dev previews stable.
  const selected = pickSoftware(software, import.meta.env.PROD ? Math.random : () => 0);
  if (selected) {
    const { project, date } = selected;
    items.push({
      id: project.id,
      slug: `/software/${project.id}/`,
      title: project.data.title,
      image: project.data.image,
      summary: project.data.summary ?? project.data.availability,
      date,
    });
  }

  return items.sort((a, b) => {
    if (!a.date && !b.date) return 0;
    if (!a.date) return 1;
    if (!b.date) return -1;
    return b.date.getTime() - a.date.getTime();
  });
};
