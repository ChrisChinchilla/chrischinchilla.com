// Checks the home page "Highlights" rules (see .claude/CLAUDE.md). Warns by default; --strict exits 1.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';

const DAY = 864e5;
const now = Date.now();
const dateKeys = ['start_date', 'publishDate', 'publish_date', 'release_date', 'date', 'modifiedDate'];
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : /\.mdx?$/.test(e.name) ? [join(dir, e.name)] : []
  );

const items = [];
const newsletters = [];
const unfeaturedUpcoming = [];
for (const type of ['posts', 'books', 'events', 'podcasts', 'newsletters', 'stories', 'music', 'games', 'gear']) {
  for (const file of walk(`src/content/${type}`)) {
    const { data } = matter(readFileSync(file, 'utf8'));
    const key = dateKeys.find((k) => data[k]);
    const date = key ? new Date(data[key]) : null;
    const flagged = !!(data.herotext && data.heroimage);
    if (type === 'newsletters' && date) newsletters.push({ file, date, flagged });
    if (type === 'events' && date && date >= now - DAY && date <= now + 42 * DAY && !flagged) unfeaturedUpcoming.push(file);
    if (flagged) items.push({ file, type, date });
  }
}

const problems = [];
// The static homepage adds one automatic software slot, independent of manual throwbacks.
const hasSoftware = walk('src/content/software').some((file) => !file.split('/').pop().startsWith('_'));
if (!hasSoftware) problems.push('No software project available to feature.');
const count = items.length + Number(hasSoftware);
const latest = newsletters.sort((a, b) => b.date - a.date)[0];
if (!latest?.flagged) problems.push(`Latest newsletter (${latest?.file}) is not featured.`);
for (const n of items.filter((i) => i.type === 'newsletters' && i.file !== latest?.file)) problems.push(`Older newsletter still featured: ${n.file}`);
for (const e of items.filter((i) => i.type === 'events' && i.date && i.date < now - DAY)) problems.push(`Past event still featured: ${e.file}`);
for (const f of unfeaturedUpcoming) problems.push(`Event in next 6 weeks not featured: ${f}`);
if (!items.some((i) => i.date && i.date < now - 365 * DAY)) problems.push('No throwback (featured item older than 12 months).');
if (count < 6) problems.push(`Only ${count} featured items; fill to at least 6 with the latest content.`);

if (problems.length) {
  console.warn(`\nHome highlights check:\n${problems.map((p) => `  - ${p}`).join('\n')}\n`);
  if (process.argv.includes('--strict')) process.exit(1);
} else console.log('Home highlights check: OK');
