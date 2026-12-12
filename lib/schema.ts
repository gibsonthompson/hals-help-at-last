// JSON-LD structured data: how ChatGPT, Google, Bing, Perplexity and Claude
// understand the business as an entity (who, what, where).

import { site, abs, hasPhone } from './site';
import { services, servicePath } from './services';
import { areas } from './areas';
import type { Faq } from './faqs';

export const BUSINESS_ID = `${site.url}/#business`;
const WEBSITE_ID = `${site.url}/#website`;

const clean = (obj: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== '' && v !== undefined && !(Array.isArray(v) && v.length === 0)));

const areaServed = () => [
  ...site.counties.map((name) => ({ '@type': 'AdministrativeArea', name: `${name}, ${site.stateName}` })),
  ...areas.map((a) => ({ '@type': 'City', name: `${a.city}, ${site.state}` })),
];

export function businessSchema() {
  const a = site.address;
  return clean({
    '@type': ['HomeAndConstructionBusiness', 'LocalBusiness'],
    '@id': BUSINESS_ID,
    name: site.name,
    alternateName: ['Hals Help At Last', 'Help At Last'],
    description: `${site.name} provides 24/7 water damage restoration, mold testing, mold inspection and mold remediation for homes in ${site.region}, ${site.stateName}. Free estimates. In business since ${site.foundingYear}.`,
    slogan: site.tagline,
    url: site.url,
    logo: abs('/logo-full.jpg'),
    image: abs('/opengraph-image.png'),
    foundingDate: String(site.foundingYear),
    telephone: hasPhone ? site.phoneE164 : '',
    email: site.email,
    address: clean({
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.city || 'Atlanta',
      addressRegion: site.state,
      postalCode: a.postalCode,
      addressCountry: 'US',
    }),
    areaServed: areaServed(),
    openingHours: site.hours,
    knowsAbout: ['Water damage restoration', 'Water extraction', 'Structural drying', 'Mold testing', 'Mold inspection', 'Mold remediation', 'Black mold removal', 'Crawl space mold', 'Attic mold'],
    sameAs: [...site.sameAs],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Water Damage And Mold Services',
      itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@id': `${abs(servicePath(s.slug))}#service` } })),
    },
  });
}

export function websiteSchema() {
  return { '@type': 'WebSite', '@id': WEBSITE_ID, url: site.url, name: site.name, publisher: { '@id': BUSINESS_ID }, inLanguage: 'en-US' };
}

export function serviceSchema(path: string, name: string, description: string, area?: string) {
  return {
    '@type': 'Service',
    '@id': `${abs(path)}#service`,
    name: area ? `${name} In ${area}` : name,
    serviceType: name,
    description,
    url: abs(path),
    provider: { '@id': BUSINESS_ID },
    areaServed: area ? { '@type': 'City', name: `${area}, ${site.state}` } : areaServed(),
  };
}

export function faqSchema(faqs: Faq[], path: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${abs(path)}#faq`,
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function webPageSchema(path: string, name: string, description: string, type = 'WebPage', image?: string) {
  return clean({
    '@type': type,
    '@id': `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    primaryImageOfPage: image ? abs(`/images/${image}.webp`) : undefined,
    dateModified: site.updated,
    inLanguage: 'en-US',
  });
}

export function articleSchema(path: string, title: string, description: string, image: string) {
  return {
    '@type': 'Article',
    '@id': `${abs(path)}#article`,
    headline: title,
    description,
    image: abs(`/images/${image}.webp`),
    url: abs(path),
    datePublished: site.updated,
    dateModified: site.updated,
    author: { '@id': BUSINESS_ID },
    publisher: { '@id': BUSINESS_ID },
    mainEntityOfPage: { '@id': `${abs(path)}#webpage` },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
