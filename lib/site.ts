// Single source of truth for every business fact on the site.
// Pages, schema (JSON-LD), llms.txt and the sitemap all read from here.

export const site = {
  name: "Hal's Help At Last",
  shortName: "Hal's",
  // TODO: set the real domain before launch (no trailing slash)
  url: 'https://www.halshelpatlast.com',

  // TODO: phone number. Leave empty until known; every call button, the mobile call bar and schema pick it up.
  phoneDisplay: '', // e.g. '(470) 555-0123'
  phoneE164: '', // e.g. '+14705550123'
  email: '', // optional

  foundingYear: 2005,
  tagline: 'Water Damage And Mold Remediation Services Since 2005',

  region: 'Metro Atlanta',
  state: 'GA',
  stateName: 'Georgia',
  counties: ['Fulton County', 'DeKalb County', 'Cobb County', 'Gwinnett County'],

  // TODO (optional): street address if Hal's has a public office. Leave empty for a service-area business.
  address: { street: '', city: '', postalCode: '' },

  hours: 'Mo-Su 00:00-23:59',
  hoursDisplay: 'Open 24/7',

  // TODO: Google Business Profile URL first, then Facebook, Yelp, BBB, Nextdoor, Angi. AI engines cross-check these.
  sameAs: [] as string[],

  updated: '2026-12-11',

  // Promo shown ONLY in the one-time popup, nowhere else on the site.
  popupOffer: {
    enabled: true,
    headline: '$150 Mold Test',
    body: 'Find out if you have a mold problem before you spend money fixing one. Professional inspection, moisture readings and lab-analyzed samples for a flat $150.',
    delayMs: 9000,
  },
} as const;

export const hasPhone = site.phoneDisplay.length > 0;
export const telHref = hasPhone ? `tel:${site.phoneE164}` : '/contact#estimate';
export const smsHref = hasPhone ? `sms:${site.phoneE164}` : '/contact#estimate';
export const callLabel = hasPhone ? `Call ${site.phoneDisplay}` : 'Free Estimate';
export const yearsInBusiness = new Date().getFullYear() - site.foundingYear;

export const abs = (path: string) => `${site.url}${path === '/' ? '' : path}`;

// Share preview (iMessage, Facebook, texts, Slack): the Hal's logo on every page.
export const shareImage = { url: '/opengraph-image.png', width: 1200, height: 630, alt: "Hal's Help At Last logo" };
