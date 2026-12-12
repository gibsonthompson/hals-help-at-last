import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { site, telHref, hasPhone, yearsInBusiness, shareImage } from '@/lib/site';
import { waterServices, moldServices } from '@/lib/services';
import { areas, areaPath } from '@/lib/areas';
import { guides, guidePath, guideImageName } from '@/lib/guides';
import { generalFaqs } from '@/lib/faqs';
import { graph, webPageSchema, faqSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FaqList from '@/components/FaqList';
import CtaBand from '@/components/CtaBand';
import ServiceCard from '@/components/ServiceCard';
import LeadForm from '@/components/LeadForm';
import { img } from '@/lib/images';

const title = `Water Damage Restoration And Mold Remediation In ${site.region} | ${site.name}`;
const description = `${site.name} restores water-damaged homes and tests for and removes mold across ${site.region}: Atlanta, Marietta, Roswell, Alpharetta, Decatur and more. Serving homeowners since ${site.foundingYear}.`;

export const metadata: Metadata = { title, description, alternates: { canonical: '/' }, openGraph: { title, description, url: '/', images: [shareImage] } };

const trust = [
  { k: `Since ${site.foundingYear}`, v: `${yearsInBusiness}+ years helping homeowners` },
  { k: 'Open 24/7', v: 'Emergency water removal any hour' },
  { k: 'Free Estimates', v: 'Written price before work starts' },
  { k: site.region, v: `${site.counties.length} counties, ${areas.length}+ cities` },
];

const process = [
  { t: 'Call Or Request A Quote', d: 'Tell us what you are seeing. We set a time that works for you.' },
  { t: 'Inspect And Measure', d: 'Moisture readings and inspection find the real problem and its source.' },
  { t: 'Clear Plan And Price', d: 'You get a plain-English scope and a written quote before any work.' },
  { t: 'Fix It Right', d: 'Drying, removal and moisture correction, verified before we leave.' },
];

const why = [
  { t: 'We Find The Water First', d: 'Mold always follows moisture. Every job starts by finding where the water is coming from, so the problem does not come back.' },
  { t: 'Honest Answers', d: 'If testing shows you do not have a mold problem, we tell you. You only pay for work you actually need.' },
  { t: 'Measured, Not Guessed', d: 'Moisture readings at the start, during and at the end of every job, with records you can give your insurance adjuster.' },
  { t: 'Built For Georgia Homes', d: 'Crawl spaces, red clay, attic HVAC units and Atlanta humidity. We know where water and mold hide in local houses.' },
];

export default function Home() {
  return (
    <>
      <JsonLd data={graph(webPageSchema('/', title, description), faqSchema(generalFaqs, '/'))} />

      {/* HERO */}
      <section className="home-hero">
        <Image src={img('home-hero', 'mold-testing-moisture-meter-bathroom')} alt="Technician checking a bathroom for moisture and mold" fill priority sizes="100vw" className="photo-hero-img" />
        <div className="photo-hero-shade" />
        <div className="wrap home-hero-grid">
          <div className="home-hero-copy">
            <span className="pill pill-light">Open 24/7 · {site.region}&apos;s Water Damage And Mold Experts</span>
            <h1>Water Damage And Mold, Handled Right The First Time</h1>
            <p className="answer">
              {site.name} restores water-damaged homes and tests for and removes mold across {site.region}. We are open 24/7 for emergencies and offer free estimates on water damage and mold removal. We find the water, dry it out, remove what has to go and fix the cause, so the problem stays gone. Serving homeowners since {site.foundingYear}.
            </p>
            <div className="hero-actions">
              <a href="#estimate" className="btn btn-green">Get A Free Estimate</a>
              {hasPhone ? <a href={telHref} className="btn btn-outline-white">Call {site.phoneDisplay}</a> : <Link href="/services" className="btn btn-outline-white">See All Services</Link>}
            </div>
          </div>
          <div id="estimate" className="home-hero-form">
            <LeadForm />
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="trust-bar">
        <div className="wrap trust-grid">
          {trust.map((t, i) => (
            <div key={t.k} className={`trust-item tint-${i % 4}`}>
              <b>{t.k}</b>
              <span>{t.v}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="section" aria-labelledby="water-h">
        <div className="wrap">
          <div className="section-head">
            <span className="pill pill-blue">Water Damage</span>
            <h2 id="water-h">Water Damage Restoration Services</h2>
            <p>From a burst pipe to a flooded basement, we get the water out and the structure dry before mold has a chance.</p>
          </div>
          <div className="grid-3">{waterServices.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="mold-h">
        <div className="wrap">
          <div className="section-head">
            <span className="pill pill-green">Mold</span>
            <h2 id="mold-h">Mold Testing And Mold Remediation</h2>
            <p>Find out what you are dealing with, then remove it safely with containment and fix the moisture behind it.</p>
          </div>
          <div className="grid-3">{moldServices.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
        </div>
      </section>

      {/* WHY */}
      <section className="section" aria-labelledby="why-h">
        <div className="wrap split">
          <div className="split-img">
            <Image src={img('home-why', 'technician-checking-baseboard-moisture')} alt="Technician checking a baseboard for hidden moisture" fill sizes="(max-width: 860px) 100vw, 50vw" />
          </div>
          <div>
            <h2 id="why-h">Why {site.region} Homeowners Call {site.name}</h2>
            <div className="why-grid">
              {why.map((w, i) => (
                <div key={w.t} className={`why tint-${i % 4}`}>
                  <h3>{w.t}</h3>
                  <p>{w.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section alt" aria-labelledby="how-h">
        <div className="wrap">
          <h2 id="how-h" className="center">How Our Water Damage And Mold Service Works</h2>
          <ol className="grid-4 steps">
            {process.map((s, i) => (
              <li key={s.t} className="step">
                <span className="step-num">{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* AREAS */}
      <section className="section areas-band" aria-labelledby="area-h">
        <Image src={img('home-service-area', 'metro-atlanta-aerial')} alt="Aerial view of Metro Atlanta" fill sizes="100vw" className="photo-hero-img" />
        <div className="photo-hero-shade" />
        <div className="wrap areas-inner">
          <h2 id="area-h" className="center">Serving Homes Across {site.region}</h2>
          <p className="center">{site.counties.join(' · ')}</p>
          <div className="area-pills">
            {areas.map((a) => <Link key={a.slug} href={areaPath(a.slug)} className="area-pill">{a.city}</Link>)}
          </div>
        </div>
      </section>

      {/* GUIDES */}
      <section className="section" aria-labelledby="guides-h">
        <div className="wrap">
          <div className="section-head">
            <span className="pill pill-teal">Homeowner Guides</span>
            <h2 id="guides-h">Water Damage And Mold Guides For {site.region} Homeowners</h2>
          </div>
          <div className="grid-3">
            {guides.slice(0, 3).map((g) => (
              <Link key={g.slug} href={guidePath(g.slug)} className="guide-card">
                <div className="svc-img"><Image src={img(guideImageName(g), g.image)} alt={g.imageAlt} fill sizes="(max-width: 760px) 100vw, 33vw" /></div>
                <div className="svc-body">
                  <h3>{g.title}</h3>
                  <p>{g.description}</p>
                  <span className="card-link">Read Guide</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="center more-link"><Link href="/guides">See All Guides</Link></p>
        </div>
      </section>

      <FaqList faqs={generalFaqs} heading={`Water Damage And Mold Questions From ${site.region} Homeowners`} alt />
      <CtaBand />
    </>
  );
}
