import { z, defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
// TODO: This used to be possible
// import defaultBlogImage from '~/src/assets/images/defaults/blog-chinchilla.jpg'

const supportLinks = defineCollection({
  loader: file('src/data/support.json'),
  schema: ({ image }) =>
    z.object({
      section: z.string(),
      name: z.string().optional(),
      title: z.string().optional(),
      description: z.string().optional(),
      cta: z.string().optional(),
      affiliate_link: z.string().url().optional(),
      affiliate_html: z.string().optional(),
      image: z.union([z.string(), image()]).optional(),
      icon: z.string().optional(),
      slug: z.string(),
    }),
});

// Shared "refresh" fields for every collection that has its own detail page. Keep the original
// publish date untouched and set these only for substantive edits (new facts, corrected steps,
// new sections) — they feed the visible "Updated" line, JSON-LD dateModified, sitemap lastmod,
// llms.txt / llms-full.txt, the JSON content API and the MCP/WebMCP tools.
const updateFields = {
  // Date of the last substantive edit (YYYY-MM-DD). Leave unset for typo fixes.
  modifiedDate: z.date().or(z.string()).optional(),
  // Short "what changed" note, shown under the date and exposed to agents.
  updateNote: z.string().optional(),
};

const posts = defineCollection({
  // type: 'content', // v2.5.0 and later
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      ...updateFields,
      title: z.string(),
      // description: z.string().optional(),
      // Supports: local imports, full URLs, or R2 paths (e.g., "posts/image.jpg")
      image: z.union([z.string(), image()]).optional(),
      publication_url: z.string().url().optional(),
      summary: z.string().optional(),
      // YouTube video ID of the video version of this article. Makes the article the canonical
      // page for that video (see src/utils/video-articles.ts). Set to `false` to stop the
      // automatic title/date matcher from pairing this article with a video.
      youtubeId: z
        .string()
        .regex(/^[A-Za-z0-9_-]{11}$/, 'Expected an 11-character YouTube video ID')
        .or(z.literal(false))
        .optional(),
      // Further videos that belong to this article (an interview, a follow-up). They are shown
      // below the article and their /videos pages also point here. Needs `youtubeId` set.
      relatedYoutubeIds: z
        .array(z.string().regex(/^[A-Za-z0-9_-]{11}$/, 'Expected an 11-character YouTube video ID'))
        .optional(),
      // canonical: z.string().url().optional(),

      publishDate: z.date().or(z.string()),
      // draft: z.boolean().optional(),

      // excerpt: z.string().optional(),
      category: z.string().optional(),
      categories: z.any().optional(),
      tags: z.array(z.string()).optional(),
      // author: z.string().optional(),

      // Hero carousel properties
      herotext: z.string().optional(),
      // Supports: local imports, full URLs, or R2 paths (e.g., "posts/image.jpg")
      heroimage: z.union([z.string(), image()]).optional(),
    }),
});

const games = defineCollection({
  // type: 'content', // v2.5.0 and later
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/games' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().optional(),
      image: z.union([z.string(), image()]),
      publisher: z.string().optional(),
      store_urls: z.array(z.object({ url: z.string(), label: z.string() })).optional(),
      publish_date: z.date().optional(),
      role: z.string(),
      category: z.string().optional(),
      categories: z.any().optional(),
      tags: z.array(z.string()).optional(),

      // Hero carousel properties
      herotext: z.string().optional(),
      heroimage: z.union([z.string(), image()]).optional(),
    }),
});

const events = defineCollection({
  // type: 'content', // v2.5.0 and later
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/events' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().optional(),
      type: z.enum(['speaking', 'attending', 'organising', 'volunteering', 'gming']).default('attending'),
      event: z.string(),
      summary: z.string().optional(),
      start_date: z.date(),
      end_date: z.date().optional(),
      venue: z.string().optional(),
      slides_url: z.string().url().optional(),
      video_url: z.string().url().optional(),
      related_post_url: z.string().url().optional(),
      pres_url: z.string().optional(),
      publication_url: z.string().url().optional(),

      category: z.string().optional(),
      categories: z.any().optional(),
      tags: z.array(z.string()).optional(),

      // Hero carousel properties
      herotext: z.string().optional(),
      // Supports: local imports, full URLs, or R2 paths (e.g., "posts/image.jpg")
      heroimage: z.union([z.string(), image()]).optional(),
    }),
});

