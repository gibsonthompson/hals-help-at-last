import Link from 'next/link';
import type { Metadata } from 'next';
import { site, hasPhone, telHref, smsHref } from '@/lib/site';
import { areas, areaPath } from '@/lib/areas';
import { graph, webPageSchema, breadcrumbSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import LeadForm from '@/components/LeadForm';

const path = '/contact';
const title = `Contact ${site.name} | Water Damage And Mold Quotes In ${site.region}`;
const description = `Request a quote for water damage restoration, mold testing or mold remediation anywhere in ${site.region}.`;

export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path } };

export default function Page() {
  return (
    <>
      <JsonLd data={graph(webPageSchema(path, title, description, 'ContactPage'), breadcrumbSchema([{ name: 'Contact', path }]))} />
      <section className="contact-hero">
        <div className="wrap contact-grid">
          <div>
            <nav className="crumbs dark" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden>/</span> <span>Contact</span></nav>
            <h1>Get A Quote From {site.name}</h1>
            <p className="answer dark">Tell us what is happening and where. We serve all of {site.region} and will get back to you with next steps and a price.</p>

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
