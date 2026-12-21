// One source for the static HTML and for navigation without a page load.
import { aliases, person, profiles } from '../content.ts';
import { expertise, topicFor } from '../data/expertise.ts';
import { noteFor, notePages } from '../data/notes.ts';
import { featuredWork, searchSummary, work, type Work } from '../data/work.ts';

export const origin = 'https://www.siddhvasudev.com';
export const projectPath = (slug: string) => `/projects/${slug}`;
const clip = (s: string) => s.length <= 158 ? s : `${s.slice(0, s.lastIndexOf(' ', 157))}…`;

export const mainPages = {
  ...expertise,
  ...notePages,
  '/': {
    title: `${person.nickname} (${person.name}) | ${person.jobTitle} in India`,
    description: 'Vasudev Siddh, known as Vasu, is an AI engineer in India. Explore his work on Svara for offline dictation, Waldo for PDF search and Odeon for voice AI testing.',
  },
  '/lab/gate': {
    title: 'JustHireMe Job Filter Demo | Vasudev Siddh',
    description: 'Try the JustHireMe job filter. See why the same listing scores 91 after seven days and 56 after eight, or paste a job to check its score in your browser.',
  },
  '/about': {
    title: `About ${person.name} (${person.nickname}) | ${person.jobTitle}`,
    description: 'Meet Vasu, the AI engineer behind VASU-DEVS. Vasudev Siddh builds voice agents, search systems and browser automation and takes on freelance work.',
  },
  '/projects': {
    title: 'AI Engineering Projects & Case Studies | Vasudev Siddh',
    description: `Explore ${work.length} projects by Vasudev Siddh, including voice AI, AI agents, retrieval, automation and developer tools. Browse the code, demos and engineering decisions.`,
  },
};

export type Page = keyof typeof mainPages | Work;

// Every document points to the same person, including the standalone HTML résumé.
export function structuredData(root: string, pages: object[]) {
  const author = { '@id': `${root}#person` };
  const graph = [
    {
      ...author, '@type': 'Person', name: person.name, alternateName: aliases, url: root,
      mainEntityOfPage: { '@id': `${root}about#page` },
      jobTitle: person.jobTitle, description: person.intro, email: `mailto:${person.email}`,
      sameAs: profiles, knowsAbout: person.specialties,
      address: { '@type': 'PostalAddress', addressCountry: 'IN' },
    },
    { '@id': `${root}#site`, '@type': 'WebSite', name: person.handle,
      alternateName: person.name, url: root, author, publisher: author },
    ...pages,
  ];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

export function resumeLd(root: string) {
  const url = root + 'resume.html';
  const author = { '@id': root + '#person' };
  return structuredData(root, [{
    '@type': 'WebPage', '@id': url + '#page', name: `${person.name} | ${person.jobTitle} | Resume`,
    url, author, mainEntity: author, isPartOf: { '@id': root + '#site' }, inLanguage: 'en',
  }]);
}

export function metadata(page: Page, base: string) {
  const w = typeof page === 'object' ? page : undefined;
  const path = typeof page === 'string' ? page : projectPath(page.slug);
  const topic = topicFor(path);
  const note = noteFor(path);
  const root = origin + base;
  const url = root + path.slice(1);
  const { title, description } = typeof page === 'string'
    ? mainPages[page]
    : { title: `${page.title} | ${person.name}`, description: clip(searchSummary(page)) };
  const markdown = `${url === root ? root + 'index' : url}.md`;
  const author = { '@id': `${root}#person` };
  const site = { '@id': `${root}#site` };
  const graph: object[] = [];
  const webPage = { '@id': `${url}#page`, name: title, description, url, isPartOf: site, author, inLanguage: 'en' };
  if (w) {
    const source = w.link?.startsWith('https://github.com/');
    const project = { '@id': `${url}#project` };
    graph.push(
      { ...webPage, '@type': 'WebPage', mainEntity: project },
      {
        ...project, '@type': source ? 'SoftwareSourceCode' : 'CreativeWork', name: w.title,
        description: searchSummary(w), url, author, keywords: [...w.domains, ...w.skills],
        ...(source ? { codeRepository: w.link } : w.link ? { subjectOf: { '@type': 'WebPage', url: w.link } } : {}),
      },
      { '@type': 'BreadcrumbList', itemListElement: [['Home', root], ['Projects', `${root}projects`], [w.title, url]]
        .map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
    );
  } else if (note) {
    const article = { '@id': `${url}#article` };
    graph.push(
      { ...webPage, '@type': 'WebPage', mainEntity: article },
      {
        ...article, '@type': 'Article', headline: note.heading, description, url, author,
        datePublished: note.date, inLanguage: 'en', mainEntityOfPage: { '@id': webPage['@id'] },
        about: { '@id': `${root}projects/${note.project.slug}#project`, name: note.name },
        citation: note.sources.map((s) => s.url),
      },
    );
  } else if (topic) {
    graph.push({
      ...webPage, '@type': 'WebPage', about: { '@type': 'Thing', name: topic.heading },
      mentions: topic.cases.map(({ project }) => ({
        '@id': `${root}projects/${project.slug}#project`, name: project.title, url: `${root}projects/${project.slug}`,
      })),
    });
  } else if (path === '/lab/gate') {
    graph.push({ ...webPage, '@type': 'WebPage', about: { '@id': `${root}projects/justhireme#project` } });
  } else if (path === '/about') {
    graph.push({ ...webPage, '@type': 'ProfilePage', mainEntity: author });
  } else if (path === '/projects') {
    graph.push({
      ...webPage, '@type': 'CollectionPage', about: author,
      mainEntity: {
        '@type': 'ItemList', numberOfItems: work.length,
        itemListElement: work.map((item) => ({ '@id': `${root}projects/${item.slug}#project`, name: item.title, url: `${root}projects/${item.slug}` })),
      },
    });
  } else {
    graph.push({
      ...webPage, '@type': 'WebPage', mainEntity: author,
      mentions: featuredWork.map((item) => ({ '@id': `${root}projects/${item.slug}#project`, name: item.title })),
    });
  }
  const ld = structuredData(root, graph);
  return { path, title, description, url, markdown, type: w || note ? 'article' : 'website', ld };
}
