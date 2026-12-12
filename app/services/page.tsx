import type { Metadata } from 'next';
import { site, shareImage } from '@/lib/site';
import { waterServices, moldServices, services, servicePath } from '@/lib/services';
import { graph, webPageSchema, breadcrumbSchema } from '@/lib/schema';
import { abs } from '@/lib/site';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import ServiceCard from '@/components/ServiceCard';
import CtaBand from '@/components/CtaBand';

const path = '/services';
const title = `Water Damage And Mold Services In ${site.region} | ${site.name}`;
const description = `All water damage restoration and mold services from ${site.name}: water removal, structural drying, burst pipe and basement cleanup, mold testing, inspection and remediation.`;

export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, images: [shareImage] } };

export default function Page() {
  const list = {
    '@type': 'ItemList',
    itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: abs(servicePath(s.slug)) })),
  };
  return (
    <>
      <JsonLd data={graph(webPageSchema(path, title, description, 'CollectionPage'), list, breadcrumbSchema([{ name: 'Services', path }]))} />
      <PageHero
        title="Water Damage And Mold Services"
        answer={`${site.name} offers ${services.length} water damage and mold services for homes across ${site.region}. Water damage work covers emergency water removal, structural drying, burst pipes, basements and ceilings. Mold work covers testing, inspection, remediation, black mold, crawl spaces and attics.`}
        image="services-hero"
        fallback="water-damage-restoration-tear-out"
        imageAlt="Wall opened up during water damage restoration"
        crumbs={[{ name: 'Services', path }]}
      />
      <section className="section">
        <div className="wrap">
          <div className="section-head"><span className="pill pill-blue">Water Damage</span><h2>Water Damage Restoration</h2></div>
          <div className="grid-3">{waterServices.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <div className="section-head"><span className="pill pill-green">Mold</span><h2>Mold Testing And Remediation</h2></div>
          <div className="grid-3">{moldServices.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
