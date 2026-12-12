import Image from 'next/image';
import type { Metadata } from 'next';
import { site, yearsInBusiness, shareImage } from '@/lib/site';
import { services } from '@/lib/services';
import { areas } from '@/lib/areas';
import { graph, webPageSchema, breadcrumbSchema, BUSINESS_ID } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { img } from '@/lib/images';

const path = '/about';
const title = `About ${site.name} | ${site.region} Water Damage And Mold Since ${site.foundingYear}`;
const description = `${site.name} has helped ${site.region} homeowners with water damage restoration, mold testing and mold remediation since ${site.foundingYear}.`;

export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, images: [shareImage] } };

const values = [
  { t: 'Find The Cause', d: 'Mold and water damage always have a source. We do not consider a job done until it is found and fixed.' },
  { t: 'Tell The Truth', d: 'If you do not need remediation, we say so. It is how we have stayed in business since 2005.' },
  { t: 'Prove It Is Dry', d: 'Moisture readings before, during and after. No guessing, no closing up wet walls.' },
  { t: 'Respect The Home', d: 'Containment, clean work areas and clear communication from first call to final walkthrough.' },
];

export default function Page() {
  const page = { ...webPageSchema(path, title, description, 'AboutPage'), mainEntity: { '@id': BUSINESS_ID } };
  return (
    <>
      <JsonLd data={graph(page, breadcrumbSchema([{ name: 'About', path }]))} />
      <PageHero
        title={`About ${site.name}`}
        answer={`${site.name} is a water damage restoration and mold remediation company that has served ${site.region} homeowners since ${site.foundingYear}. We handle everything from emergency water removal and structural drying to mold testing, inspection and removal, with one team that understands how water and mold are connected.`}
        image="about-hero"
        fallback="atlanta-bungalow-porch"
        imageAlt="Front porch of an Atlanta home"
        crumbs={[{ name: 'About', path }]}
      />
      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Help At Last, Since {site.foundingYear}</h2>
            <p>Most people call us on a bad day. A ceiling is dripping, a basement is underwater, or there is a smell they cannot track down and they are worried about their family&apos;s health. They have usually already gotten conflicting answers.</p>
            <p>The name says what we try to be: the call where things finally get sorted out. That means showing up, measuring instead of guessing, explaining what we find in plain English and doing the work right so it does not come back.</p>
            <p>After {yearsInBusiness} years in {site.region}, we know the houses here. Crawl spaces under Decatur bungalows, finished basements in East Cobb, attic air handlers in Alpharetta and red clay pushing water against foundations everywhere in between.</p>
            <div className="stat-row">
              <div className="stat tint-0"><b>{site.foundingYear}</b><span>Serving since</span></div>
              <div className="stat tint-1"><b>{services.length}</b><span>Water and mold services</span></div>
              <div className="stat tint-2"><b>{site.counties.length}</b><span>Metro counties</span></div>
              <div className="stat tint-3"><b>{areas.length}+</b><span>Cities served</span></div>
            </div>
          </div>
          <div className="split-img tall">
            <Image src={img('about-team', 'mold-inspection-ceiling')} alt="Technician inspecting a ceiling for water damage and mold" fill sizes="(max-width: 860px) 100vw, 45vw" />
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <h2 className="center">How We Handle Water Damage And Mold Jobs</h2>
          <div className="grid-4">
            {values.map((v, i) => <div key={v.t} className={`why tint-${i % 4}`}><h3>{v.t}</h3><p>{v.d}</p></div>)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
