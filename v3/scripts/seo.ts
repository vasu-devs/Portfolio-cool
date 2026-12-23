// Build step: makes every page readable without JavaScript, for search engines and AI agents.
// Each canonical page has a matching Markdown file. Only public fields enter portfolio.json.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { esc, mdToHtml } from './md-html.ts';
import { aboutMd, allWork, gateMd, homeMd, llmsTxt, noteMd, projectListMd, projectMd, siteMd, topicListMd, topicMd } from '../src/lib/markdown.ts';
import { gateExample } from '../src/lab/gateExample.ts';
import { notes } from '../src/data/notes.ts';
import { publishJournal } from './journal.ts';
import { indexNowMarker } from './indexnow.ts';
import { topics } from '../src/data/expertise.ts';
import experience from '../src/data/experience.json' with { type: 'json' };
import { searchSummary } from '../src/data/work.ts';
import { aliases, person, profiles } from '../src/content.ts';
import { metadata, origin, resumeLd, type Page } from '../src/lib/metadata.ts';
// The link-preview card (public/og.png, from scripts/og-card.html): the hero's look at 1200 × 630.
const IMAGE_ALT = 'Vasu-Devs: Vasudev Siddh, AI engineer. I build AI agents and voice AI that actually ship.';

export function seo(): Plugin {
  let base = '/';
  let outDir = 'dist';
  let publicDir: string;
  return {
    name: 'seo',
    apply: 'build',
    configResolved(c) {
      base = c.base;
      outDir = resolve(c.root, c.build.outDir);
      publicDir = resolve(c.root, '../public');
    },
    closeBundle() {
      const root = origin + base;
      // Social crawlers cache images by URL. Version the published file and keep /og.png valid for old shares.
      const image = readFileSync(join(outDir, 'og.png'));
      const cardUrl = `${root}og.png?v=${createHash('sha256').update(image).digest('hex').slice(0, 12)}`;
      const byline = `<meta name="author" content="${esc(person.name)}" />\n    <link rel="author" href="${root}about" />`;
      const rss = `<link rel="alternate" type="application/rss+xml" title="Engineering notes by ${person.name}" href="${root}feed.xml" />`;
      const { journal, pages: journalPages } = publishJournal(join(publicDir, '2026'), outDir, root, byline, rss);
      const articles = notes.map((note) => ({
        note, url: root + note.path.slice(1), markdown: noteMd(note, root),
      }));
      const shell = readFileSync(join(outDir, 'index.html'), 'utf8');
      const pages: [Page, string][] = [
        ['/', homeMd(root)],
        ['/projects', `# Projects by ${person.name}\n\n${topicListMd(root)}\n\n${projectListMd(root)}`],
        ...topics.map((topic): [Page, string] => [topic.path, topicMd(topic, root)]),
        ['/about', aboutMd(root)],
        ...articles.map(({ note, markdown }): [Page, string] => [note.path, markdown]),
        ['/lab/gate', gateMd(root)],
        ...allWork.map((w): [Page, string] => [w, projectMd(w, root)]),
      ];
      const urls = new Set<string>();
      for (const [page, md] of pages) {
        const { path, url, title, description, type, markdown, ld } = metadata(page, base);
        if (urls.has(url)) throw new Error(`Duplicate canonical URL: ${url}`);
        urls.add(url);
        const head = [
          `<title>${esc(title)}</title>`,
          `<meta name="description" content="${esc(description)}" />`,
          `<link rel="canonical" href="${url}" />`,
          byline,
          '<meta name="robots" content="index,follow,max-image-preview:large" />',
          `<link rel="alternate" type="text/markdown" href="${markdown}" />`,
          rss,
          `<link rel="alternate" type="application/json" title="Portfolio and project index" href="${root}portfolio.json" />`,
          `<meta property="og:type" content="${type}" />`,
          `<meta property="og:site_name" content="${esc(person.handle)}" />`,
          `<meta property="og:title" content="${esc(title)}" />`,
          `<meta property="og:description" content="${esc(description)}" />`,
          `<meta property="og:url" content="${url}" />`,
          `<meta property="og:image" content="${cardUrl}" />`,
          `<meta property="og:image:type" content="image/png" />`,
          `<meta property="og:image:width" content="1200" />`,
          `<meta property="og:image:height" content="630" />`,
          `<meta property="og:image:alt" content="${esc(IMAGE_ALT)}" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
          `<meta name="twitter:site" content="@vasu_devs" />`,
          `<meta name="twitter:creator" content="@vasu_devs" />`,
          `<meta name="twitter:title" content="${esc(title)}" />`,
          `<meta name="twitter:description" content="${esc(description)}" />`,
          `<meta name="twitter:image" content="${cardUrl}" />`,
          `<meta name="twitter:image:alt" content="${esc(IMAGE_ALT)}" />`,
          `<script type="application/ld+json">${ld}</script>`,
        ].join('\n    ');
        const nav = `<nav><a href="${base}">Home</a> · <a href="${base}projects">Projects</a> · <a href="${base}2026">2026</a> · <a href="${base}about">About</a> · <a href="${base}llms.txt">llms.txt</a></nav>`;
        const html = shell
          .replace(/<title>.*?<\/title>\s*<meta name="description"[^>]*>/s, () => head)
          .replace('<div id="root"></div>', () => `<div id="root"><div class="pre">${nav}\n<main>${mdToHtml(md)}</main></div></div>`);
        if (!html.includes('rel="canonical"') || !html.includes('class="pre"')) throw new Error('seo: index.html no longer has the <title>, description or #root this step fills');
        const dir = join(outDir, path);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, 'index.html'), html);
        writeFileSync(join(outDir, `${path === '/' ? 'index' : path}.md`), `${md}\n`);
      }
      const { name, nickname, handle, jobTitle, intro, about, specialties, email, call, socials } = person;
      const portfolio = {
        name, nickname, handle, aliases, jobTitle, intro, about, specialties, email, call, socials,
        sameAs: profiles, url: root, profile: `${root}about`, resume: `${root}resume.html`,
        experience: experience.map(({ title, company, display_date, summary }) => ({
          title, company, period: display_date, summary,
        })),
        journal,
        feed: `${root}feed.xml`,
        demos: [{ name: gateExample.name, url: root + 'lab/gate', markdown: root + 'lab/gate.md',
          description: gateExample.intro, source: gateExample.source, project: root + 'projects/justhireme' }],
        notes: articles.map(({ note, url }) => ({
          title: note.heading, description: note.description, date: note.date, url,
          markdown: url + '.md', sources: note.sources, project: `${root}projects/${note.project.slug}`,
        })),
        expertise: topics.map(({ path, heading, description, cases }) => {
          const url = root + path.slice(1);
          const studies = cases.map(({ name, detail, project }) => ({
            name, detail, url: `${root}projects/${project.slug}`,
          }));
          return {
            name: heading, description, url, markdown: url + '.md',
            projects: studies.map((study) => study.url), cases: studies,
          };
        }),
        projects: allWork.map((w) => ({
          title: w.title, summary: searchSummary(w), role: w.role, status: w.status, domains: w.domains,
          skills: w.skills, facts: w.facts, link: w.link,
          url: `${root}projects/${w.slug}`, markdown: `${root}projects/${w.slug}.md`,
        })),
      };
      writeFileSync(join(outDir, 'portfolio.json'), JSON.stringify(portfolio) + '\n');
      writeFileSync(join(outDir, 'llms.txt'), llmsTxt(root));
      writeFileSync(join(outDir, 'llms-full.txt'), siteMd(root));
      writeFileSync(join(outDir, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Engineering notes by ${esc(person.name)}</title>
  <link>${root}</link>
  <atom:link href="${root}feed.xml" rel="self" type="application/rss+xml" />
  <description>First-hand notes on building and measuring AI systems.</description>
  <language>en</language>
${articles.map(({ note, url, markdown }) => `  <item>
    <title>${esc(note.heading)}</title>
    <link>${url}</link>
    <guid isPermaLink="true">${url}</guid>
    <description>${esc(mdToHtml(markdown))}</description>
  </item>`).join('\n')}
</channel>
</rss>\n`);
      // Keep the printable résumé and its generator unchanged. Share the site's author graph on the web copy.
      const resume = readFileSync(join(publicDir, 'resume.html'), 'utf8');
      if (!resume.includes('</head>') || resume.includes('application/ld+json')) throw new Error('Check résumé metadata before publishing.');
      writeFileSync(join(outDir, 'resume.html'), resume.replace('</head>', () =>
        `${byline}\n    <script type="application/ld+json">${resumeLd(root)}</script>\n</head>`));
      urls.add(`${root}resume.html`);
      for (const url of [journal.url, journal.url + '/wrapped', ...journalPages]) urls.add(url);
      // Verification only. Notify search engines after the live URLs have been checked.
      if (base === '/' && process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_ID) {
        const marker = indexNowMarker(process.env.VERCEL_PROJECT_ID, new URL(root).hostname);
        writeFileSync(join(outDir, marker + '.txt'), marker);
      }
      writeFileSync(join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...urls].map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`);
      console.log(`seo: ${urls.size} sitemap URLs, ${pages.length + 1} Markdown pages and ${allWork.length} projects under ${root}`);
    },
  };
}
