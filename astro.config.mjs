import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = '/ecocloud-tech';

/**
 * Ensures any static HTML attributes (href="/...", src="/...") automatically
 * include the configured Astro `base` subpath when deploying to GitHub Pages.
 */
function prefixHtmlBasePaths(basePath) {
  return {
    name: 'prefix-html-base-paths',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const cleanBase = basePath === '/' ? '' : basePath.replace(/\/$/, '');
        if (!cleanBase) return;
        const distDir = fileURLToPath(dir);

        const walk = (folder) => {
          for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
            const fullPath = path.join(folder, entry.name);
            if (entry.isDirectory()) {
              walk(fullPath);
            } else if (entry.name.endsWith('.html')) {
              let html = fs.readFileSync(fullPath, 'utf8');
              html = html.replace(
                /\b(href|src)=(["'])\/(?!\/)/g,
                (match, attr, quote) => {
                  return `${attr}=${quote}${cleanBase}/`;
                }
              );
              // Prevent double prefixing if an attribute already had cleanBase
              const dupRegex = new RegExp(`${cleanBase}${cleanBase}/`, 'g');
              html = html.replace(dupRegex, `${cleanBase}/`);
              fs.writeFileSync(fullPath, html, 'utf8');
            }
          }
        };

        walk(distDir);
      },
    },
  };
}

export default defineConfig({
  site: 'https://kmdsuhail72.github.io',
  base: BASE,
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    react(),
    sitemap(),
    prefixHtmlBasePaths(BASE),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      chunkSizeWarningLimit: 900,
    },
  },
});
