// Single source of truth for every business fact on the site.
// Pages, schema (JSON-LD), llms.txt and the sitemap all read from here,
// so changing a value here updates it everywhere AI crawlers look.

export const site = {
  name: "Hal's Help At Last",
  shortName: "Hal's",
  // TODO: set the real domain before launch (no trailing slash)
  url: 'https://www.halshelpatlast.com',

  // TODO: phone number. Leave empty until known; all call buttons and schema pick it up automatically.
  phoneDisplay: '', // e.g. '(470) 555-0123'
  phoneE164: '', // e.g. '+14705550123'
  email: '', // optional

  foundingYear: 2005,
  tagline: 'Water Damage And Mold Remediation Services Since 2005',

  // TODO: location. The single biggest signal for "near me" answers in ChatGPT, Google and Perplexity.
  address: {
    street: '',
    city: '',
    region: '', // state, e.g. 'GA'
    postalCode: '',
    country: 'US',
  },
  // Cities and counties served. Rendered on the site and in schema as areaServed.
  serviceAreas: [] as string[],
  // Short phrase used in copy, e.g. 'North Georgia'. Leave empty to keep copy location-neutral.
  areaLabel: '',

  // TODO: hours. Schema format e.g. 'Mo-Sa 08:00-18:00', display e.g. 'Monday To Saturday, 8am To 6pm'
  hours: '',
  hoursDisplay: '',

  // Profiles that prove the business is real (Google Business Profile, Facebook, Yelp, BBB, Nextdoor).
  // AI engines cross-check these. Add each URL once the profile exists.
  sameAs: [] as string[],

  // Visible "last updated" date. Freshness is a ranking signal for AI answers.
  updated: '2026-12-11',

  moldTest: {
    price: 150,
    name: '$150 Mold Test',
    // TODO: confirm exactly what the $150 covers. Every AI answer about the offer will quote this list.
    includes: [
      'On-site visual inspection of the areas you are worried about',
      'Moisture readings to find where the water is coming from',
      'Mold samples sent to an independent lab for analysis',
      'Plain-English results that tell you what was found and what to do next',
    ],
  },
} as const;

export const hasPhone = site.phoneDisplay.length > 0;
export const telHref = hasPhone ? `tel:${site.phoneE164}` : '/contact';
export const smsHref = hasPhone ? `sms:${site.phoneE164}` : '/contact';
export const callLabel = hasPhone ? `Call ${site.phoneDisplay}` : 'Contact Us';
export const inArea = site.areaLabel ? ` in ${site.areaLabel}` : '';
export const yearsInBusiness = new Date().getFullYear() - site.foundingYear;

export const abs = (path: string) => `${site.url}${path === '/' ? '' : path}`;

export const nav = [
  { href: '/mold-testing', label: '$150 Mold Test' },
  { href: '/mold-remediation', label: 'Mold Remediation' },
  { href: '/water-damage-restoration', label: 'Water Damage' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
] as const;
