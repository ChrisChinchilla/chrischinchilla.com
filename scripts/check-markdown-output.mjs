import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { toString } from 'mdast-util-to-string';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';

const read = (file) => readFileSync('dist/' + file, 'utf8');
const { site, items } = JSON.parse(read('api/content/index.json'));
const posts = items.filter((item) => item.type === 'blog');
const parser = unified().use(remarkParse);

function checkLink(file, label, destination) {
  const line = read(file)
    .split('\n')
    .find((line) => line.includes(destination));
  assert.ok(line, `${file} lacks ${destination}`);
  const links = [];
  visit(parser.parse(line), 'link', (node) => {
    links.push([toString(node), node.url]);
  });
  assert.deepEqual(links[0], [label, destination], file);
}

const article = posts.find((post) => post.title.includes('Replex.Io [Audio'));
assert.ok(article, 'Missing the unmatched bracket regression case');
for (const file of ['index.md', 'llms.txt', 'llms-full.txt']) {
  checkLink(file, article.title, article.externalUrl);
}
checkLink('blog.md', article.title, site.url + article.url + '.md');
checkLink('community.md', 'my software projects', site.url + '/software');
checkLink('ai.md', '/api/content/index.json', site.url + '/api/content/index.json');

// Compare the archive's published date with the posts in its rendered ItemList.
const html = read('blog/2/index.html');
const data = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map((m) =>
  JSON.parse(m[1])
);
const entries = data.find((node) => node['@type'] === 'ItemList').itemListElement;
const today = new Date().toISOString().slice(0, 10);
const dates = entries.flatMap(({ url }) => {
  const post = posts.find((item) => item.url === url || item.externalUrl === url);
  assert.ok(post, 'Missing blog entry ' + url);
  return [post.date, post.modifiedDate].filter((date) => date && date <= today);
});
assert.ok(dates.length);
assert.equal(data.find((node) => node['@type'] === 'WebPage').dateModified, dates.sort().at(-1), '/blog/2');
console.log('Generated Markdown links and archive date verified');
