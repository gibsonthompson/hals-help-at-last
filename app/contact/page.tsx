import Link from 'next/link';
import type { Metadata } from 'next';
import { site, hasPhone, telHref, smsHref, shareImage } from '@/lib/site';
import { areas, areaPath } from '@/lib/areas';
import { graph, webPageSchema, breadcrumbSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import LeadForm from '@/components/LeadForm';

const path = '/contact';
const title = `Schedule A Free Estimate Or Mold Test | ${site.name}`;
const description = `Schedule a free estimate for water damage restoration or mold removal, or book a mold test, anywhere in ${site.region}. Open 24/7.`;

export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, images: [shareImage] } };

export default function Page() {
  return (
    <>
      <JsonLd data={graph(webPageSchema(path, title, description, 'ContactPage'), breadcrumbSchema([{ name: 'Contact', path }]))} />
      <section className="contact-hero">
        <div className="wrap contact-grid">
          <div>
            <nav className="crumbs dark" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden>/</span> <span>Contact</span></nav>
            <h1>Schedule A Free Estimate Or Mold Test</h1>
            <p className="answer dark">Pick a time that works and tell us what is going on. We serve all of {site.region} and are open 24/7 for emergencies.</p>

            <div className="contact-cards">
              {hasPhone && (
                <>
                  <a href={telHref} className="contact-card tint-0"><b>Call</b><span>{site.phoneDisplay}</span></a>
                  <a href={smsHref} className="contact-card tint-1"><b>Text</b><span>{site.phoneDisplay}</span></a>
                </>
              )}
              {site.email && <a href={`mailto:${site.email}`} className="contact-card tint-2"><b>Email</b><span>{site.email}</span></a>}
              {site.hoursDisplay && <div className="contact-card tint-3"><b>Hours</b><span>{site.hoursDisplay}</span></div>}
            </div>

            <p className="side-head">Areas We Serve</p>
            <div className="mini-pills">{areas.map((a) => <Link key={a.slug} href={areaPath(a.slug)}>{a.city}</Link>)}</div>
          </div>
          <div id="estimate">
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  );
}
