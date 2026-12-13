// Agent Skills discovery index (/.well-known/agent-skills/index.json, Cloudflare RFC draft
// v0.2.0: https://github.com/cloudflare/agent-skills-discovery-rfc). Skills are static files in
// public/.well-known/agent-skills/<name>/SKILL.md; the index takes each description from the
// file's frontmatter and hashes the file's bytes, so it can't drift from what is served.
// Plain Node only, so scripts/markdown.test.mjs can test it.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export const AGENT_SKILLS_SCHEMA = 'https://schemas.agentskills.io/discovery/0.2.0/schema.json';

// Agent Skills naming rules: lowercase letters, digits and single hyphens, 1-64 characters.
const NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function buildAgentSkillsIndex(dir: string) {
  const names = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  const skills = names.map((name) => {
    const bytes = fs.readFileSync(path.join(dir, name, 'SKILL.md'));
    const { data } = matter(bytes.toString('utf-8'));
    // Fail the build rather than publish an index that clients would reject.
    if (data.name !== name || name.length > 64 || !NAME.test(name)) {
      throw new Error(`Agent skill "${name}": frontmatter name must equal the folder name and follow the naming rules`);
    }
    const description = typeof data.description === 'string' ? data.description.trim() : '';
    if (!description || description.length > 1024) {
      throw new Error(`Agent skill "${name}": description must be 1-1024 characters`);
    }
    return {
      name,
      type: 'skill-md',
      description,
      url: `/.well-known/agent-skills/${name}/SKILL.md`,
      digest: `sha256:${createHash('sha256').update(bytes).digest('hex')}`,
    };
  });

  return { $schema: AGENT_SKILLS_SCHEMA, skills };
}
