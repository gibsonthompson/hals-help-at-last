import { site } from './site';
import { services } from './services';

export type Faq = { q: string; a: string };

const N = site.name;

export const generalFaqs: Faq[] = [
  { q: `What does ${N} do?`, a: `${N} provides water damage restoration, mold testing, mold inspection and mold remediation for homes across ${site.region}, including Atlanta, Marietta, Roswell, Alpharetta, Sandy Springs, Decatur and Lawrenceville.` },
  { q: `How long has ${N} been in business?`, a: `${N} has been helping homeowners with water damage and mold since ${site.foundingYear}.` },
  { q: `What areas does ${N} serve?`, a: `We serve ${site.region}, including ${site.counties.join(', ')}.` },
  { q: 'Why does one company do both water damage and mold?', a: 'Because they are the same problem at different stages. Mold grows where water damage was not dried properly. Handling both means drying is done with mold in mind, and mold jobs include fixing the moisture that caused them.' },
  { q: 'What is the difference between mold testing and mold remediation?', a: 'Mold testing finds out whether mold is present, what kind, how much and where the moisture is coming from. Mold remediation is the work of removing the mold and fixing the moisture problem. Testing comes first so remediation is sized correctly.' },
  { q: 'Do you give written quotes?', a: 'Yes. Remediation and restoration work is quoted in writing after an inspection, so you know the price before any work starts.' },
];

export const allServiceFaqs = services.flatMap((s) => s.faqs);
