import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { site, abs, shareImage } from '@/lib/site';
import { areas, areaPath, areaImageName } from '@/lib/areas';
import { graph, webPageSchema, breadcrumbSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { img } from '@/lib/images';

const path = '/service-areas';
const title = `Service Areas: Water Damage And Mold In ${site.region} | ${site.name}`;
const description = `${site.name} serves homes across ${site.region}: ${areas.map((a) => a.city).join(', ')}, in ${site.counties.join(', ')}.`;

export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, images: [shareImage] } };

export default function Page() {
  const list = { '@type': 'ItemList', itemListElement: areas.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: `${a.city}, ${site.state}`, url: abs(areaPath(a.slug)) })) };
  return (
    <>
      <JsonLd data={graph(webPageSchema(path, title, description, 'CollectionPage'), list, breadcrumbSchema([{ name: 'Service Areas', path }]))} />
      <PageHero
        title={`Water Damage And Mold Services Across ${site.region}`}
        answer={`${site.name} provides water damage restoration, mold testing and mold remediation throughout ${site.region}, covering ${site.counties.join(', ')}. That includes ${areas.map((a) => a.city).join(', ')} and the communities around them.`}
        image="service-areas-hero"
        fallback="atlanta-skyline"
        imageAlt="Atlanta skyline"
        crumbs={[{ name: 'Service Areas', path }]}
      />
      <section className="section">
        <div className="wrap">
          <div className="county-row">
            {site.counties.map((c, i) => <span key={c} className={`county tint-${i % 4}`}>{c}</span>)}
          </div>
          <div className="grid-3">
            {areas.map((a) => (
              <Link key={a.slug} href={areaPath(a.slug)} className="svc-card">
                <div className="svc-img"><Image src={img(areaImageName(a), a.image)} alt={`Home in ${a.city}, Georgia`} fill sizes="(max-width: 760px) 100vw, 33vw" /><span className="pill pill-blue">{a.county}</span></div>
                <div className="svc-body">
                  <h3>{a.city}, {site.state}</h3>
                  <p>{a.commonIssues.slice(0, 2).join('. ')}.</p>
                  <span className="card-link">View {a.city}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
