// Add an affiliate product: Short.io go-link, logo in R2, entry in src/data/support.json.
// Usage and credentials: .claude/skills/affiliate-link/SKILL.md
// Safe to re-run: steps that are already done are skipped, and nothing existing is overwritten.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const SUPPORT_FILE = 'src/data/support.json';
const SHORT_DOMAIN = 'go.chrischinchilla.com';
const BUCKET = 'ccs-images';
const STEPS = ['link', 'image', 'entry'];
const LOGO_SIZE = 512;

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

function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set (see .claude/skills/affiliate-link/SKILL.md)`);
  return value;
}

async function createLink(slug, url, title) {
  const headers = { Authorization: required('SHORTIO_API_KEY'), 'Content-Type': 'application/json' };
  const query = new URLSearchParams({ domain: SHORT_DOMAIN, path: slug });
  const existing = await fetch(`https://api.short.io/links/expand?${query}`, { headers });
  if (existing.ok) {
    const { originalURL } = await existing.json();
    if (originalURL !== url) throw new Error(`${SHORT_DOMAIN}/${slug} already points to ${originalURL}`);
    return 'already exists';
  }
  if (existing.status !== 404) throw new Error(`Short.io lookup returned ${existing.status}: ${await existing.text()}`);

  const response = await fetch('https://api.short.io/links', {
    method: 'POST',
    headers,
    body: JSON.stringify({ domain: SHORT_DOMAIN, path: slug, originalURL: url, title }),
  });
  if (!response.ok) throw new Error(`Short.io returned ${response.status}: ${await response.text()}`);
  return `created ${(await response.json()).shortURL}`;
}

async function loadImage(source, ext) {
  let data;
  if (/^https?:/.test(source)) {
    const response = await fetch(source);
    if (!response.ok) throw new Error(`Image download returned ${response.status}: ${source}`);
    data = Buffer.from(await response.arrayBuffer());
  } else {
    data = readFileSync(source);
  }
  if (ext === '.svg') return data;
  const { default: sharp } = await import('sharp');
  return sharp(data).resize(LOGO_SIZE, LOGO_SIZE, { fit: 'inside', withoutEnlargement: true }).png().toBuffer();
}

async function uploadImage(key, source, ext) {
  const headers = { Authorization: `Bearer ${required('CLOUDFLARE_API_TOKEN')}` };
  const url = `https://api.cloudflare.com/client/v4/accounts/${required('CLOUDFLARE_ACCOUNT_ID')}/r2/buckets/${BUCKET}/objects/${key}`;
  const existing = await fetch(url, { headers });
  await existing.body?.cancel();
  if (existing.ok) return `already exists, left alone: ${key}`;
  if (existing.status !== 404) throw new Error(`R2 lookup returned ${existing.status}`);

  const response = await fetch(url, {
    method: 'PUT',
    headers: { ...headers, 'Content-Type': ext === '.svg' ? 'image/svg+xml' : 'image/png' },
    body: await loadImage(source, ext),
  });
  if (!response.ok) throw new Error(`R2 upload returned ${response.status}: ${await response.text()}`);
  return `uploaded ${key}`;
}

async function main() {
  const option = { type: 'string' };
  const { values } = parseArgs({
    options: {
      slug: option,
      url: option,
      title: option,
      cta: option,
      description: option,
      image: option,
      only: option,
      'dry-run': { type: 'boolean' },
    },
  });
  for (const name of ['slug', 'url', 'title', 'cta', 'description', 'image']) {
    if (!values[name]) throw new Error(`--${name} is required`);
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(values.slug)) throw new Error('--slug must be lowercase kebab-case');
  if (new URL(values.url).protocol !== 'https:') throw new Error('--url must be https');
  const steps = values.only?.split(',') ?? STEPS;
  const unknown = steps.filter((step) => !STEPS.includes(step));
  if (unknown.length) throw new Error(`Unknown --only step: ${unknown.join(', ')}`);

  const imagePath = /^https?:/.test(values.image) ? new URL(values.image).pathname : values.image;
  const imageExt = extname(imagePath).toLowerCase() === '.svg' ? '.svg' : '.png';
  const entry = buildEntry({ ...values, imageExt });
  if (values['dry-run']) {
    console.log(`Would run: ${steps.join(', ')}\n${values.url}\n${JSON.stringify(entry, null, 2)}`);
    return;
  }

  // The entry goes last, so support.json never points at a link or logo that failed.
  if (steps.includes('link')) console.log(`link: ${await createLink(values.slug, values.url, values.title)}`);
  if (steps.includes('image')) console.log(`image: ${await uploadImage(entry.image, values.image, imageExt)}`);
  if (steps.includes('entry')) {
    const entries = JSON.parse(readFileSync(SUPPORT_FILE, 'utf8'));
    const updated = insertEntry(entries, entry);
    if (updated !== entries) writeFileSync(SUPPORT_FILE, `${JSON.stringify(updated, null, 2)}\n`);
    console.log(`entry: ${updated === entries ? 'already exists, left alone' : 'added'}`);
  }
}

function selfCheck() {
  const entry = buildEntry({ slug: 'x', title: 'T', cta: 'C', description: 'D', imageExt: '.svg' });
  assert.equal(entry.image, 'affiliate/x.svg');
  assert.equal(entry.affiliate_link, 'https://go.chrischinchilla.com/x');
  const entries = [{ slug: 'a' }, { slug: 'ko-fi' }];
  const updated = insertEntry(entries, entry);
  assert.deepEqual(updated.map(({ slug }) => slug), ['a', 'x', 'ko-fi']);
  assert.equal(insertEntry(updated, entry), updated);
  assert.equal(insertEntry([{ slug: 'X' }], entry).length, 1);
  console.log('self-check passed');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv[2] === '--self-check') selfCheck();
  else await main();
}
