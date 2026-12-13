import type { ContentRecord } from '~/shared/content-tools';

/** URL of a page's Markdown version. */
export const markdownPath = (pagePath: string): string => `${pagePath === '/' ? '/index' : pagePath}.md`;

export const escapeMarkdownLabel = (title: string): string =>
  title.replace(/\s+/g, ' ').replace(/[\\[\]*_~`<>]/g, '\\$&');

// List-only entries use the listing URL. A paired video links to its article under /blog.
export const listingLink = (detail: ContentRecord, listUrl: string, origin: string): string | undefined => {
  if (detail.url === listUrl) return undefined;
  const title = escapeMarkdownLabel(detail.title);
  const summary = detail.summary ? `: ${detail.summary.replace(/\s+/g, ' ')}` : '';
  return `- [${title}](${origin}${markdownPath(detail.url)})${detail.date ? ` (${detail.date})` : ''}${summary}`;
};
