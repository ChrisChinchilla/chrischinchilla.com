// Copy an issue's Raindrop bookmarks into its Markdown file, so they can be deleted after publishing.
// Usage: npm run newsletter-links -- <id> | --all
// Re-running only appends bookmarks whose URL is not already in the file.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const DIR = 'src/content/newsletters';
const COLLECTION = 45559645;

export function appendLinks(markdown, links) {
  const blocks = [];
  for (const { link, title, cover, note } of links) {
    const text = [markdown, ...blocks].join('\n');
    if (text.includes(`<${link}>`) || text.includes(`](${link})`)) continue;
    const heading = `## ${title.replace(/\s+/g, ' ').replace(/[\\`*_[\]<>]/g, '\\$&')}`;
    blocks.push([heading, cover && `![](<${cover}>)`, `<${link}>`, note?.trim()].filter(Boolean).join('\n\n'));
  }
  return {
    added: blocks.length,
    skipped: links.length - blocks.length,
    markdown: blocks.length ? `${markdown.trimEnd()}\n\n${blocks.join('\n\n')}\n` : markdown,
  };
}

async function fetchLinks(id) {
  const items = [];
  for (let page = 0; ; page++) {
    const url = `https://api.raindrop.io/rest/v1/raindrops/${COLLECTION}?sort=-created&perpage=50&page=${page}&search=${id}`;
    const response = await fetch(url, { headers: { Authorization: `Bearer ${process.env.RAINDROP}` } });
    if (!response.ok) throw new Error(`Raindrop returned ${response.status} for issue ${id}`);
    const batch = (await response.json()).items;
    items.push(...batch);
    if (batch.length < 50) return items;
  }
}

async function main(arg) {
  if (!arg) throw new Error('Usage: npm run newsletter-links -- <id> | --all');
  if (!process.env.RAINDROP) throw new Error('RAINDROP is not set (add it to .env)');
  const ids =
    arg === '--all' ? readdirSync(DIR).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)) : [arg];

  for (const id of ids) {
    const file = `${DIR}/${id}.md`;
    if (!existsSync(file)) throw new Error(`No such issue: ${file}`);
    const source = readFileSync(file, 'utf8');
    const date = new Date(source.match(/^date:\s*['"]?([^'"\n]+)/m)?.[1]);
    if (Number.isNaN(date.getTime())) throw new Error(`No readable date in ${file}`);

    const found = await fetchLinks(id);
    // Bookmarks created after the issue date are not part of it.
    const links = found.filter((item) => new Date(item.created) <= date);
    const { markdown, added, skipped } = appendLinks(source, links);
    if (added) writeFileSync(file, markdown);
    console.log(`${id}: ${found.length} found, ${added} added, ${skipped} already in the file, ${found.length - links.length} newer than the issue date`);
  }
}

function selfCheck() {
  const links = [{ link: 'https://a.example/x', title: 'A [b]', cover: 'https://a.example/c d.png', note: 'Note' }];
  const first = appendLinks('Intro\n', [...links, ...links]);
  assert.equal(first.skipped, 1);
  assert.equal(
    first.markdown,
    'Intro\n\n## A \\[b\\]\n\n![](<https://a.example/c d.png>)\n\n<https://a.example/x>\n\nNote\n'
  );
  assert.deepEqual(appendLinks(first.markdown, links), { added: 0, skipped: 1, markdown: first.markdown });
  console.log('self-check passed');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv[2] === '--self-check') selfCheck();
  else await main(process.argv[2]);
}
