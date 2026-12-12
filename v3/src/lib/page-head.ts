import { mainPages, metadata, type Page } from './metadata';

function isMainPage(path: string): path is keyof typeof mainPages {
  return Object.hasOwn(mainPages, path);
}

// Update the existing tags rather than appending a second canonical or a second author graph.
export function updatePageHead(page: Page | string) {
  if (typeof page === 'string' && !isMainPage(page)) {
    document.title = 'Page not found | Vasu-Devs';
    document.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex,follow');
    return;
  }
  const { title, description, url, markdown, type, ld } = metadata(page, import.meta.env.BASE_URL);
  document.title = title;
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
  document.querySelector('link[type="text/markdown"]')?.setAttribute('href', markdown);
  const set = (selector: string, value: string) =>
    document.querySelectorAll(selector).forEach((el) => el.setAttribute('content', value));
  set('meta[name="robots"]', 'index,follow,max-image-preview:large');
  set('meta[property="og:title"],meta[name="twitter:title"]', title);
  set('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]', description);
  set('meta[property="og:url"]', url);
  set('meta[property="og:type"]', type);
  const schema = document.querySelector('script[type="application/ld+json"]');
  if (schema) schema.textContent = ld;
}
