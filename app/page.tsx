import Link from 'next/link';
import type { Metadata } from 'next';
import { site, telHref, smsHref, callLabel, hasPhone, inArea, yearsInBusiness } from '@/lib/site';
import { generalFaqs, moldTesting, moldRemediation, waterDamage } from '@/lib/content';
import { graph, webPageSchema, faqSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FaqList from '@/components/FaqList';
import CtaBand from '@/components/CtaBand';

const price = `$${site.moldTest.price}`;
const title = `${site.name} | ${price} Mold Testing, Mold Remediation And Water Damage${inArea}`;
const description = `Find out if you have mold for ${price}. ${site.name} offers flat-rate mold testing, mold remediation and water damage restoration${inArea}, helping homeowners since ${site.foundingYear}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/' },
};

const signs = [
  'Musty Or Earthy Smell',
  'Spots On Walls Or Ceilings',
  'Recent Leak Or Flood',
  'Peeling Paint Or Warped Drywall',
  'Allergies That Ease Outside',
  'Buying Or Selling A Home',
];

const steps = [
  { t: 'Book Your Test', d: `Call or text to pick a time. ${price} flat, quoted up front.` },
  { t: 'We Inspect', d: 'Visual inspection, moisture readings and sample collection.' },
  { t: 'Lab Analysis', d: 'Samples go to an independent lab for analysis.' },
  { t: 'Clear Answers', d: 'Plain-English results and an honest next step.' },
];

const why = [
  { t: `In Business Since ${site.foundingYear}`, d: `Over ${yearsInBusiness - 1} years of water damage and mold work.` },
  { t: 'Flat, Up-Front Pricing', d: `${price} mold test. No surprise fees at the door.` },
  { t: 'Test First, Then Fix', d: 'We only recommend remediation when the results show it is needed.' },
  { t: 'We Fix The Cause', d: 'Mold follows moisture. We find the water source so it does not come back.' },
];

const serviceCards = [
  { s: moldTesting, color: 'green', label: 'Main Offer', blurb: `Inspection, moisture readings and lab-analyzed samples for a flat ${price}.` },
  { s: moldRemediation, color: 'blue', label: 'Removal', blurb: 'Containment, removal, cleaning and drying, plus fixing the moisture source.' },
  { s: waterDamage, color: 'teal', label: 'Cleanup', blurb: 'Water removal and structural drying to stop mold before it starts.' },
];

export default function Home() {
  return (
    <>
      <JsonLd data={graph(webPageSchema('/', title, description), faqSchema(generalFaqs, '/'))} />

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="pill pill-green">Water Damage And Mold Since {site.foundingYear}</span>
            <h1>
              Find Out If You Have Mold For <span className="price-inline">{price}</span>
            </h1>
            <p className="answer">
              {site.name} is a water damage and mold remediation company{inArea} that offers a flat {price} mold test.
              We inspect, take moisture readings and send samples to a lab, then tell you in plain English whether you have a mold problem and what to do about it.
            </p>
            <div className="hero-actions">
              <a href={telHref} className="btn btn-primary">{callLabel}</a>
              {hasPhone ? <a href={smsHref} className="btn btn-ghost">Text Us</a> : <Link href="/mold-testing" className="btn btn-ghost">What’s Included</Link>}
            </div>
          </div>

          <aside className="offer-card" aria-label={`${price} mold test offer`}>
            <p className="offer-label">Mold Test</p>
            <p className="offer-price">{price}<small> flat</small></p>
            <ul className="checks">
              {site.moldTest.includes.map((i) => <li key={i}>{i}</li>)}
            </ul>
            <Link href="/mold-testing" className="btn btn-green btn-block">Book The {price} Mold Test</Link>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="services-h">
        <div className="wrap">
          <h2 id="services-h" className="center">Water Damage And Mold Services</h2>
          <div className="grid-3">
            {serviceCards.map(({ s, color, label, blurb }) => (
              <Link key={s.path} href={s.path} className={`card card-${color}`}>
                <span className={`pill pill-${color}`}>{label}</span>
                <h3>{s.title}</h3>
                <p>{blurb}</p>
                <span className="card-link">Learn More</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="signs-h">
        <div className="wrap">
          <h2 id="signs-h" className="center">Signs You Should Get A Mold Test</h2>
          <div className="pill-grid">
            {signs.map((s) => <span key={s} className="sign-pill">{s}</span>)}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-h">
        <div className="wrap">
          <h2 id="how-h" className="center">How The {price} Mold Test Works</h2>
          <ol className="grid-4 steps">
            {steps.map((s, i) => (
              <li key={s.t} className="step">
                <span className="step-num">{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section alt" aria-labelledby="why-h">
        <div className="wrap">
          <h2 id="why-h" className="center">Why Homeowners Call {site.name}</h2>
          <div className="grid-4">
            {why.map((w, i) => (
              <div key={w.t} className={`why tint-${i % 3}`}>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {site.serviceAreas.length > 0 && (
        <section className="section" aria-labelledby="area-h">
          <div className="wrap">
            <h2 id="area-h" className="center">Areas We Serve</h2>
            <div className="pill-grid">
              {site.serviceAreas.map((a) => <span key={a} className="sign-pill">{a}</span>)}
            </div>
          </div>
        </section>
      )}

      <FaqList faqs={generalFaqs} />
      <CtaBand />
    </>
  );
}
