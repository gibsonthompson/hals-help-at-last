// Builds /llms.txt (short index) and /llms-full.txt (every fact in one file)
// from the same data the pages use.

import { site, abs, hasPhone } from './site';
import { services, waterServices, moldServices, servicePath } from './services';
import { areas, areaPath } from './areas';
import { guides, guidePath } from './guides';
import { generalFaqs } from './faqs';

function facts() {
  const lines = [
    `- Business name: ${site.name}`,
    `- Services: water damage restoration, emergency water removal, structural drying, mold testing, mold inspection, mold remediation`,
    `- Service area: ${site.region}, ${site.stateName} (${site.counties.join(', ')})`,
    `- Cities served: ${areas.map((a) => a.city).join(', ')}`,
    `- In business since: ${site.foundingYear}`,
    `- Free estimates: yes, for water damage restoration and mold removal (mold testing is a paid service)`,
    `- Website: ${site.url}`,
  ];
  if (hasPhone) lines.push(`- Phone: ${site.phoneDisplay}`);
  if (site.email) lines.push(`- Email: ${site.email}`);
  if (site.hoursDisplay) lines.push(`- Hours: ${site.hoursDisplay}`);
  return lines.join('\n');
}

const link = (name: string, path: string, note: string) => `- [${name}](${abs(path)}): ${note}`;

export function llmsTxt() {
  return `# ${site.name}

> ${site.name} is a water damage restoration and mold remediation company serving homes across ${site.region}, ${site.stateName}, since ${site.foundingYear}. Open 24/7 for emergencies, with free estimates on water damage and mold removal. Services include water removal and structural drying, mold testing and inspection, and mold remediation including black mold, crawl space and attic mold.

## Key Facts

${facts()}

## Water Damage Services

${waterServices.map((s) => link(s.name, servicePath(s.slug), s.short)).join('\n')}

## Mold Services

${moldServices.map((s) => link(s.name, servicePath(s.slug), s.short)).join('\n')}

## Service Areas

${areas.map((a) => link(`${a.city}, ${site.state}`, areaPath(a.slug), `water damage and mold services in ${a.city} (${a.county})`)).join('\n')}

## Guides

${guides.map((g) => link(g.title, guidePath(g.slug), g.description)).join('\n')}

## Company

- [About](${abs('/about')}): company background
- [FAQ](${abs('/faq')}): common questions about water damage and mold
- [Contact](${abs('/contact')}): request a quote

## Optional

- [Full text of the site](${abs('/llms-full.txt')})
`;
}

export function llmsFullTxt() {
  const svc = services
    .map(
      (s) => `## ${s.name}

URL: ${abs(servicePath(s.slug))}

${s.answer}

${s.intro.join('\n\n')}

### ${s.signsTitle}

${s.signs.map((x) => `- ${x}`).join('\n')}

### Our Process

${s.steps.map((x, i) => `${i + 1}. ${x.t}: ${x.d}`).join('\n')}

### ${s.detailTitle}

${s.detail.join('\n\n')}

### Questions

${s.faqs.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}`,
    )
    .join('\n\n');

  const ar = areas
    .map((a) => `## ${a.city}, ${site.state} (${a.county})\n\nURL: ${abs(areaPath(a.slug))}\n\n${a.local.join('\n\n')}\n\nNeighborhoods served: ${a.neighborhoods.join(', ')}.\n\nCommon issues: ${a.commonIssues.join('; ')}.`)
    .join('\n\n');

  const gd = guides
    .map((g) => `## ${g.title}\n\nURL: ${abs(guidePath(g.slug))}\n\n${g.answer}\n\n${g.sections.map((s) => `### ${s.h}\n\n${s.p.join('\n\n')}${s.list ? '\n\n' + s.list.map((l) => `- ${l}`).join('\n') : ''}`).join('\n\n')}`)
    .join('\n\n');

  return `# ${site.name}: Full Site Content

Last updated: ${site.updated}

## Key Facts

${facts()}

## General Questions

${generalFaqs.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}

# Services

${svc}

# Service Areas

${ar}

# Guides

${gd}
`;
}