const clients = defineCollection({
  // type: 'content', // v2.5.0 and later
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/clients' }),
  schema: ({ image }) =>
    z.object({
      type: z.string(),
      title: z.string(),
      summary: z.string().optional(),
      description: z.string().optional(),
      image: z.union([z.string(), image()]),
      company_url: z.string().url().optional(),
      start_date: z.number().optional(),
      end_date: z.number().optional(),
      ...updateFields,
      category: z.string().optional(),
      categories: z.any().optional(),
      tags: z.array(z.string()).optional(),
      // canonical: z.string().url().optional(),

      // publishDate: z.date().or(z.string()).optional(),
      draft: z.boolean().optional(),
      current: z.boolean().optional(),
      // excerpt: z.string().optional(),
      // category: z.string().optional(),
      // tags:z.array(z.string()).optional(),
      // author: z.string().optional(),
    }),
});

const books = defineCollection({
  // type: 'content', // v2.5.0 and later
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/books' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().optional(),
      // description: z.string(),
      ...updateFields,
      publisher: z.string(),
      image: z.union([z.string(), image()]),
      store_urls: z.array(z.object({ url: z.string(), label: z.string() })).optional(),
      publish_date: z.date(),
      role: z.string(),
      publication_url: z.string().url().optional(),
      category: z.string().optional(),
      categories: z.any().optional(),
      tags: z.array(z.string()).optional(),

      // Hero carousel properties
      herotext: z.string().optional(),
      // Supports: local imports, full URLs, or R2 paths (e.g., "posts/image.jpg")
      heroimage: z.union([z.string(), image()]).optional(),
    }),
});

const music = defineCollection({
  // type: 'content', // v2.5.0 and later
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/music' }),
  schema: ({ image }) =>
    z.object({
      ...updateFields,
      title: z.string(), // release name
      band: z.string(), // band / artist name
      summary: z.string().optional(),
      record_label: z.string().optional(),
      image: z.union([z.string(), image()]),
      role: z.string().optional(), // e.g. composer, performer, producer
      release_date: z.date(),
      forthcoming: z.boolean().optional(), // not yet released — show as a pre-order
      // Where to buy the release
      store_urls: z.array(z.object({ url: z.string(), label: z.string() })).optional(),
      // Where to stream the release
      stream_urls: z.array(z.object({ url: z.string(), label: z.string() })).optional(),
      category: z.string().optional(),
      categories: z.any().optional(),
      tags: z.array(z.string()).optional(),

      // Hero carousel properties
      herotext: z.string().optional(),
      // Supports: local imports, full URLs, or R2 paths (e.g., "music/image.jpg")
      heroimage: z.union([z.string(), image()]).optional(),
    }),
});

const av = defineCollection({
  // type: 'content', // v2.5.0 and later
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/av' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().optional(),
      client: z.string(),
      image: z.union([z.string(), image()]),
      store_urls: z.array(z.object({ url: z.string(), label: z.string() })).optional(),
      publish_date: z.date(),
      video_type: z.string(),
      category: z.string().optional(),
      categories: z.any().optional(),
      tags: z.array(z.string()).optional(),
    }),
});

const podcasts = defineCollection({
  // type: 'content', // v2.5.0 and later
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/podcasts' }),
  schema: ({ image }) =>
    z.object({
      ...updateFields,
      title: z.string().optional(),
      description: z.string().optional(),
      // Short plain-text summary of the Q&A (feeds meta description, JSON-LD, llms.txt, API).
      summary: z.string().optional(),
      // Date the Q&A write-up was published (the episode's own pubDate comes from the RSS feed).
      publishDate: z.date().or(z.string()).optional(),
      image: z.union([z.string(), image()]).optional(),
      audio_preview_url: z.string().optional(),
      player_embed: z.string().optional(),
      // YouTube video of this episode, shown on the episode page. Keep it in
      // src/data/video-matching-ignore.json so it is never paired with an article.
      youtubeId: z.string().regex(/^[A-Za-z0-9_-]{11}$/, 'Expected an 11-character YouTube video ID').optional(),
      // TEMPORARY: the old /videos/<slug>-<id> path, 301'd to this episode by src/pages/[redirectsFile].ts.
      // Needed only because the video is removed from the YouTube playlist, so the slug can no longer be
      // derived from its title. Delete once the old URLs no longer matter.
      oldVideoPath: z.string().startsWith('/videos/').optional(),
      transcript: z.string().optional(),
      category: z.string().optional().default('Chinchilla Squeaks'),
      categories: z.array(z.string()).optional(),
      tags: z.array(z.string()).optional(),
      publication_url: z.string().url().optional(),

      // Hero carousel properties
      herotext: z.string().optional(),
      // Supports: local imports, full URLs, or R2 paths (e.g., "posts/image.jpg")
      heroimage: z.union([z.string(), image()]).optional(),
    }),
});

