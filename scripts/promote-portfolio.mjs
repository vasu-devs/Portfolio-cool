import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const output = new URL('../dist/', import.meta.url);
/** An earlier design kept at `path`: canonical to itself, and only a noindex robots tag (its own index tag removed). */
const archived = (html, path) => html
  .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="https://www.siddhvasudev.com/${path}/" />`)
  .replace(/<meta name="robots"[^>]*>/g, '')
  .replace('</head>', '<meta name="robots" content="noindex,follow" /></head>');
const current = readFileSync(new URL('index.html', output), 'utf8');
if (!current.includes('id="root"')) throw new Error('Expected the built legacy portfolio before promotion.');
mkdirSync(new URL('old/', output), { recursive: true });
writeFileSync(new URL('old/index.html', output), archived(current, 'old'));
const paper = readFileSync(new URL('paper/index.html', output), 'utf8');
if (!paper.includes('/paper/paper-v4.css') || !paper.includes('/paper/paper-v6.js')) throw new Error('Paper portfolio assets are missing.');
writeFileSync(new URL('index.html', output), paper); // build-new.mjs then puts v3 at /
// The paper portfolio is kept at /old2/ only; /old3 and /paper redirect there (vercel.json), and the Bleach portfolio lives at /test/.
mkdirSync(new URL('old2/', output), { recursive: true });
const old2 = archived(paper, 'old2');
writeFileSync(new URL('old2/index.html', output), old2);
writeFileSync(new URL('paper/index.html', output), old2); // its source copy must not claim / either
console.log('Published the paper portfolio at /old2/ and the legacy React portfolio at /old/.');
