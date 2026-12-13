import path from 'node:path';
import type { APIRoute } from 'astro';

import { buildAgentSkillsIndex } from '~/utils/agent-skills';

// Agent Skills discovery index. The skills themselves are static files in
// public/.well-known/agent-skills/<name>/SKILL.md; see src/utils/agent-skills.ts.
export const GET: APIRoute = () =>
  new Response(JSON.stringify(buildAgentSkillsIndex(path.resolve('public/.well-known/agent-skills')), null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
