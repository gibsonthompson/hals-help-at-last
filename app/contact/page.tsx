import type { Metadata } from 'next';
import Link from 'next/link';
import { site, hasPhone, telHref, smsHref, callLabel } from '@/lib/site';
import { graph, webPageSchema, breadcrumbSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';

const path = '/contact';
const title = `Contact ${site.name} | Book A $${site.moldTest.price} Mold Test`;
const description = `Call or text ${site.name} to book a $${site.moldTest.price} mold test, mold remediation or water damage cleanup.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
};

export default function Page() {
  const a = site.address;
  const page = { ...webPageSchema(path, title, description), '@type': 'ContactPage' };
  return (
    <>
      <JsonLd data={graph(page, breadcrumbSchema([{ name: 'Contact', path }]))} />
      <section className="page-hero">
        <div className="wrap narrow">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden>/</span> <span>Contact</span></nav>
          <h1>Contact {site.name}</h1>
          <p className="answer">
            The fastest way to book a ${site.moldTest.price} mold test is to call or text. Tell us what you are seeing or smelling and we will set up a time.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-2">
          <div className="block tint-0">
            <h2>Call Or Text</h2>
            {hasPhone ? (
              <p className="big-phone"><a href={telHref}>{site.phoneDisplay}</a></p>
            ) : (
              <p>Phone number coming soon.</p>
            )}
            <div className="hero-actions">
              <a href={telHref} className="btn btn-primary">{callLabel}</a>
              {hasPhone && <a href={smsHref} className="btn btn-ghost">Text Us</a>}
            </div>
            {site.email && <p>Email: <a href={`mailto:${site.email}`}>{site.email}</a></p>}
          </div>
          <div className="block tint-1">
            <h2>Hours And Service Area</h2>
            {site.hoursDisplay && <p><b>Hours:</b> {site.hoursDisplay}</p>}
            {a.city && <p><b>Based In:</b> {a.city}, {a.region}</p>}
            {site.serviceAreas.length > 0 && (
              <div className="pill-row">
                {site.serviceAreas.map((s) => <span key={s} className="sign-pill">{s}</span>)}
              </div>
            )}
            <p>Services: <Link href="/mold-testing">${site.moldTest.price} mold testing</Link>, <Link href="/mold-remediation">mold remediation</Link> and <Link href="/water-damage-restoration">water damage restoration</Link>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
