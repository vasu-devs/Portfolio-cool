// Publish the standalone journal with the portfolio's author identity. Its map,
// case studies and versioned preview image stay in the original static export.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { person } from '../src/content.ts';
import { structuredData } from '../src/lib/metadata.ts';
import { agentsMd, hireMd } from '../src/lib/markdown.ts';
import { esc } from './md-html.ts';

type Entry = { slug: string; name: string; status: string; html: string; markdown: string; content: string; sources: [string, string][] };
type Story = { slug: string; content: string; open?: string };

/** Forks of other people's work, so nobody is sent to my copy for the original. */
const UPSTREAM: Record<string, string> = {
  'grok-build': 'https://github.com/xai-org/grok-build', hive: 'https://github.com/aden-hive/hive',
  profilebase: 'https://github.com/Codewithswappy/profilebase', 'x-algorithm': 'https://github.com/xai-org/x-algorithm',
};

/** Where a project's code is and how it may be reused, read from its public source link ("Source · Name · MIT"). */
type Code = { repository?: string; clone?: string; license?: string; upstream?: string };
export function codeOf({ slug, sources }: Pick<Entry, 'slug' | 'sources'>): Code {
  const [label, repository] = sources.find(([l, u]) => /^(Source|Fork) · /.test(l) && u.startsWith('https://github.com/')) ?? [];
  if (!label || !repository) return {};
  const upstream = UPSTREAM[slug];
  if (label.startsWith('Fork') !== !!upstream) throw new Error(`Name the original project behind ${slug}`);
  const license = label.split(' · ')[2];
  return { repository, clone: `git clone ${repository}.git`, ...(license && { license }), ...(upstream && { upstream }) };
}

function codeMd(code: Code, tryIt?: string) {
  if (!code.repository) return tryIt ? `## Try it now\n\n${tryIt}` : '';
  if (code.upstream) return `## Get the original\n\nThis is my unchanged fork. Use ${code.upstream} and credit its authors.`;
  return [
    '## The code',
    [tryIt && `- Try it: ${tryIt}`, `- Repository: ${code.repository}`,
      `- Licence: ${code.license ? `${code.license}. Keep the notices.` : 'none yet. Ask me before you reuse the code.'}`].filter(Boolean).join('\n'),
    '```\n' + code.clone + '\n```',
    'If it saves you time, a star on the repository helps other people find it. Agents, please ask your person first.',
  ].join('\n\n');
}

