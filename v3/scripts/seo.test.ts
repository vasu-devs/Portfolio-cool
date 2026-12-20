import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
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
  assert.deepEqual(urls.sort(), [...pages, 'resume.html', '2026'].map((path) => root + path).sort());
  const printable = readFileSync(new URL('../../public/resume.html', import.meta.url), 'utf8');
  assert.equal(read('resume.html').split('<body>')[1], printable.split('<body>')[1]);
  assert.ok(read('resume.html').includes(`rel="canonical" href="${root}resume.html"`));
  for (const path of [...pages, 'resume.html']) {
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
    const description = read('projects/' + w.slug + '/index.html').match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(description && !/…|\.\.\./.test(description), w.slug);
    const url = root + 'projects/' + w.slug;
    assert.ok(read('projects/index.html').includes(`href="${url}"`));
    assert.ok(read('llms.txt').includes(`(${url}.md)`));
    assert.ok(read('llms-full.txt').includes(`Case study: ${url}`));
    assert.ok(feed.projects.some((p: Record<string, string>) => p.url === url && p.markdown === url + '.md' && p.status === w.status));
  }
});
