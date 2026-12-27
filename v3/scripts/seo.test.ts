import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { seo } from './seo.ts';
import { searchSummary, work } from '../src/data/work.ts';
import { topics } from '../src/data/expertise.ts';
import experience from '../src/data/experience.json' with { type: 'json' };
import { notes } from '../src/data/notes.ts';
import { indexNowMarker } from './indexnow.ts';
import { person } from '../src/content.ts';

function buildPages(outDir: string) {
  copyFileSync(new URL('../index.html', import.meta.url), join(outDir, 'index.html'));
  copyFileSync(new URL('../public/og.png', import.meta.url), join(outDir, 'og.png'));
  const plugin = seo();
  plugin.configResolved({ root: process.cwd(), base: '/', build: { outDir } });
  plugin.closeBundle();
}

test('only the production host serves its IndexNow verification file', (t) => {
  const project = 'prj_fixture';
  const marker = indexNowMarker(project, 'www.siddhvasudev.com');
  assert.match(marker, /^[a-f0-9]{64}$/);
  assert.notEqual(marker, indexNowMarker(project, 'example.com'));
  const saved = process.env;
  t.after(() => { process.env = saved; });
  for (const env of ['preview', 'production']) {
    process.env = { ...saved, VERCEL_PROJECT_ID: project, VERCEL_ENV: env };
    const outDir = mkdtempSync(join(tmpdir(), 'portfolio-proof-'));
    t.after(() => rmSync(outDir, { recursive: true, force: true }));
    buildPages(outDir);
    const file = join(outDir, marker + '.txt');
    if (env === 'production') assert.equal(readFileSync(file, 'utf8'), marker);
    else assert.equal(existsSync(file), false);
  }
});

