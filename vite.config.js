import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { allRoutes, SITE_URL } from './src/data/seo';

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Search engines and chat apps read the HTML before any script runs, so each
// route gets its own copy of the page shell with its own title and description.
function routeHeads() {
  let outDir;

  const headFor = (shell, { path, title, description }) => {
    const url = `${SITE_URL}${path}`;
    const swaps = [
      [/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`],
      [/(<link rel="canonical" href=")[^"]*(")/, url],
      ...['og:url', 'og:title', 'og:description'].map((key) => [
        new RegExp(`(<meta property="${key}" content=")[^"]*(")`),
        { 'og:url': url, 'og:title': title, 'og:description': description }[key],
      ]),
      ...['description', 'twitter:url', 'twitter:title', 'twitter:description'].map((key) => [
        new RegExp(`(<meta name="${key}" content=")[^"]*(")`),
        { description, 'twitter:url': url, 'twitter:title': title, 'twitter:description': description }[key],
      ]),
    ];
    return swaps.reduce((html, [pattern, value]) => {
      if (!pattern.test(html)) throw new Error(`route-heads: index.html is missing ${pattern}`);
      return html.replace(pattern, value.startsWith('<title>') ? () => value : (_, a, b) => `${a}${escape(value)}${b}`);
    }, shell);
  };

  return {
    name: 'route-heads',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const shell = readFileSync(join(outDir, 'index.html'), 'utf8');
      for (const route of allRoutes) {
        const address = route.file ?? route.path;
        const target = join(outDir, address === '/' ? 'index.html' : `${address.slice(1)}.html`);
        mkdirSync(dirname(target), { recursive: true });
        writeFileSync(target, headFor(shell, route));
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), routeHeads()],
  build: {
    rollupOptions: {
      output: {
        // React changes rarely, so it is cached on its own
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
});
