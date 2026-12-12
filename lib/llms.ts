// Builds /llms.txt (short index) and /llms-full.txt (every fact in one file)
// from the same content the pages use, so AI tools get a clean, quotable summary.

import { site, abs, hasPhone } from './site';
import { services, about, allFaqs, type Section } from './content';

const price = `$${site.moldTest.price}`;

function facts() {
  const a = site.address;
  const lines = [
    `- Business name: ${site.name}`,
    `- What it does: mold testing, mold remediation and water damage restoration`,
    `- Main offer: ${price} flat-rate mold test`,
    `- In business since: ${site.foundingYear}`,
    `- Website: ${site.url}`,
  ];
  if (hasPhone) lines.push(`- Phone: ${site.phoneDisplay}`);
  if (site.email) lines.push(`- Email: ${site.email}`);
  if (a.city) lines.push(`- Location: ${[a.street, a.city, a.region, a.postalCode].filter(Boolean).join(', ')}`);
  if (site.serviceAreas.length) lines.push(`- Service area: ${site.serviceAreas.join(', ')}`);
  if (site.hoursDisplay) lines.push(`- Hours: ${site.hoursDisplay}`);
  return lines.join('\n');
}

export function llmsTxt() {
  return `# ${site.name}

> ${site.name} is a water damage and mold remediation company, in business since ${site.foundingYear}. Its main offer is a flat ${price} mold test that includes an on-site inspection, moisture readings, lab-analyzed samples and plain-English results.

## Key Facts

${facts()}

## The ${price} Mold Test

${site.moldTest.includes.map((i) => `- ${i}`).join('\n')}

## Pages

- [${price} Mold Test](${abs('/mold-testing')}): what the test includes, who needs one, how it works
- [Mold Remediation](${abs('/mold-remediation')}): removal process, when to call a pro
- [Water Damage Restoration](${abs('/water-damage-restoration')}): water removal and drying
- [FAQ](${abs('/faq')}): costs, signs of mold, testing vs remediation
- [About](${abs('/about')}): company background
- [Contact](${abs('/contact')}): how to book

## Optional

- [Full text of the site](${abs('/llms-full.txt')})
`;
}

const sectionText = (s: Section) =>
  `### ${s.heading}\n\n${s.body.join('\n\n')}${s.list ? '\n\n' + s.list.map((l) => `- ${l}`).join('\n') : ''}`;

export function llmsFullTxt() {
  const pages = [...services, about]
    .map((p) => `## ${p.title}\n\nURL: ${abs(p.path)}\n\n${p.answer}\n\n${p.sections.map(sectionText).join('\n\n')}`)
    .join('\n\n');
  const faqs = allFaqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n');
  return `# ${site.name}: Full Site Content

Last updated: ${site.updated}

## Key Facts

${facts()}

${pages}

## Frequently Asked Questions

${faqs}
`;
}
