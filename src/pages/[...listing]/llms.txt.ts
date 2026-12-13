import type { APIRoute, GetStaticPaths } from 'astro';

import { getMarkdownPages } from '~/utils/markdown-pages';

// Listing pages as llms.txt files (/blog/llms.txt, /tech/llms.txt, /tech/blog/llms.txt), the same
// text as their .md versions. The site-wide /llms.txt is src/pages/llms.txt.ts.
export const getStaticPaths = (async () => {
  const pages = await getMarkdownPages();
  return [...pages.values()]
    .filter((page) => page.listing)
    .map((page) => ({ params: { listing: page.path.slice(1) } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const page = (await getMarkdownPages()).get(`/${params.listing}`);
  if (!page?.listing) return new Response('Not found', { status: 404 });
  return new Response(await page.render(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
