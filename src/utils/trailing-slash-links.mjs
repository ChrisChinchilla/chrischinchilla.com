import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ORIGIN_PATTERN = /href="(https:\/\/chrischinchilla\.com)?(\/[^"?#]*)([^"]*)"/g;

/**
 * Adds the trailing slash to internal links whose page is built as `<path>/index.html`, so links
 * point straight at the URL Netlify serves instead of through a 301. Many links are built by hand
 * across components and old post bodies; this catches them all in one place. `pageExists` decides
 * which paths are real pages, so redirects, files, functions and the API are left alone.
 */
export const addTrailingSlashes = (html, pageExists) =>
  html.replace(ORIGIN_PATTERN, (match, origin = '', pathname, rest) => {
    if (pathname === '/' || pathname.endsWith('/') || !pageExists(pathname)) return match;
    return `href="${origin}${pathname}/${rest}"`;
  });

const htmlFiles = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });

/** Astro integration: runs `addTrailingSlashes` over every built HTML file. */
export const trailingSlashLinks = () => ({
  name: 'trailing-slash-links',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      const pageExists = (pathname) => {
        try {
          return fs.statSync(path.join(root, decodeURI(pathname), 'index.html')).isFile();
        } catch {
          return false;
        }
      };
      let changed = 0;
      for (const file of htmlFiles(root)) {
        const html = fs.readFileSync(file, 'utf8');
        const updated = addTrailingSlashes(html, pageExists);
        if (updated !== html) {
          fs.writeFileSync(file, updated);
          changed += 1;
        }
      }
      logger.info(`Added trailing slashes to internal links in ${changed} pages`);
    },
  },
});
