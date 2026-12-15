// The site search index, fetched by SearchComponent.astro the first time search is opened.
// It used to be inlined into every page (about 840 KB each).
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getEntryHref, getPodcastEpisodeEntries } from '~/utils/content-categories';
import { getPermalink } from '~/utils/permalinks';
import { stripHtml } from '~/utils/social-share';

const toISOString = (date: Date | string | undefined): string | undefined => {
  if (!date) return undefined;
  const parsed = date instanceof Date ? date : new Date(date);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
};

export const GET: APIRoute = async () => {
  const [posts, newsletters, podcasts, stories, courses] = await Promise.all([
    getCollection('posts'),
    getCollection('newsletters'),
    // The live feed, as the episode pages are: most stubs in src/content/podcasts are empty files.
    getPodcastEpisodeEntries(),
    getCollection('stories'),
    getCollection('av'),
  ]);

  const content = [
    ...posts.map((post) => ({
      url: getPermalink(`/blog/${post.id}`),
      title: post.data.title,
      description: post.data.summary || '',
      publishDate: toISOString(post.data.publishDate),
      tags: post.data.tags || [],
    })),
    ...newsletters.map((item) => ({
      url: getPermalink(`/newsletter/${item.id}`),
      title: item.data.title,
      description: item.data.summary || '',
      publishDate: toISOString(item.data.date),
      tags: [],
    })),
    ...podcasts.map((item) => ({
      url: getPermalink(`/podcast/${item.id}`),
      title: item.data.title,
      // Show notes run to thousands of characters; keep them near the length of other entries.
      description: (item.data.summary || stripHtml(item.summary || item.description || '')).slice(0, 400),
      publishDate: toISOString(item.data.publishDate),
      tags: item.data.tags || [],
    })),
    ...stories.map((item) => ({
      url: getPermalink(`/stories/${item.id}`),
      title: item.data.title,
      description: item.data.summary || '',
      publishDate: toISOString(item.data.date),
      tags: item.data.tags || [],
    })),
    // Courses have no page of their own: link out when they have a URL, else to the list.
    ...courses.map((item) => ({
      url: getEntryHref(item) ?? getPermalink('/courses'),
      title: item.data.title,
      description: '',
      publishDate: toISOString(item.data.publish_date),
      tags: [],
    })),
  ].sort((a, b) => {
    if (!a.publishDate) return 1;
    if (!b.publishDate) return -1;
    return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
  });

  return new Response(JSON.stringify(content), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
