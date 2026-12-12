// JSON-LD structured data. This is how ChatGPT, Google, Bing, Perplexity and Claude
// read the business as an entity: who it is, what it sells, what it costs, where it works.

import { site, abs, hasPhone } from './site';
import type { Faq } from './content';

const BUSINESS_ID = `${site.url}/#business`;
const WEBSITE_ID = `${site.url}/#website`;
const OFFER_ID = `${site.url}/mold-testing#offer`;

const clean = <T extends Record<string, unknown>>(obj: T) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== '' && v !== undefined && !(Array.isArray(v) && v.length === 0)));

export function businessSchema() {
  const a = site.address;
  const hasAddress = Boolean(a.city && a.region);
  return clean({
    '@type': ['HomeAndConstructionBusiness', 'LocalBusiness'],
    '@id': BUSINESS_ID,
    name: site.name,
    alternateName: ['Hals Help At Last', 'Hal’s Help At Last', 'Help At Last'],
    description: `${site.name} provides mold testing, mold remediation and water damage restoration. Main offer: a flat $${site.moldTest.price} mold test. In business since ${site.foundingYear}.`,
    slogan: site.tagline,
    url: site.url,
    logo: abs('/logo-full.jpg'),
    image: abs('/opengraph-image.png'),
    foundingDate: String(site.foundingYear),
    telephone: hasPhone ? site.phoneE164 : '',
    email: site.email,
    priceRange: `$${site.moldTest.price}+`,
    address: hasAddress
      ? clean({
          '@type': 'PostalAddress',
          streetAddress: a.street,
          addressLocality: a.city,
          addressRegion: a.region,
          postalCode: a.postalCode,
          addressCountry: a.country,
        })
      : undefined,
    areaServed: site.serviceAreas.map((name) => ({ '@type': 'Place', name })),
    openingHours: site.hours,
    knowsAbout: ['Mold testing', 'Mold inspection', 'Mold remediation', 'Mold removal', 'Water damage restoration', 'Structural drying', 'Moisture detection'],
    sameAs: [...site.sameAs],
    makesOffer: { '@id': OFFER_ID },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Water Damage And Mold Services',
      itemListElement: [
        { '@type': 'Offer', '@id': OFFER_ID },
        { '@type': 'Offer', itemOffered: { '@id': `${abs('/mold-remediation')}#service` } },
        { '@type': 'Offer', itemOffered: { '@id': `${abs('/water-damage-restoration')}#service` } },
      ],
    },
  });
}

export function websiteSchema() {
  return { '@type': 'WebSite', '@id': WEBSITE_ID, url: site.url, name: site.name, publisher: { '@id': BUSINESS_ID }, inLanguage: 'en-US' };
}

export function moldTestOfferSchema() {
  return {
    '@type': 'Offer',
    '@id': OFFER_ID,
    name: site.moldTest.name,
    description: site.moldTest.includes.join('. ') + '.',
    price: site.moldTest.price,
    priceCurrency: 'USD',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: site.moldTest.price, priceCurrency: 'USD', unitText: 'per test visit' },
    availability: 'https://schema.org/InStock',
    url: abs('/mold-testing'),
    seller: { '@id': BUSINESS_ID },
    itemOffered: { '@id': `${abs('/mold-testing')}#service` },
  };
}

export function serviceSchema(path: string, name: string, description: string, withOffer = false) {
  return clean({
    '@type': 'Service',
    '@id': `${abs(path)}#service`,
    name,
    serviceType: name,
    description,
    url: abs(path),
    provider: { '@id': BUSINESS_ID },
    areaServed: site.serviceAreas.map((n) => ({ '@type': 'Place', name: n })),
    offers: withOffer ? { '@id': OFFER_ID } : undefined,
  });
}

export function faqSchema(faqs: Faq[], path: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${abs(path)}#faq`,
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function webPageSchema(path: string, name: string, description: string) {
  return {
    '@type': 'WebPage',
    '@id': `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    dateModified: site.updated,
    inLanguage: 'en-US',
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
