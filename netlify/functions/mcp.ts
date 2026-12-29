// Remote MCP server for chrischinchilla.com at /mcp, as a Netlify Function. The server itself is
// host-agnostic (src/shared/mcp-handler.ts); the Cloudflare Worker (worker/index.ts) uses the same
// code. Read-only: it serves the static JSON API generated at build time (/api/content/**).
import type { Config } from '@netlify/functions';

import { createToolContext, handleMcpRequest } from '../../src/shared/mcp-handler';

const SITE_URL = 'https://chrischinchilla.com';

// Fetch the static API from the deploy this function belongs to (falls back to production).
const baseUrl = (): string => process.env.DEPLOY_URL || process.env.URL || SITE_URL;

const context = createToolContext((path) => fetch(`${baseUrl()}${path}`, { headers: { Accept: 'application/json' } }));

export default (request: Request): Promise<Response> => handleMcpRequest(request, context);

export const config: Config = {
  path: '/mcp',
  rateLimit: {
    windowLimit: 100,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
};
