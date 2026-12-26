import { SITE, abs } from '../data/site';

type Json = Record<string, unknown>;
const personId = `${SITE.url}/#person`;
const websiteId = `${SITE.url}/#website`;

export const personSchema = (): Json => ({
  '@type': 'Person',
  '@id': personId,
  name: SITE.name,
  jobTitle: SITE.jobTitle,
  description: `${SITE.jobTitle} in ${SITE.city} focused on ${SITE.specialization}.`,
  url: abs('/'),
  image: abs('/og-image.jpg'),
  address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressCountry: SITE.countryCode },
  knowsAbout: ['Hotel SEO', 'Hospitality SEO', 'Technical SEO', 'Local SEO', 'Keyword research'],
  ...(SITE.email ? { email: `mailto:${SITE.email}` } : {}),
  ...(SITE.linkedin ? { sameAs: [SITE.linkedin] } : {}),
});

export const websiteSchema = (): Json => ({
  '@type': 'WebSite',
  '@id': websiteId,
  name: SITE.name,
  url: abs('/'),
  inLanguage: 'en',
  publisher: { '@id': personId },
});

export const serviceSchema = (s: { name: string; description: string; path: string }): Json => ({
  '@type': 'Service',
  '@id': `${abs(s.path)}#service`,
  name: s.name,
  serviceType: s.name,
  description: s.description,
  url: abs(s.path),
  provider: { '@id': personId },
  areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
  audience: { '@type': 'BusinessAudience', audienceType: 'Hotels, resorts, restaurants and cafés' },
});

export const articleSchema = (a: {
  title: string; description: string; path: string; published: Date; updated?: Date; topic: string;
}): Json => ({
  '@type': 'BlogPosting',
  '@id': `${abs(a.path)}#article`,
  headline: a.title,
  description: a.description,
  articleSection: a.topic,
  image: abs('/og-image.jpg'),
  datePublished: a.published.toISOString(),
  dateModified: (a.updated ?? a.published).toISOString(),
  author: { '@id': personId },
  publisher: { '@id': personId },
  mainEntityOfPage: abs(a.path),
  isPartOf: { '@id': websiteId },
  inLanguage: 'en',
});

export type Crumb = { name: string; path: string };
export const breadcrumbSchema = (crumbs: Crumb[]): Json => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path),
  })),
});

export const graph = (nodes: Json[]) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': [personSchema(), websiteSchema(), ...nodes] })
    .replace(/</g, '\\u003c');