test('a crawler can resolve every canonical, project and alternate from the public index', (t) => {
  const outDir = mkdtempSync(join(tmpdir(), 'portfolio-crawl-'));
  t.after(() => rmSync(outDir, { recursive: true, force: true }));
  buildPages(outDir);

  const read = (path: string) => readFileSync(join(outDir, path), 'utf8');
  const root = 'https://www.siddhvasudev.com/';
  const image = readFileSync(join(outDir, 'og.png'));
  assert.equal(image.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.deepEqual([image.readUInt32BE(16), image.readUInt32BE(20)], [1200, 630]);
  const cardUrl = root + 'og.png?v=' + createHash('sha256').update(image).digest('hex').slice(0, 12);
  const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const pages = ['', 'projects', 'about', 'lab/gate', 'expertise/voice-ai', 'expertise/rag', 'expertise/browser-automation',
    'notes/svara-linux-dictation', 'notes/waldo-pdf-rag', ...work.map((w) => 'projects/' + w.slug)];
  const journal = JSON.parse(read('2026/projects.json')).map((entry: { html: string }) => '2026/' + entry.html);
  assert.deepEqual(urls.sort(), [...pages, 'resume.html', '2026', '2026-wrapped', ...journal].map((path) => root + path).sort());
  const printable = readFileSync(new URL('../../public/resume.html', import.meta.url), 'utf8');
  assert.equal(read('resume.html').split('<body>')[1], printable.split('<body>')[1]);
  assert.ok(read('resume.html').includes(`rel="canonical" href="${root}resume.html"`));
  for (const path of [...pages, 'resume.html', '2026']) {
    const html = read(path === 'resume.html' ? path : join(path, 'index.html'));
    assert.ok(html.includes(`rel="author" href="${root}about"`), path);
    const graph = JSON.parse(html.match(/application\/ld\+json">(.+)<\/script>/)![1])['@graph'];
    const authors = graph.filter((item: Record<string, string>) => item['@type'] === 'Person');
    assert.equal(authors.length, 1, path);
    const [author] = authors;
    assert.equal(author['@id'], root + '#person');
    assert.equal(author.name, 'Vasudev Siddh');
    assert.deepEqual(author.alternateName, ['Vasu', 'VASU-DEVS']);
    assert.equal(author.jobTitle, 'AI Engineer');
    assert.equal(author.mainEntityOfPage['@id'], root + 'about#page');
    assert.ok(author.sameAs.includes('https://github.com/vasu-devs') && author.sameAs.includes('https://peerlist.io/vasu_devs'));
    const document = graph.find((n: Record<string, string>) => n['@id'] === root + path + '#page');
    assert.equal(document.author['@id'], author['@id']);
    if (path === 'about') {
      assert.equal(document['@type'], 'ProfilePage');
      assert.equal(document.mainEntity['@id'], author['@id']);
    }
  }
  for (const file of ['index.md', 'about.md', 'llms.txt', 'llms-full.txt']) {
    const introduction = read(file).split('\n')[0];
    assert.match(introduction, /Vasudev Siddh \(Vasu\) · AI Engineer in India/);
    assert.ok(read(file).includes(`[VASU-DEVS](${root})`));
  }
  assert.match(read('index.html'), /<title>Vasu \(Vasudev Siddh\) \| AI Engineer in India<\/title>/);
  const titles = new Set<string>();
  for (const path of pages) {
    const html = read(join(path, 'index.html'));
    const md = (path || 'index') + '.md';
    assert.equal(html.match(/rel="canonical"/g)?.length, 1);
    assert.ok(html.includes(`rel="canonical" href="${root + path}"`), path);
    assert.ok(html.includes(`property="og:url" content="${root + path}"`), path);
    assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), path);
    assert.deepEqual([...html.matchAll(/property="og:image" content="([^"]+)"/g)].map(m => m[1]), [cardUrl], path);
    assert.deepEqual([...html.matchAll(/name="twitter:image" content="([^"]+)"/g)].map(m => m[1]), [cardUrl], path);
    assert.ok(html.includes(`type="text/markdown" href="${root + md}"`), path);
    assert.ok(html.includes('type="application/rss+xml"') && html.includes(`href="${root}feed.xml"`), path);
    assert.match(read(md), /^# .+/);
    assert.equal(html.match(/<h1>/g)?.length, 1, path);
    assert.doesNotMatch(html, /noindex|\?p=/);
    titles.add(html.match(/<title>(.+)<\/title>/)![1]);
  }
  assert.equal(titles.size, pages.length);
  const feed = JSON.parse(read('portfolio.json'));
  assert.equal(feed.name, person.name);
  assert.equal(feed.nickname, 'Vasu');
  assert.equal(feed.jobTitle, 'AI Engineer');
  assert.deepEqual(feed.aliases, ['Vasu', 'VASU-DEVS']);
  assert.equal(feed.profile, root + 'about');
  assert.equal(feed.experience.length, experience.length);
  const about = read('about.md');
  for (const [index, role] of experience.entries()) {
    const item = feed.experience[index];
    assert.deepEqual(Object.keys(item).sort(), ['company', 'period', 'summary', 'title']);
    assert.equal(item.title, role.title);
    assert.ok(about.includes(`### ${item.company}: ${item.title} (${item.period})\n\n${item.summary}\n`));
  }
  const demo = feed.demos.find((item: { url: string }) => item.url === root + 'lab/gate');
  assert.equal(demo.markdown, root + 'lab/gate.md');
  assert.ok(read('llms.txt').includes(demo.markdown));
  for (const file of ['lab/gate/index.html', 'lab/gate.md', 'llms-full.txt']) {
    const text = read(file);
    for (const sample of ['7 days ago', '8 days ago', 'scores 91', 'drops to 56', 'deducts 35 points', demo.project, demo.source]) {
      assert.ok(text.includes(sample), file + ' missing ' + sample);
    }
  }
  assert.equal(feed.notes.length, notes.length);
  assert.equal(read('feed.xml').match(/<item>/g)?.length, notes.length);
  for (const [index, note] of notes.entries()) {
    const item = feed.notes[index];
    assert.equal(item.project, root + 'projects/' + note.project.slug);
    assert.equal(item.title, note.heading);
    const articlePath = note.path.slice(1);
    const articleUrl = root + articlePath;
    assert.equal(item.url, articleUrl);
    assert.equal(item.markdown, articleUrl + '.md');
    assert.ok(read('feed.xml').includes(`<guid isPermaLink="true">${articleUrl}</guid>`));
    assert.ok(read('llms.txt').includes(`(${articleUrl}.md)`));
    assert.ok(read('llms-full.txt').includes(note.intro));
    for (const path of ['index.html', note.topic.slice(1) + '/index.html', 'projects/' + note.project.slug + '/index.html']) {
      assert.ok(read(path).includes(`href="${articleUrl}"`), path);
    }
    const article = read(articlePath + '/index.html');
    const articleGraph = JSON.parse(article.match(/application\/ld\+json">(.+)<\/script>/)![1])['@graph'];
    const entity = articleGraph.find((entry: Record<string, string>) => entry['@type'] === 'Article');
    assert.equal(entity.author['@id'], root + '#person');
    assert.equal(entity.headline, note.heading);
    for (const { url } of note.sources) {
      assert.ok(entity.citation.includes(url) && article.includes(`href="${url}"`));
    }
  }
  assert.doesNotMatch(read('llms-full.txt'), /54 ms (?:to (?:the )?first word|first word)|first word (?:appeared )?in 54 ms/i);
  assert.match(read('index.html'), /<meta name="google-site-verification" content="[^"]+" \/>/);
  assert.equal(feed.expertise.length, topics.length);
  for (const topic of topics) {
    const path = topic.path.slice(1);
    const html = read(path + '/index.html');
    const entry = feed.expertise.find((item: { url: string }) => item.url === root + path);
    assert.equal(entry.markdown, root + path + '.md');
    assert.deepEqual(entry.cases.map((item: { url: string }) => item.url), entry.projects);
    assert.equal(entry.cases.length, topic.cases.length);
    for (const index of ['index.html', 'about/index.html', 'projects/index.html']) {
      assert.ok(read(index).includes(`href="${root + path}"`), index);
    }
    assert.ok(read('llms.txt').includes(`(${entry.markdown})`));
    assert.ok(read('llms-full.txt').includes(topic.answer));
    assert.ok(html.includes(topic.question));
    for (const { project, name, detail } of topic.cases) {
      const url = root + 'projects/' + project.slug;
      assert.ok(entry.projects.includes(url));
      assert.ok(read('projects/' + project.slug + '/index.html').includes(`href="${root + path}"`));
      assert.deepEqual(entry.cases.find((item: { url: string }) => item.url === url), { name, detail, url });
      assert.ok(html.includes(`href="${url}"`));
      assert.ok(html.includes(`"@id":"${url}#project"`));
      assert.ok(read(path + '.md').includes(detail));
    }
  }
  assert.equal(feed.projects.length, work.length);
  assert.equal(new Set(work.map(searchSummary)).size, work.length);
  assert.equal(work.find(w => w.id === 42)?.link, 'https://github.com/vasu-devs/EmailDrafter');
  assert.equal(work.find(w => w.id === 42)?.status, 'complete');
  assert.equal(work.find(w => w.id === 33)?.link, root + 'bleach/');
  for (const w of work) {
    assert.ok(read('projects/' + w.slug + '.md').includes(`By [Vasudev Siddh (Vasu)](${root}about)`));
    const description = read('projects/' + w.slug + '/index.html').match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(description && !/…|\.\.\./.test(description), w.slug);
    const url = root + 'projects/' + w.slug;
    assert.ok(read('projects/index.html').includes(`href="${url}"`));
    assert.ok(read('llms.txt').includes(`(${url}.md)`));
    assert.ok(read('llms-full.txt').includes(`Case study: ${url}`));
    assert.ok(feed.projects.some((p: Record<string, string>) => p.url === url && p.markdown === url + '.md' && p.status === w.status));
  }
});

test('the 2026 Wrapped index and charts use the same public project records', () => {
  const journal = new URL('../../public/2026/', import.meta.url);
  const html = readFileSync(new URL('../2026-wrapped/index.html', journal), 'utf8');
  const match = html.match(/^const data=(\{.*\})$/m);
  assert.ok(match, 'the player needs a self-contained snapshot');
  type Entry = { slug: string; name: string; field: string; status: string };
  const portfolio: Entry[] = JSON.parse(readFileSync(new URL('projects.json', journal), 'utf8'));
  const { catalog, months, daily, launches, downloads, after, allHours, ideas, github } = JSON.parse(match[1]) as {
    catalog: Array<{slug: string; name: string; kind: string; status: string; personal: boolean; month: number}>;
    months: number[][];
    daily: number[];
    launches: Array<{ count: number }>;
    downloads: number[];
    after: [string, string][];
    allHours: number[];
    ideas: [string, string][];
    github: { stars: number; contributions: number[][] };
  };
  assert.equal(catalog.length, 109);
  assert.equal(new Set(catalog.map(p => p.slug)).size, catalog.length);
  assert.equal(catalog.filter(p => p.personal).length, 95);
  assert.equal(new Set(catalog.map(p => p.kind)).size, 7);
  for (const p of catalog) {
    const project = portfolio.find(item => item.slug === p.slug);
    assert.ok(project, p.slug);
    assert.equal(p.kind, project.field);
    assert.equal(p.name, project.name);
    assert.equal(p.status, project.status);
    assert.ok(existsSync(new URL('projects/' + p.slug + '.html', journal)), p.slug);
  }
  const total = (values: number[]) => values.reduce((a, b) => a + b, 0);
  assert.equal(months.length, 12);
  assert.equal(total(months.flat()), 784);
  assert.deepEqual(months[4], [221, 0, 0]);
  assert.deepEqual(daily, [390, 496, 117]);
  // The card shows full GitHub totals. Each month leads with its contributions,
  // followed by public commits to JustHireMe, Svara and everything else.
  assert.equal(github.stars, 2298);
  assert.equal(github.contributions.length, 12);
  assert.equal(total(github.contributions.map(([all]) => all)), 5152);
  for (const [all, ...commits] of github.contributions) assert.ok(total(commits) <= all);
  assert.deepEqual(launches.map(day => day.count), [1, 11, 17]);
  assert.equal(total(downloads), 6962);

  // The two charts measure separate histories. Keep undated work in the
  // field totals without assigning it to a month.
  const starts = months.map((_, i) => catalog.filter(p => p.month === i + 1).length);
  assert.equal(total(starts), 94);
  assert.equal(starts.indexOf(Math.max(...starts)), 8);
  assert.equal(starts[8], 26);
  const sizes = new Map<string, number>();
  for (const p of catalog) sizes.set(p.kind, (sizes.get(p.kind) ?? 0) + 1);
  assert.equal(sizes.get('Voice'), 4);
  assert.equal(Math.min(...sizes.values()), 4);
  assert.equal(sizes.get('Creative'), 27);
  assert.equal(total(allHours), total(months.flat()));
  assert.equal(allHours.indexOf(Math.max(...allHours)), 2);
  assert.equal(ideas.length, 8);
  assert.deepEqual([ideas[0][0], ideas.at(-1)?.[0]], ['14:12', '15:28']);
  assert.equal(new Set(after.map(([, version]) => version)).size, 8);
  assert.equal(after.length, 8);
  for (const [date, version] of after) {
    assert.ok(date >= '2026-07-01' && date <= '2026-12-27');
    assert.match(version, /^v\d+\.\d+\.\d+$/);
  }
});

test('the story of the year is linked from the map, and works at an address without a trailing slash', () => {
  const journal = new URL('../../public/2026/', import.meta.url);
  const wrapped = new URL('../2026-wrapped/', journal);
  const html = readFileSync(new URL('index.html', wrapped), 'utf8');
  const page = 'https://www.siddhvasudev.com/2026-wrapped';
  assert.ok(html.includes(`<link rel="canonical" href="${page}">`) && html.includes(`<meta property="og:url" content="${page}">`));
  assert.ok(html.includes('name="twitter:card" content="summary_large_image"'));
  // Every file is asked for from the root of the site, with a mark of its contents, and is really there.
  const files = [...html.matchAll(/\/2026-wrapped\/([\w.-]+)\?v=(\w+)/g)].map(([, name, mark]) => [name, mark]);
  assert.deepEqual([...new Set(files.map(([name]) => name))].sort(), readdirSync(wrapped).filter((name) => name !== 'index.html').sort()); // all of them, and nothing left over
  for (const [name, mark] of files) {
    assert.equal(createHash('sha256').update(readFileSync(new URL(name, wrapped))).digest('hex').slice(0, 10), mark, name);
  }
  // An inline SVG uses document-local shapes. Check each reference before
  // applying the site-root requirement to external resources and links.
  const withoutShapes = html.replace(/<use href="#([\w-]+)"/g, (_, id: string) => {
    assert.ok(html.includes(`id="${id}"`), `missing inline shape ${id}`);
    return '<use';
  });
  assert.doesNotMatch(withoutShapes, /(?:src|href)="(?!https?:|\/|data:)/);
  assert.ok(readFileSync(new URL('index.html', journal), 'utf8').includes('<a href="/2026-wrapped">'));
  const { redirects, rewrites } = JSON.parse(readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8'));
  for (const source of ['/2026', '/2026-wrapped']) {
    assert.ok(rewrites.some((r: Record<string, string>) => r.source === source && r.destination === source + '/index.html'), source);
  }
  for (const source of ['/2026/wrapped', '/2026/wrapped/', '/2026/wrapped/index.html', '/2026wrapped', '/2026-wrapped/', '/2026-wrapped/index.html']) {
    assert.ok(redirects.some((r: Record<string, string>) => r.source === source && r.destination === page), source);
  }
  for (const asset of ['story.mp3', 'card.jpg']) {
    assert.ok(rewrites.some((r: Record<string, string>) => r.source === '/2026/wrapped/' + asset && r.destination === '/2026-wrapped/' + asset), asset);
  }
});

test('the map and each journal entry link to the author and a matching Markdown document', (t) => {
  const out = mkdtempSync(join(tmpdir(), 'portfolio-journal-'));
  t.after(() => rmSync(out, { recursive: true, force: true }));
  buildPages(out);
  const read = (path: string) => readFileSync(join(out, path), 'utf8');
  const root = 'https://www.siddhvasudev.com/';
  const url = root + '2026';
  const source = new URL('../../public/2026/', import.meta.url);
  const entries = JSON.parse(readFileSync(new URL('projects.json', source), 'utf8'));
  const { journal } = JSON.parse(read('portfolio.json'));
  assert.equal(journal.entryCount, entries.length);
  assert.equal(journal.url, url);
  assert.equal(journal.markdown, url + '.md');
  for (const file of ['llms.txt', 'llms-full.txt', 'index.md', 'about.md']) {
    assert.ok(read(file).includes(`(${journal.markdown})`), file);
  }
  const inspect = (file: string, page: string, md: string) => {
    const html = read('2026/' + file);
    const head = html.split('</head>')[0];
    for (const tag of ['<title>', 'name="description"', 'rel="canonical"', 'type="text/markdown"', 'type="application/ld+json"']) {
      assert.equal(head.split(tag).length, 2, file + ' ' + tag);
    }
    assert.ok(head.includes(`rel="canonical" href="${page}"`));
    assert.ok(head.includes(`type="text/markdown" href="${md}"`));
    assert.ok(head.includes(`rel="author" href="${root}about"`));
    assert.ok(head.includes(`href="${root}feed.xml"`));
    // A shared link shows the map for the journal, and the project's own card for a project.
    const card = file === 'index.html' ? 'map' : 'cards/' + file.slice('projects/'.length, -'.html'.length);
    assert.ok(existsSync(new URL(`assets/${card}.png`, source)), card);
    for (const tag of ['property="og:image"', 'name="twitter:image"']) {
      assert.ok(head.includes(`${tag} content="${url}/assets/${card}.png?v=`), file + ' ' + tag);
    }
    assert.ok(html.includes('href="/about" rel="author"'));
    const graph = JSON.parse(head.match(/application\/ld\+json">(.+)<\/script>/)![1])['@graph'];
    const node = graph.find((n: Record<string, string>) => n['@id'] === page + '#page');
    assert.equal(node.author['@id'], root + '#person');
    return node;
  };
  const map = inspect('index.html', url, journal.markdown);
  assert.equal(map['@type'], 'CollectionPage');
  assert.equal(map.mainEntity.numberOfItems, entries.length);
  const stories = JSON.parse(read('2026/index.html').match(/id="data">([\s\S]*?)<\/script>/)![1]);
  assert.equal(stories.length, entries.length);
  for (const story of stories) assert.ok(story.content.includes('href="/about" rel="author"'));
  const md = read('2026.md');
  assert.match(md, /^# Built in 2026/);
  assert.ok(md.includes('Vasudev Siddh (Vasu)') && md.includes('AI Engineer'));
  assert.deepEqual(map.mainEntity.itemListElement.map((item: { url: string }) => item.url),
    entries.map((entry: { html: string }) => url + '/' + entry.html));
  for (const entry of entries) {
    const page = url + '/' + entry.html;
    const alt = url + '/' + entry.markdown;
    const node = inspect(entry.html, page, alt);
    assert.equal(node.isPartOf['@id'], url + '#page');
    assert.ok(md.includes(`(${page})`) && md.includes(`(${alt})`) && md.includes(entry.status));
    assert.ok(read('2026/' + entry.markdown).includes(`(${root}about)`));
    assert.equal(entry.content.trim(), readFileSync(new URL(entry.markdown, source), 'utf8').trim());
  }
});
