import react from '@vitejs/plugin-react';
import { createReadStream } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import { seo } from './scripts/seo.ts';

// The résumé files live in the main site's public/ folder (the build ships them from there); the dev server reads them
// from the same place, so the sheet's Download PDF works locally.
const resumeFiles = (): Plugin => ({
  name: 'resume-files',
  configureServer: (server) => void server.middlewares.use((req, res, next) => {
    const ext = /^\/resume\.(html|pdf)(\?|$)/.exec(req.url ?? '')?.[1];
    if (!ext) return next();
    res.setHeader('Content-Type', ext === 'pdf' ? 'application/pdf' : 'text/html; charset=utf-8');
    createReadStream(new URL(`../public/resume.${ext}`, import.meta.url)).pipe(res);
  }),
});

// The project copy lives in the main site's scripts/ folder, one level up; let the dev server read it.
// dedupe: packages hoisted to the main site's node_modules (React 18) must still get v3's React 19, or the page goes blank.
export default defineConfig({
  plugins: [react(), resumeFiles(), seo()],
  resolve: { dedupe: ['react', 'react-dom'] },
  server: { fs: { allow: ['..'] } },
});