const newsletters = defineCollection({
  // type: 'content', // v2.5.0 and later
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/newsletters' }),
  schema: ({ image }) =>
    z.object({
      ...updateFields,
      title: z.string(),
      date: z.date(),
      summary: z.string().optional(),
      // Supports: local imports, full URLs, or R2 paths (e.g., "posts/image.jpg")
      image: z.union([z.string(), image()]).optional(),

      publication_url: z.string().url().optional(),
      category: z.string().optional(),
      categories: z.any().optional(),
      tags: z.array(z.string()).optional(),

      // Hero carousel properties
      herotext: z.string().optional(),
      // Supports: local imports, full URLs, or R2 paths (e.g., "posts/image.jpg")
      heroimage: z.union([z.string(), image()]).optional(),
    }),
});

const stories = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/stories' }),
  schema: ({ image }) =>
    z.object({
      ...updateFields,
      title: z.string(),
      summary: z.string().optional(),
      date: z.date().or(z.string()),
      category: z.string().optional(),
      categories: z.any().optional(),
      tags: z.array(z.string()).optional(),
      // Supports: local imports, full URLs, or R2 paths (e.g., "stories/image.jpg")
      image: z.union([z.string(), image()]).optional(),

      // Published story details (if published elsewhere)
      publication_url: z.string().url().optional(),
      publication_title: z.string().optional(),

      // Hero carousel properties
      herotext: z.string().optional(),
      // Supports: local imports, full URLs, or R2 paths (e.g., "stories/image.jpg")
      heroimage: z.union([z.string(), image()]).optional(),
    }),
});

const gear = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/gear' }),
  schema: ({ image }) =>
    z.object({
      ...updateFields,
      title: z.string(),
      summary: z.string().optional(),
      affiliate_url: z.string().url().optional(),
      category: z.string().optional(),
      categories: z.array(z.string()).optional(),
      tags: z.array(z.string()).optional(),
      current: z.boolean().optional(),
      // Supports: local imports, full URLs, or R2 paths (e.g., "gear/image.jpg")
      image: z.union([z.string(), image()]).optional(),
      // Hero carousel properties
      herotext: z.string().optional(),
      heroimage: z.union([z.string(), image()]).optional(),
    }),
});

const software = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/software' }),
  schema: z.object({
    ...updateFields,
    title: z.string(),
    summary: z.string().optional(),
    image: z
      .string()
      .refine(
        (value) => value.startsWith('/images/software/') || URL.canParse(value),
        'Expected a software image path or URL'
      )
      .optional(),
    image_alt: z.string().optional(),
    github_repo: z
      .string()
      .regex(/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/)
      .optional(),
    raycast_url: z.string().url().optional(),
    raycast_installs: z.number().int().nonnegative().optional(),
    status: z.enum(['Work in progress']).optional(),
    project_url: z.string().url().optional(),
    project_label: z.string().optional(),
    platform: z.string(),
    operating_system: z.array(z.string()).optional(),
    requirements: z.string(),
    role: z.enum(['Creator', 'Contributor']),
    availability: z.string(),
    license_name: z.string().optional(),
    license_url: z.string().url().optional(),
    software_type: z.enum(['SoftwareApplication', 'SoftwareSourceCode']),
    category: z.string().optional(),
    categories: z.array(z.string()).optional(),
    tags: z.array(z.string()).optional(),
  }),
});

export const collections = {
  posts: posts,
  clients: clients,
  games: games,
  events: events,
  books: books,
  music: music,
  av: av,
  podcasts: podcasts,
  newsletters: newsletters,
  stories: stories,
  supportLinks: supportLinks,
  gear: gear,
  software: software,
};