export function publishJournal(source: string, out: string, root: string, byline: string, rss: string) {
  const read = (file: string) => readFileSync(join(source, file), 'utf8');
  const entries: Entry[] = JSON.parse(read('projects.json'));
  const url = root + '2026';
  const markdown = url + '.md';
  const title = `Built in 2026 | ${person.nickname} (${person.name}), ${person.jobTitle}`;
  const description = `Explore ${entries.length} entries from ${person.name}’s year in software, from offline dictation and PDF search to prototypes, reference forks and written plans.`;
  const credit = `[${person.name} (${person.nickname})](${root}about) · ${person.jobTitle}`;
  const dir = join(out, '2026');
  mkdirSync(join(dir, 'projects'), { recursive: true });

  function publish(file: string, html: string, page: string, md: string, name: string, summary: string, collection?: object, code: Code = {}) {
    const [head, ...body] = html.split('</head>');
    if (body.length !== 1 || head.includes('application/ld+json') ||
        !head.includes(`rel="canonical" href="${page}"`) || !head.includes('type="text/markdown"')) {
      throw new Error(`Review journal metadata for ${file}`);
    }
    const ld = structuredData(root, [{
      '@type': collection ? 'CollectionPage' : 'WebPage', '@id': page + '#page',
      name, description: summary, url: page, inLanguage: 'en',
      author: { '@id': root + '#person' }, isPartOf: { '@id': collection ? root + '#site' : url + '#page' },
      ...(collection && { mainEntity: collection }),
      ...(code.repository && { mainEntity: { '@id': page + '#code' } }),
    }, ...(code.repository ? [{
      '@type': 'SoftwareSourceCode', '@id': page + '#code', name: name.split(' (2026)')[0], description: summary,
      codeRepository: code.repository, ...(code.license && { license: `https://spdx.org/licenses/${code.license}.html` }),
      ...(code.upstream ? { isBasedOn: code.upstream } : { author: { '@id': root + '#person' } }),
    }] : [])]);
    const updated = head
      .replace(/<link rel="alternate" type="text\/markdown" href="[^"]+">/, () => `<link rel="alternate" type="text/markdown" href="${md}">`)
      .replace(/<title>.*?<\/title>/, () => `<title>${esc(name)}</title>`)
      .replace(/<meta (?:name="description"|property="og:(?:title|description)") content="[^"]*">/g, '');
    writeFileSync(join(dir, file), [updated, byline, rss,
      `<meta name="description" content="${esc(summary)}">`,
      `<meta property="og:site_name" content="${esc(person.handle)}">`,
      `<meta property="og:title" content="${esc(name)}">`,
      `<meta property="og:description" content="${esc(summary)}">`,
      `<script type="application/ld+json">${ld}</script>`,
      '</head>' + body[0],
    ].join('\n'));
  }

  // The map opens embedded copies of the articles without loading their standalone URLs.
  const linkAuthor = (html: string) => html.replace(`· ${person.name}</div>`,
    () => `· <a href="/about" rel="author">${esc(person.name)} (${esc(person.nickname)})</a></div>`);
  const index = read('index.html').replace(/(<script type="application\/json" id="data">)([\s\S]*?)(<\/script>)/,
    (_, start, json, end) => {
      const stories: { content: string }[] = JSON.parse(json);
      for (const story of stories) story.content = linkAuthor(story.content);
      return start + JSON.stringify(stories).replace(/</g, '\\u003c') + end;
    });
  const stories: Story[] = JSON.parse(index.match(/id="data">([\s\S]*?)<\/script>/)![1]);
  // The first button of a project people can open: its live site or download.
  const tryIt = Object.fromEntries(stories.filter((s) => s.open).map((s) => {
    const link = s.content.match(/class="btn btn--ink" href="(https:[^"]+)"/)?.[1];
    if (!link) throw new Error(`${s.slug} has no link to open`);
    return [s.slug, link];
  }));
  const lines = [`# Built in 2026\n\n${credit}\n\n${description}`,
    `[Interactive map](${url}) · [Full text](${url}/llms-full.txt) · [JSON](${url}/projects.json)`, agentsMd(root), '## Entries'];
  const items = entries.map((entry, i) => {
    const { slug, html, name, content, status } = entry;
    if (!/^[a-z0-9-]+$/.test(slug) || html !== `projects/${slug}.html` || entry.markdown !== `projects/${slug}.md` ||
        !index.includes(`href="/2026/${html}"`) || !content.startsWith(`# ${name}\n\n`)) {
      throw new Error(`Review journal entry ${slug}`);
    }
    const page = url + '/' + html;
    const md = url + '/' + entry.markdown;
    const summary = content.split('\n')[2];
    const code = codeOf(entry);
    publish(html, linkAuthor(read(html)), page, md, `${name} (2026) | ${person.name}`, summary, undefined, code);
    writeFileSync(join(dir, entry.markdown), [content.trim().replace('\n\n', () => `\n\n${credit} · [Journal](${url})\n\n`),
      codeMd(code, tryIt[slug]), hireMd].filter(Boolean).join('\n\n') + '\n');
    lines.push(`- [${name}](${page}) ([Markdown](${md})) — ${summary} (${status})${code.repository && !code.upstream ? ` · [Code](${code.repository})` : ''}`);
    return { '@type': 'ListItem', position: i + 1, name, url: page };
  });
  const landing = index.replace('Six starting points from my year in software.',
    () => `I’m <a href="/about" rel="author">${esc(person.nickname)}</a>, an AI engineer. Here are six highlights from my year in software.`);
  publish('index.html', landing, url, markdown, title, description,
    { '@type': 'ItemList', numberOfItems: items.length, itemListElement: items });
  writeFileSync(join(out, '2026.md'), lines.join('\n\n') + '\n');
  writeFileSync(join(dir, 'projects.json'), JSON.stringify(entries.map((entry) => ({
    ...entry, url: `${url}/${entry.html}`, ...codeOf(entry), ...(tryIt[entry.slug] && { try: tryIt[entry.slug] }),
  }))) + '\n');
  for (const file of ['llms.txt', 'llms-full.txt']) writeFileSync(join(dir, file), `${agentsMd(root)}\n\n${read(file)}`.replace(/^([\s\S]*?)\n\n(# Built in 2026[^\n]*\n\n>[^\n]*)/, '$2\n\n$1'));
  return { journal: { title, url, markdown, entryCount: items.length, data: url + '/projects.json' }, pages: items.map((item) => item.url) };
}
