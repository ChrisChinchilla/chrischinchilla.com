// Converts a page's rendered body HTML (the content layer's `entry.rendered.html`) back to
// Markdown for the `.md` versions of pages. Plain Node + unified only, so the self-check
// (`node src/utils/html-to-markdown.check.ts`) runs without Astro.
import type { Element, ElementContent, Root } from 'hast';
import rehypeParse from 'rehype-parse';
import rehypeRemark from 'rehype-remark';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkStringify from 'remark-stringify';
import { unified } from 'unified';
import { SKIP, visit } from 'unist-util-visit';

/** Marker that `rehype-sponsor-slot.mjs` puts where the page shows the sponsor block. */
export const SPONSOR_SLOT = '<div data-sponsor-slot=""></div>';

const classes = (node: Element): string[] => {
  const value = node.properties?.className;
  return Array.isArray(value) ? value.map(String) : [];
};

const text = (value: string): ElementContent => ({ type: 'text', value });

// Fixes the parts of the site's rendered HTML that would otherwise convert badly.
const rehypeTidy = (origin: string) => (tree: Root) => {
  visit(tree, 'element', (node, index, parent) => {
    if (!parent || index === undefined) return;

    // rehype-autolink-headings wraps every heading in a self-link; keep just the text.
    if (node.tagName === 'a' && classes(node).includes('heading-link')) {
      parent.children.splice(index, 1, ...node.children);
      return [SKIP, index];
    }

    // Local images are only resolved when the page itself renders (`__ASTRO_IMAGE_` holds the
    // source and alt), so the URL isn't known here.
    // shortcut: keeps the alt text only (1 post today); resolve with astro:assets getImage if it grows.
    const astroImage = node.properties?.__ASTRO_IMAGE_ ?? node.properties?.__astro_image_;
    if (node.tagName === 'img' && typeof astroImage === 'string') {
      let alt = '';
      try {
        alt = String(JSON.parse(astroImage).alt ?? '');
      } catch {
        // Leave alt empty.
      }
      parent.children.splice(index, 1, ...(alt ? [text(`(Image: ${alt})`)] : []));
      return [SKIP, index];
    }

    // Absolute URLs, so copied or fetched Markdown still works outside the site.
    for (const key of ['href', 'src']) {
      const value = node.properties?.[key];
      if (typeof value !== 'string') continue;
      if (value.startsWith('//')) node.properties[key] = `https:${value}`;
      else if (value.startsWith('/')) node.properties[key] = `${origin}${value}`;
    }

    // Embeds only become links when they have a title.
    if (node.tagName === 'iframe' && !node.properties.title) node.properties.title = 'Embedded content';
  });
};

// Resolve only actual Markdown destinations, leaving code examples alone.
export function resolveMarkdownLinks(body: string, page: URL): string {
  const processor = unified().use(remarkParse).use(remarkGfm).use(remarkStringify, { bullet: '-' });
  const tree = processor.parse(body);
  visit(tree, (node) => {
    if (node.type === 'link' || node.type === 'image' || node.type === 'definition') {
      node.url = URL.parse(node.url, page)?.href ?? node.url;
    }
  });
  return processor.stringify(tree).trim();
}

export async function htmlToMarkdown(html: string, origin: string): Promise<string> {
  const file = await unified()
    .use(rehypeParse, { fragment: true })
    .use(rehypeTidy, origin)
    .use(rehypeRemark)
    .use(remarkGfm)
    .use(remarkStringify, { bullet: '-', emphasis: '*', rule: '-' })
    .process(html);
  return String(file).trim();
}

/**
 * Converts body HTML and puts `sponsor` where the page shows the sponsor block: at the
 * `SPONSOR_SLOT` marker when there is one (posts, stories), otherwise at the end.
 */
export async function bodyToMarkdown(html: string, origin: string, sponsor: string): Promise<string> {
  const [before, ...rest] = html.split(SPONSOR_SLOT);
  const parts = [await htmlToMarkdown(before, origin)];
  if (sponsor) parts.push(sponsor);
  if (rest.length) parts.push(await htmlToMarkdown(rest.join(''), origin));
  return parts.filter(Boolean).join('\n\n');
}
