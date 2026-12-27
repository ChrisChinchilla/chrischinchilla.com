// Host-agnostic remote MCP server (Streamable HTTP, stateless), shared by:
//   - the Netlify Function  netlify/functions/mcp.ts
//   - the Cloudflare Worker worker/index.ts
// Each host supplies only a ToolContext (how to read the static JSON API) and, optionally, its own
// rate limiting. Read-only: it serves the content tools from src/shared/content-tools.ts.
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

import { CONTENT_TOOLS, runContentTool, type ContentDetail, type ContentIndex, type ToolContext } from './content-tools';

export type { ToolContext };

const INDEX_TTL_MS = 5 * 60 * 1000;
const MAX_REQUEST_BYTES = 64 * 1024;

const INSTRUCTIONS =
  "Read-only access to Chris Chinchilla's website: blog posts, books, stories, newsletters, music, software, gear, " +
  'courses, games, events, clients, podcasts and videos. Call list_content_types first to see what exists, ' +
  'then list_content / search_content to find entries and get_content to read one in full. ' +
  'Content, listing and about pages also have a Markdown version at their URL plus .md.';

/**
 * Build a ToolContext from a function that fetches a path of the static content API
 * (`/api/content/...`) and returns the Response. The index is cached for 5 minutes per warm
 * instance; failures are not cached.
 */
export const createToolContext = (fetchPath: (path: string) => Promise<Response>): ToolContext => {
  let indexCache: { at: number; promise: Promise<ContentIndex> } | undefined;

  const fetchJson = async <T>(path: string): Promise<T | null> => {
    const response = await fetchPath(path);
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Content API ${path} responded ${response.status}`);
    return (await response.json()) as T;
  };

  return {
    getIndex() {
      if (!indexCache || Date.now() - indexCache.at > INDEX_TTL_MS) {
        const promise = fetchJson<ContentIndex>('/api/content/index.json').then((index) => {
          if (!index) throw new Error('Content index missing');
          return index;
        });
        indexCache = { at: Date.now(), promise };
        promise.catch(() => {
          if (indexCache?.promise === promise) indexCache = undefined;
        });
      }
      return indexCache.promise;
    },
    // Callers (tool handlers) only pass type/id pairs they found in the index, so the path is
    // always one of our own generated files.
    getDetail(type, id) {
      const path = id.split('/').map(encodeURIComponent).join('/');
      return fetchJson<ContentDetail>(`/api/content/${encodeURIComponent(type)}/${path}.json`);
    },
  };
};

// The low-level Server (rather than McpServer) is deliberate: the tool definitions are plain JSON
// Schema shared with WebMCP, and McpServer.registerTool only accepts zod schemas.
const createServer = (context: ToolContext): Server => {
  const server = new Server(
    { name: 'chrischinchilla.com', version: '1.0.0' },
    { capabilities: { tools: {} }, instructions: INSTRUCTIONS },
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: CONTENT_TOOLS.map((tool) => ({
      name: tool.name,
      title: tool.title,
      description: tool.description,
      inputSchema: tool.inputSchema as { type: 'object' },
      annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
    })),
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { isError, data } = await runContentTool(request.params.name, request.params.arguments ?? {}, context);
    return {
      isError,
      content: [{ type: 'text' as const, text: typeof data === 'string' ? data : JSON.stringify(data, null, 2) }],
      ...(!isError && data && typeof data === 'object' ? { structuredContent: data as Record<string, unknown> } : {}),
    };
  });

  return server;
};

// Public, read-only data: allow any origin so browser-based MCP clients and inspectors work.
const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id, Authorization',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id',
  'Access-Control-Max-Age': '86400',
};

// Copies the response so this also works where response headers are immutable (Cloudflare Workers).
export const withCors = (response: Response): Response => {
  const out = new Response(response.body, response);
  for (const [key, value] of Object.entries(CORS_HEADERS)) out.headers.set(key, value);
  return out;
};

export const jsonRpcError = (status: number, code: number, message: string, headers: Record<string, string> = {}) =>
  withCors(
    new Response(JSON.stringify({ jsonrpc: '2.0', error: { code, message }, id: null }), {
      status,
      headers: { 'Content-Type': 'application/json', ...headers },
    }),
  );

/** Handle one request to the MCP endpoint (any method). The host does rate limiting before calling. */
export const handleMcpRequest = async (request: Request, context: ToolContext): Promise<Response> => {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS_HEADERS });

  // Stateless server: no sessions and no server-initiated SSE stream, so only POST is supported.
  if (request.method !== 'POST') {
    return jsonRpcError(405, -32000, 'Method not allowed. POST JSON-RPC to this endpoint.', {
      Allow: 'POST, OPTIONS',
    });
  }

  const declaredLength = Number(request.headers.get('content-length'));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_REQUEST_BYTES) {
    return jsonRpcError(413, -32001, 'Request body is too large.');
  }

  // The platforms' own ceilings are much larger than this endpoint needs. Enforce an application
  // limit even when Content-Length is absent or untrustworthy.
  const body = await request.arrayBuffer();
  if (body.byteLength > MAX_REQUEST_BYTES) return jsonRpcError(413, -32001, 'Request body is too large.');
  const limitedRequest = new Request(request, { body });

  // A fresh server + transport per request keeps this safe for concurrent, stateless use.
  const server = createServer(context);
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  await server.connect(transport);
  try {
    return withCors(await transport.handleRequest(limitedRequest));
  } finally {
    // handleRequest has already produced the full JSON response; release resources.
    void transport.close();
  }
};
