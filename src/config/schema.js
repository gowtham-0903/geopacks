import { SITE_URL, business } from './site.js';
import { ranges, specLabel } from './ranges.js';

export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: SITE_URL + item.path,
  })),
});

export const faqSchema = (questions) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: questions.map(([name, text]) => ({
    '@type': 'Question',
    name,
    acceptedAnswer: { '@type': 'Answer', text },
  })),
});

const list = (name, items) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem', position: index + 1, ...item,
  })),
});

export const productCatalogSchema = list(business.name + ' PET packaging', ranges.map((range) => ({
  name: range.name, url: SITE_URL + '/' + range.slug,
})));

export const specificationSchema = (range) => list(range.heading, range.groups.flatMap(({ title, rows }) =>
  rows.map((row) => ({ name: specLabel(row, title) }))
));

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': SITE_URL + '/#website',
  url: SITE_URL + '/',
  name: business.name,
  inLanguage: 'en-IN',
  publisher: { '@id': SITE_URL + '/#organization' },
};
