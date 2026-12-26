// Add an affiliate product's entry to src/data/support.json. Its Short.io link and R2 logo are made
// first, with the tools described in .claude/skills/affiliate-link/SKILL.md.
// Safe to re-run: an existing slug is left alone.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const SUPPORT_FILE = 'src/data/support.json';
const SHORT_DOMAIN = 'go.chrischinchilla.com';

export function buildEntry({ slug, title, cta, description, imageExt }) {
  return {
    slug,
    title,
    cta,
    section: 'affiliate',
    image: `affiliate/${slug}${imageExt}`,
    description,
    affiliate_link: `https://${SHORT_DOMAIN}/${slug}`,
  };
}

// New entries go before the trailing `ko-fi` core entry.
export function insertEntry(entries, entry) {
  if (entries.some(({ slug }) => slug.toLowerCase() === entry.slug)) return entries;
  const end = entries.findIndex(({ slug }) => slug === 'ko-fi');
  return entries.toSpliced(end === -1 ? entries.length : end, 0, entry);
}

function main() {
  const option = { type: 'string' };
  const { values } = parseArgs({
    options: {
      slug: option,
      title: option,
      cta: option,
      description: option,
      image: option,
      'dry-run': { type: 'boolean' },
    },
  });
  for (const name of ['slug', 'title', 'cta', 'description', 'image']) {
    if (!values[name]) throw new Error(`--${name} is required`);
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(values.slug)) throw new Error('--slug must be lowercase kebab-case');
  const imageExt = extname(values.image).toLowerCase();
  if (!['.svg', '.png'].includes(imageExt)) throw new Error('--image must be an .svg or .png file');
  const entry = buildEntry({ ...values, imageExt });
  if (values['dry-run']) {
    console.log(JSON.stringify(entry, null, 2));
    return;
  }

  const entries = JSON.parse(readFileSync(SUPPORT_FILE, 'utf8'));
  const updated = insertEntry(entries, entry);
  if (updated !== entries) writeFileSync(SUPPORT_FILE, `${JSON.stringify(updated, null, 2)}\n`);
  console.log(updated === entries ? `${values.slug} already exists, left alone` : `Added ${values.slug}`);
}

function selfCheck() {
  const entry = buildEntry({ slug: 'x', title: 'T', cta: 'C', description: 'D', imageExt: '.svg' });
  assert.equal(entry.image, 'affiliate/x.svg');
  assert.equal(entry.affiliate_link, 'https://go.chrischinchilla.com/x');
  const entries = [{ slug: 'a' }, { slug: 'ko-fi' }];
  const updated = insertEntry(entries, entry);
  assert.deepEqual(
    updated.map(({ slug }) => slug),
    ['a', 'x', 'ko-fi']
  );
  assert.equal(insertEntry(updated, entry), updated);
  assert.equal(insertEntry([{ slug: 'X' }], entry).length, 1);
  console.log('self-check passed');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv[2] === '--self-check') selfCheck();
  else main();
}
