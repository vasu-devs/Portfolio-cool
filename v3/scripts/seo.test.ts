import { test } from 'node:test';
import assert from 'node:assert/strict';
import { copyFileSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { seo } from './seo.ts';
import { work } from '../src/data/work.ts';
import { topics } from '../src/data/expertise.ts';
import { benchmark } from '../src/data/benchmark.ts';
import { person } from '../src/content.ts';

test('a crawler can resolve every canonical, project and alternate from the public index', (t) => {
  const outDir = mkdtempSync(join(tmpdir(), 'portfolio-crawl-'));
  t.after(() => rmSync(outDir, { recursive: true, force: true }));
  copyFileSync(new URL('../index.html', import.meta.url), join(outDir, 'index.html'));
  const plugin = seo();
  plugin.configResolved({ root: process.cwd(), base: '/', build: { outDir } });
  plugin.closeBundle();

  const read = (path: string) => readFileSync(join(outDir, path), 'utf8');
  const root = 'https://www.siddhvasudev.com/';
  const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const pages = ['', 'projects', 'about', 'lab/gate', 'expertise/voice-ai', 'expertise/rag', 'expertise/browser-automation',
    'notes/svara-linux-dictation', ...work.map((w) => 'projects/' + w.slug)];
  assert.deepEqual(urls.sort(), [...pages, 'resume.html'].map((path) => root + path).sort());
  assert.ok(readFileSync(new URL('../../public/resume.html', import.meta.url), 'utf8').includes(`rel="canonical" href="${root}resume.html"`));
  const titles = new Set<string>();
  for (const path of pages) {
    const html = read(join(path, 'index.html'));
    const md = (path || 'index') + '.md';
    assert.equal(html.match(/rel="canonical"/g)?.length, 1);
    assert.ok(html.includes(`rel="canonical" href="${root + path}"`), path);
    assert.ok(html.includes(`property="og:url" content="${root + path}"`), path);
    assert.ok(html.includes(`type="text/markdown" href="${root + md}"`), path);
    assert.ok(html.includes('type="application/rss+xml"') && html.includes(`href="${root}feed.xml"`), path);
    assert.match(read(md), /^# .+/);
    assert.equal(html.match(/<h1>/g)?.length, 1, path);
    assert.doesNotMatch(html, /noindex|\?p=/);
    titles.add(html.match(/<title>(.+)<\/title>/)![1]);
    const graph = JSON.parse(html.match(/application\/ld\+json">(.+)<\/script>/)![1])['@graph'];
    assert.ok(graph.some((entity: Record<string, string>) => entity['@id'] === root + '#person' && entity.name === person.name));
    assert.ok(graph.some((entity: Record<string, string>) => entity['@id'] === root + path + '#page'));
  }
  assert.equal(titles.size, pages.length);
  const feed = JSON.parse(read('portfolio.json'));
  const articlePath = benchmark.path.slice(1);
  const articleUrl = root + articlePath;
  assert.equal(feed.notes[0].url, articleUrl);
  assert.equal(feed.notes[0].markdown, articleUrl + '.md');
  assert.ok(read('feed.xml').includes(`<guid isPermaLink="true">${articleUrl}</guid>`));
  assert.ok(read('llms.txt').includes(`(${articleUrl}.md)`));
  assert.ok(read('llms-full.txt').includes(benchmark.intro));
  for (const path of ['index.html', 'expertise/voice-ai/index.html', 'projects/svara/index.html']) {
    assert.ok(read(path).includes(`href="${articleUrl}"`), path);
  }
  const article = read(articlePath + '/index.html');
  const articleGraph = JSON.parse(article.match(/application\/ld\+json">(.+)<\/script>/)![1])['@graph'];
  const entity = articleGraph.find((entry: Record<string, string>) => entry['@type'] === 'Article');
  assert.equal(entity.author['@id'], root + '#person');
  assert.equal(entity.headline, benchmark.heading);
  for (const { url } of benchmark.sources) {
    assert.ok(entity.citation.includes(url) && article.includes(`href="${url}"`));
  }
  assert.doesNotMatch(read('llms-full.txt'), /54 ms (?:to (?:the )?first word|first word)|first word (?:appeared )?in 54 ms/i);
  assert.match(read('index.html'), /<meta name="google-site-verification" content="[^"]+" \/>/);
  assert.equal(feed.expertise.length, topics.length);
  for (const topic of topics) {
    const path = topic.path.slice(1);
    const html = read(path + '/index.html');
    const entry = feed.expertise.find((item: { url: string }) => item.url === root + path);
    assert.equal(entry.markdown, root + path + '.md');
    for (const index of ['index.html', 'about/index.html', 'projects/index.html']) {
      assert.ok(read(index).includes(`href="${root + path}"`), index);
    }
    assert.ok(read('llms.txt').includes(`(${entry.markdown})`));
    assert.ok(read('llms-full.txt').includes(topic.answer));
    assert.ok(html.includes(topic.question));
    for (const { project, detail } of topic.cases) {
      const url = root + 'projects/' + project.slug;
      assert.ok(entry.projects.includes(url));
      assert.ok(html.includes(`href="${url}"`));
      assert.ok(html.includes(`"@id":"${url}#project"`));
      assert.ok(read(path + '.md').includes(detail));
    }
  }
  assert.equal(feed.projects.length, work.length);
  for (const w of work) {
    const url = root + 'projects/' + w.slug;
    assert.ok(read('projects/index.html').includes(`href="${url}"`));
    assert.ok(read('llms.txt').includes(`(${url}.md)`));
    assert.ok(read('llms-full.txt').includes(`Case study: ${url}`));
    assert.ok(feed.projects.some((p: Record<string, string>) => p.url === url && p.markdown === url + '.md' && p.status === w.status));
  }
});
