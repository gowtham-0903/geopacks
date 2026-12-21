// Run after the production build. No network requests or browser scripts are executed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';
import { SITE_URL, business } from '../src/config/site.js';
import { ranges, quoteSelection, choices } from '../src/config/ranges.js';

const read = (path) => fs.readFileSync('dist/' + path, 'utf8');
const sitemap = new JSDOM(read('sitemap.xml'), { contentType: 'application/xml' }).window.document;
const urls = [...sitemap.querySelectorAll('loc')].map((el) => el.textContent);
const pages = new Map();
const titles = new Set();
const descriptions = new Set();
const normalise = (s) => s.replace(/\s+/g, ' ').trim();
let questions = 0;
let specLinks = 0;
assert.equal(urls.length, new Set(urls).size, 'Repeated sitemap URL');
assert(read('robots.txt').includes('Sitemap: ' + SITE_URL + '/sitemap.xml'));
for (const f of fs.readdirSync('dist').filter((name) => name.endsWith('.html'))) {
  const path = f === 'index.html' ? '/' : '/' + f.slice(0, -5);
  const url = SITE_URL + path;
  const { document: doc } = new JSDOM(read(f), { url }).window;
  const meta = (key) => doc.querySelector('meta[name="' + key + '"],meta[property="' + key + '"]')?.content;
  assert.equal(doc.querySelectorAll('h1').length, 1, f);
  assert.equal(doc.querySelectorAll('title').length, 1, f);
  assert.equal(doc.title.split(business.name).length, 2, 'Missing or duplicated brand in ' + f);
  assert(!titles.has(doc.title) && !descriptions.has(meta('description')), 'Duplicate metadata in ' + f);
  titles.add(doc.title);
  descriptions.add(meta('description'));
  assert(meta('description') && meta('description') === meta('og:description'));
  assert.equal(meta('og:title'), doc.title);
  assert.equal(meta('og:url'), url);
  assert.equal(meta('twitter:title'), doc.title);
  assert(fs.existsSync('dist' + new URL(meta('og:image')).pathname));
  const main = doc.querySelector('main');
  assert(!main.querySelector('[style*="opacity:0"]'), 'Invisible initial content on ' + path);
  assert(!/certification badges|can be displayed here|\bMOQ\s*[:=]\s*\d/i.test(main.textContent));
  if (path === '/404') {
    assert(meta('robots').includes('noindex'));
    assert(!doc.querySelector('[rel="canonical"]') && !urls.includes(url));
    continue;
  }
  assert.equal(doc.querySelectorAll('link[rel="canonical"]').length, 1);
  assert.equal(doc.querySelector('link[rel="canonical"]').href, url);
  assert(!meta('robots').includes('noindex'));
  assert(urls.includes(url), 'Missing sitemap URL ' + url);
  pages.set(path, doc);
  const schema = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((el) => JSON.parse(el.textContent));
  assert(schema.length > 0, f);
  if (path !== '/') {
    const trail = schema.find((s) => s['@type'] === 'BreadcrumbList');
    assert.equal(trail.itemListElement.at(-1).item, url);
  }
  const answers = schema.find((s) => s['@type'] === 'FAQPage')?.mainEntity || [];
  const details = [...doc.querySelectorAll('main details')];
  assert.equal(answers.length, details.length, f);
  answers.forEach((answer, index) => {
    assert.equal(normalise(details[index].querySelector('summary').textContent), answer.name);
    assert.equal(normalise(details[index].querySelector('p').textContent), answer.acceptedAnswer.text);
    questions++;
  });
  const rows = [...main.querySelectorAll('tbody tr')];
  for (const row of rows) {
    const link = new URL(row.querySelector('a').href);
    const { productType, selectedProduct } = quoteSelection(link.search);
    assert(selectedProduct && productType === choices[selectedProduct], 'Invalid quote choice on ' + path);
    assert.equal(link.pathname + link.hash, '/contact#enquiry');
    specLinks++;
  }
  if (path === '/products') assert.equal(rows.length, 47);
  const range = ranges.find((r) => '/' + r.slug === path);
  if (range) {
    assert.equal(answers.length, range.questions.length);
    const selection = quoteSelection(new URL(main.querySelector('a[href^="/contact?"]').href).search);
    assert.equal(selection.selectedProduct, range.name);
    if (rows.length) assert.equal(schema.find((s) => s['@type'] === 'ItemList').numberOfItems, rows.length);
  }
}
assert.equal(urls.length, pages.size);
assert(fs.existsSync('dist/404.html'));
assert.equal(Object.keys(choices).length, 47);
assert.equal(quoteSelection('?type=PET+Jars&spec=Water+bottles').selectedProduct, '');
assert.equal(quoteSelection('?type=unknown&spec=spam').productType, '');
for (const [path, doc] of pages) {
  for (const anchor of doc.querySelectorAll('a[href]')) {
    const { origin, pathname, hash } = new URL(anchor.href);
    if (origin !== SITE_URL) continue;
    assert(pages.has(pathname), 'Broken link on ' + path + ' to ' + pathname);
    if (hash) assert(pages.get(pathname).getElementById(hash.slice(1)), 'Missing target ' + anchor.href);
  }
}
for (const { slug } of ranges) {
  assert(pages.get('/').querySelector('main a[href="/' + slug + '"]'), 'Missing homepage link to ' + slug);
  assert(read('llms.txt').includes(SITE_URL + '/' + slug));
}
console.log(`Verified ${pages.size} indexable pages, 404, internal links, ${questions} visible answers and ${specLinks} specification links.`);
