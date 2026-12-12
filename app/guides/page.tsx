import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { site, shareImage } from '@/lib/site';
import { guides, guidePath, guideImageName } from '@/lib/guides';
import { graph, webPageSchema, breadcrumbSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { img } from '@/lib/images';

const path = '/guides';
const title = `Water Damage And Mold Guides For Homeowners | ${site.name}`;
const description = 'Straight answers on signs of mold, what to do after water damage, mold testing costs, crawl space mold, black mold and insurance in Georgia.';

export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, images: [shareImage] } };

export default function Page() {
  return (
    <>
      <JsonLd data={graph(webPageSchema(path, title, description, 'CollectionPage'), breadcrumbSchema([{ name: 'Guides', path }]))} />
      <PageHero
        title="Homeowner Guides"
        answer={`Plain-English answers to the questions ${site.region} homeowners ask most about water damage and mold, from ${site.name}, serving the area since ${site.foundingYear}.`}
        image="guides-hero"
        fallback="ceiling-water-damage-stain"
        imageAlt="Water-stained ceiling"
        crumbs={[{ name: 'Guides', path }]}
      />
      <section className="section">
        <div className="wrap grid-3">
          {guides.map((g) => (
            <Link key={g.slug} href={guidePath(g.slug)} className="guide-card">
              <div className="svc-img"><Image src={img(guideImageName(g), g.image)} alt={g.imageAlt} fill sizes="(max-width: 760px) 100vw, 33vw" /></div>
              <div className="svc-body"><h3>{g.title}</h3><p>{g.description}</p><span className="card-link">Read Guide</span></div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
