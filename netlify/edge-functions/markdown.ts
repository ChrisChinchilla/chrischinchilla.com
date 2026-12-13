// Both representations vary on Accept, including HTML when a Markdown file is missing.

// The one Context method used here (avoids depending on @netlify/edge-functions for types).
interface Context {
  next: () => Promise<Response>;
}

const varyOnAccept = (headers: Headers) => {
  const values = headers
    .get('Vary')
    ?.toLowerCase()
    .split(',')
    .map((value) => value.trim());
  if (!values?.includes('accept') && !values?.includes('*')) headers.append('Vary', 'Accept');
};

// Markdown requires an explicit request and wins ties with HTML.
const prefersMarkdown = (accept: string | null): boolean => {
  if (!accept) return false;
  const qualities = new Map<string, number>();
  // Delimiters in quoted parameter values are data, including after escaped quotes.
  const ranges = accept.toLowerCase().replace(/"(?:[^"\\]|\\.)*"/g, '""');
  for (const range of ranges.split(',')) {
    const [type, ...params] = range.trim().split(/\s*;\s*/);
    const weight = params.find((param) => /^q\s*=/.test(param));
    const quality = weight ? Number(weight.slice(weight.indexOf('=') + 1)) : 1;
    if (quality >= 0 && quality <= 1) qualities.set(type, quality);
  }
  const markdown = qualities.get('text/markdown') ?? 0;
  const html = qualities.get('text/html') ?? qualities.get('text/*') ?? qualities.get('*/*') ?? 0;
  return markdown > 0 && markdown >= html;
};

export default async (request: Request, context: Context): Promise<Response> => {
  if (prefersMarkdown(request.headers.get('Accept'))) {
    const url = new URL(request.url);
    // Keep even paths beginning with // on this origin.
    url.pathname = `${url.pathname.replace(/\/+$/, '') || '/index'}.md`;
    url.search = '';
    const markdown = await fetch(url, { redirect: 'manual' }).catch(() => null);
    if (markdown?.ok) {
      const headers = new Headers(markdown.headers);
      headers.delete('X-Robots-Tag');
      headers.set('Content-Type', 'text/markdown; charset=utf-8');
      varyOnAccept(headers);
      return new Response(request.method === 'HEAD' ? null : markdown.body, { status: 200, headers });
    }
  }

  const response = await context.next();
  varyOnAccept(response.headers);
  return response;
};

export const config = {
  path: '/*',
  // Assets, the API, the MCP server and anything with a file extension (including the .md files
  // fetched above, so this never calls itself).
  excludedPath: ['/_astro/*', '/api/*', '/mcp', '/*.*'],
  method: ['GET'], // Netlify's manifest rejects HEAD
};
