/**
 * JSON-LD builders (schema.org). All entities are linked by @id so search
 * engines and AI answer engines understand one connected knowledge graph.
 */
import { SITE, absoluteUrl } from '../data/site';
import type { FAQ, Service } from '../data/services';

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export const organizationSchema = () => ({
  '@type': ['ProfessionalService', 'Organization'],
  '@id': ORG_ID,
  name: SITE.name,
  alternateName: SITE.legalName,
  url: SITE.url,
  logo: { '@type': 'ImageObject', url: absoluteUrl(SITE.logo), width: 640, height: 560 },
  image: absoluteUrl(SITE.ogImage),
  description: SITE.description,
  slogan: SITE.usp,
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    addressCountry: SITE.address.countryCode,
  },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.latitude, longitude: SITE.geo.longitude },
  areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
  openingHoursSpecification: SITE.openingHours.map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.days,
    opens: h.opens,
    closes: h.closes,
  })),
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: SITE.phone,
    email: SITE.email,
    contactType: 'sales',
    areaServed: SITE.address.countryCode,
    availableLanguage: ['English'],
  },
  sameAs: Object.values(SITE.social),
  knowsAbout: ['Digital Marketing', 'Search Engine Optimization', 'Answer Engine Optimization', 'Email Marketing', 'Lead Generation', 'Pay-Per-Click Advertising', 'Social Media Marketing'],
});

export const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE.url,
  name: SITE.name,
  description: SITE.description,
  inLanguage: SITE.language,
  publisher: { '@id': ORG_ID },
});

export const webPageSchema = (opts: { path: string; title: string; description: string; type?: string }) => ({
  '@type': opts.type ?? 'WebPage',
  '@id': `${absoluteUrl(opts.path)}#webpage`,
  url: absoluteUrl(opts.path),
  name: opts.title,
  description: opts.description,
  inLanguage: SITE.language,
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': ORG_ID },
  primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(SITE.ogImage) },
  // Speakable helps voice assistants find the answer-first summary (AEO)
  speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-speakable]'] },
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const faqSchema = (faqs: FAQ[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});

export const serviceSchema = (s: Service) => ({
  '@type': 'Service',
  '@id': `${absoluteUrl(s.path)}#service`,
  name: s.name,
  serviceType: s.shortName,
  description: s.definition,
  url: absoluteUrl(s.path),
  provider: { '@id': ORG_ID },
  areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: `${s.shortName} services`,
    itemListElement: s.includes.map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  },
});

export const serviceListSchema = (services: Service[]) => ({
  '@type': 'ItemList',
  name: `${SITE.name} services`,
  itemListElement: services.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: absoluteUrl(s.path),
    name: s.name,
  })),
});
