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

// Dev has no built pages to check, so guess: skip files and paths that are not pages.
const DEV_NON_PAGE = /^\/(api|mcp|_astro|_image|@|src|node_modules|\.well-known)(\/|$)|\.[a-z0-9]+$/i;
const devPageExists = (pathname) => !DEV_NON_PAGE.test(pathname);

const redirectToSlash = (req, res, next) => {
  const [pathname, query = ''] = (req.url ?? '').split(/\?(.*)/s);
  if (req.method !== 'GET' || pathname.endsWith('/') || !devPageExists(pathname)) return next();
  res.statusCode = 301;
  res.setHeader('Location', `${pathname}/${query ? `?${query}` : ''}`);
  res.end();
};

/** Astro integration: runs `addTrailingSlashes` over every built HTML file. */
export const trailingSlashLinks = () => ({
  name: 'trailing-slash-links',
  hooks: {
    // `astro dev` has no build pass, so hand-built links lack the slash and Astro 404s them with
    // its "trailingSlash is always" notice. Redirect them like Netlify does instead. Astro puts its
    // own check at the very front of the stack in a post-hook, so ours must be a post-hook from a
    // later plugin to land in front of it. (Patching the response stream instead hung the server.)
    'astro:config:setup': ({ command, updateConfig }) => {
      if (command !== 'dev') return;
      updateConfig({
        vite: {
          plugins: [
            {
              name: 'trailing-slash-redirect',
              configureServer: (server) => () => {
                server.middlewares.stack.unshift({ route: '', handle: redirectToSlash });
              },
            },
          ],
        },
      });
    },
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
