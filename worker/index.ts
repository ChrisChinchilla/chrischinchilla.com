// Cloudflare Worker entrypoint. The site is static (served from ./dist by Workers Static Assets);
// this Worker runs for:
//   - /mcp           the remote MCP server (src/shared/mcp-handler.ts, same code as the Netlify function)
// wrangler.jsonc limits `assets.run_worker_first` to /mcp, so every other request is served by Static
// Assets without invoking this code (and without counting against Worker request limits).
// Markdown negotiation (Accept: text/markdown) is NOT done here: it is a Cloudflare Transform Rule,
// see .claude/CLOUDFLARE-MIGRATION.md.
import { createToolContext, handleMcpRequest, jsonRpcError } from '../src/shared/mcp-handler';

// Minimal local types so the repo doesn't need @cloudflare/workers-types.
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  /** Optional rate limiting binding (wrangler.jsonc `ratelimits`). */
  MCP_LIMITER?: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

// One tool context per isolate, so the 5-minute index cache in createToolContext survives requests.
let toolContext: ReturnType<typeof createToolContext> | undefined;

const handleMcp = async (request: Request, env: Env): Promise<Response> => {
  // Replaces the `rateLimit` block of the Netlify function config (100 requests / 60 s per IP).
  if (env.MCP_LIMITER && request.method === 'POST') {
    const { success } = await env.MCP_LIMITER.limit({ key: request.headers.get('cf-connecting-ip') ?? 'unknown' });
    if (!success) return jsonRpcError(429, -32002, 'Rate limit exceeded. Try again shortly.', { 'Retry-After': '60' });
  }
  // Read the static API straight from this deployment's assets (no network hop, same build as the Worker).
  toolContext ??= createToolContext((path) =>
    env.ASSETS.fetch(new Request(`https://assets.invalid${path}`, { headers: { Accept: 'application/json' } })),
  );
  return handleMcpRequest(request, toolContext);
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/mcp' || pathname === '/mcp/') return handleMcp(request, env);

    // Not reached with the current `run_worker_first`; kept so a wider pattern still serves assets.
    return env.ASSETS.fetch(request);
  },
};
