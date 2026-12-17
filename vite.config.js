import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/** Normalizes VITE_BASE_PATH for root ('/') or subpath ('/RepoName/') deployments. */
export function normalizeBasePath(rawBase) {
  if (!rawBase || rawBase.trim() === '' || rawBase.trim() === '/') return '/';
  const cleaned = rawBase.trim().replace(/^\/+|\/+$/g, '');
  return `/${cleaned}/`;
}

function githubPagesSpaFallbackPlugin() {
  let outDir = 'dist';
  return {
    name: 'github-pages-spa-fallback',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const indexFile = path.resolve(outDir, 'index.html');
      const fallbackFile = path.resolve(outDir, '404.html');
      if (fs.existsSync(indexFile)) {
        fs.copyFileSync(indexFile, fallbackFile);
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: normalizeBasePath(process.env.VITE_BASE_PATH),
  plugins: [react(), githubPagesSpaFallbackPlugin()],
});
