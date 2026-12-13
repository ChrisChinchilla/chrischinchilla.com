import type { APIRoute, GetStaticPaths } from 'astro';

import { getMarkdownPages } from '~/utils/markdown-pages';

// Markdown version of every page that has one: /blog/2026/some-post.md, /blog.md, /cv.md,
// /index.md (home). See src/utils/markdown-pages.ts.
export const getStaticPaths = (async () => {
  const pages = await getMarkdownPages();
  return [...pages.keys()].map((path) => ({ params: { mdPath: path === '/' ? 'index' : path.slice(1) } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const pages = await getMarkdownPages();
  const page = pages.get(params.mdPath === 'index' ? '/' : `/${params.mdPath}`);
  if (!page) return new Response('Not found', { status: 404 });
  return new Response(await page.render(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
