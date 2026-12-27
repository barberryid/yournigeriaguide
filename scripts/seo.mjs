import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

function* elements(node) {
  if (node.tagName) {
    const attrs = Object.fromEntries(node.attrs.map(a => [a.name, a.value]));
    yield { tag: node.tagName, attrs, text: node.childNodes[0]?.value?.trim() };
  }
  for (const child of node.childNodes ?? []) yield* elements(child);
}

const escapeXml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

// Read the actual static HTML so the sitemap, canonical URLs and crawled links agree.
export function checkSite(dir, origin) {
  const root = fileURLToPath(dir);
  const read = path => readFileSync(join(root, path), 'utf8');
  const pages = new Map();
  const links = [];
  const titles = new Set();
  const descriptions = new Set();
  const entries = [];
  const files = readdirSync(root, { recursive: true }).filter(file => file.endsWith('.html')).sort();

  for (const file of files) {
    const path = '/' + file.split(sep).join('/').replace(/index\.html$/, '');
    const url = new URL(path, origin);
    const nodes = [...elements(parse(read(file)))];
    const tags = name => nodes.filter(n => n.tag === name);
    const meta = name => tags('meta').find(n => (n.attrs.name ?? n.attrs.property) === name)?.attrs.content;
    const requirePage = (ok, message) => {
      if (!ok) throw new Error(path + ' — ' + message);
    };
    const asset = src => {
      const assetUrl = new URL(src, url);
      if (assetUrl.origin === origin) {
        requirePage(existsSync(join(root, decodeURIComponent(assetUrl.pathname))), 'Missing asset ' + src);
      }
    };
    const ids = nodes.map(n => n.attrs.id).filter(Boolean);
    requirePage(ids.length === new Set(ids).size, 'Duplicate ID');
    pages.set(path, new Set(ids));
    for (const { attrs } of tags('a')) {
      if (!attrs.href) continue;
      const to = new URL(attrs.href, url);
      if (to.origin === origin) links.push({ path, to });
    }
    const canonical = tags('link').filter(n => n.attrs.rel === 'canonical');
    if (meta('robots')?.includes('noindex')) {
      requirePage(!canonical.length, 'Unexpected canonical on an excluded page');
      continue;
    }
    requirePage(file !== '404.html', 'Error page must be noindex');
    requirePage(canonical.length === 1 && canonical[0].attrs.href === url.href, 'Incorrect canonical');
    requirePage(meta('og:url') === url.href, 'Incorrect Open Graph URL');
    requirePage(tags('h1').length === 1, 'Expected one H1');
    const title = tags('title')[0]?.text;
    const description = meta('description');
    requirePage(title && tags('title').length === 1 && !titles.has(title), 'Missing or duplicate title');
    requirePage(description && !descriptions.has(description), 'Missing or duplicate description');
    titles.add(title);
    descriptions.add(description);

    const data = tags('script').filter(n => n.attrs.type === 'application/ld+json')
      .flatMap(n => JSON.parse(n.text)['@graph'] ?? []);
    requirePage(data.some(item => item['@id'] === url.href + '#webpage'), 'Missing page schema');
    if (path !== '/') requirePage(data.some(item => item['@type'] === 'BreadcrumbList'), 'Missing breadcrumbs');

    const images = new Set();
    asset(meta('og:image'));
    for (const { tag, attrs } of nodes) {
      if (attrs.src) asset(attrs.src);
      if (attrs.poster) asset(attrs.poster);
      if (tag !== 'img') continue;
      requirePage(attrs.src && attrs.alt?.trim() && +attrs.width && +attrs.height, 'Check image ' + attrs.src);
      for (const candidate of attrs.srcset?.split(',') ?? []) asset(candidate.trim().split(' ')[0]);
      if (!attrs.src.includes('/reviews/')) images.add(new URL(attrs.src, url).href);
    }
    const imageEntries = [...images].map(src =>
      '    <image:image><image:loc>' + escapeXml(src) + '</image:loc></image:image>');
    entries.push(['  <url>', '    <loc>' + escapeXml(url.href) + '</loc>', ...imageEntries, '  </url>'].join('\n'));
  }

  for (const { path, to } of links) {
    const ids = pages.get(to.pathname);
    if (!ids || (to.hash && !ids.has(decodeURIComponent(to.hash.slice(1))))) {
      throw new Error(path + ' links to missing page or anchor ' + to.href);
    }
  }
  if (!pages.has('/404.html') || !entries.length) throw new Error('Missing 404 or indexable pages');
  if (!read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml')) throw new Error('Check robots.txt');
  writeFileSync(join(root, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entries, '</urlset>', '',
  ].join('\n'));
  console.log('SEO checks passed for ' + entries.length + ' indexable pages and ' + links.length + ' internal links.');
}
