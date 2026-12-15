import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';

import { remarkReadingTime } from './src/utils/frontmatter.mjs';
import { remarkR2Images } from './src/utils/remark-r2-images.mjs';
import { remarkYouTube } from './src/utils/remark-youtube.mjs';
import { rehypeSponsorSlot } from './src/utils/rehype-sponsor-slot.mjs';
import { trailingSlashLinks } from './src/utils/trailing-slash-links.mjs';
import { customizeSitemapItem, isCanonicalHere } from './src/utils/sitemap';
import { SITE } from './src/config.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://astro.build/config
export default defineConfig({
  image: {
    responsiveStyles: true,
  },
  site: SITE.origin,
  base: SITE.basePathname,
  trailingSlash: SITE.trailingSlash ? 'always' : 'never',
  output: 'static',

  integrations: [
    icon({
      include: {
        tabler: [
          'brand-youtube',
          'brand-medium',
          'brand-patreon',
          'brand-github',
          'brand-linkedin',
          'mail',
          'brand-bluesky',
          'brand-tiktok',
          'brand-twitter',
          'brand-threads',
          'brand-mastodon',
          'menu',
          'chevron-down',
          'rss',
          'brand-discord',
          'download',
          'brand-facebook',
          'sun',
          'moon',
          'calendar-plus',
          'calendar-event',
        ],
        'simple-line-icons': ['social-spotify'],
        fa: ['podcast'],
        carbon: ['calendar-heat-map'],
        fluent: ['people-audience-20-filled'],
        ri: ['money-euro-circle-fill'],
        ph: ['pencil-circle-bold', 'code-bold', 'music-notes-bold', 'dice-six-bold'],
        'simple-icons': ['applepodcasts', 'amazonmusic', 'pocketcasts'],
      },
    }),

    sitemap({
      filter: isCanonicalHere,
      serialize: customizeSitemapItem,
    }),

    mdx(),

    ...(SITE.trailingSlash ? [trailingSlashLinks()] : []),
  ],

  markdown: {
    processor: unified({
      remarkPlugins: [remarkReadingTime, remarkR2Images, remarkYouTube],
      rehypePlugins: [
        rehypeSlug,
        rehypeSponsorSlot,
        [
          rehypeAutolinkHeadings,
          {
            behavior: 'wrap',
            properties: {
              className: ['heading-link'],
            },
          },
        ],
      ],
    }),
  },

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '~': path.resolve(__dirname, './src'),
      },
    },
  },
});
