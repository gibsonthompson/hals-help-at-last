import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';
import { generalFaqs, moldTesting, moldRemediation, waterDamage, allFaqs } from '@/lib/content';
import { graph, webPageSchema, faqSchema, breadcrumbSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FaqList from '@/components/FaqList';
import CtaBand from '@/components/CtaBand';

const path = '/faq';
const title = `Mold Testing, Mold Remediation And Water Damage FAQ | ${site.name}`;
const description = `Answers about the $${site.moldTest.price} mold test, mold remediation, water damage drying, costs and signs of mold from ${site.name}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
};

const groups = [
  { h: 'General Questions', faqs: generalFaqs },
  { h: 'Mold Testing Questions', faqs: moldTesting.faqs },
  { h: 'Mold Remediation Questions', faqs: moldRemediation.faqs },
  { h: 'Water Damage Questions', faqs: waterDamage.faqs },
];

export default function Page() {
  return (
    <>
      <JsonLd data={graph(webPageSchema(path, title, description), faqSchema(allFaqs, path), breadcrumbSchema([{ name: 'FAQ', path }]))} />
      <section className="page-hero">
        <div className="wrap narrow">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden>/</span> <span>FAQ</span></nav>
          <h1>Frequently Asked Questions</h1>
          <p className="answer">
            Straight answers about mold, water damage and what we charge. The short version: {site.name} tests for mold for a flat ${site.moldTest.price}, and only recommends remediation when the results show it is needed.
          </p>
          <p className="updated">Last updated <time dateTime={site.updated}>{site.updated}</time></p>
        </div>
      </section>
      {groups.map((g) => <FaqList key={g.h} faqs={g.faqs} heading={g.h} />)}
      <CtaBand />
    </>
  );
}
