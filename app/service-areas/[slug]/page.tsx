import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { site } from '@/lib/site';
import { areas, getArea, areaPath, areaImageName } from '@/lib/areas';
import { waterServices, moldServices } from '@/lib/services';
import type { Faq } from '@/lib/faqs';
import { graph, webPageSchema, serviceSchema, faqSchema, breadcrumbSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import CtaBand from '@/components/CtaBand';
import ServiceCard from '@/components/ServiceCard';
import LeadForm from '@/components/LeadForm';
import { img } from '@/lib/images';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}
export const dynamicParams = false;

const meta = (city: string) => ({
  title: `Water Damage Restoration And Mold Removal In ${city}, ${site.state} | ${site.name}`,
  description: `${site.name} provides water damage restoration, mold testing and mold remediation in ${city}, Georgia. Serving ${city} homeowners since ${site.foundingYear}.`,
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArea((await params).slug);
  if (!a) return {};
  const m = meta(a.city);
  const path = areaPath(a.slug);
  return { ...m, alternates: { canonical: path }, openGraph: { ...m, url: path, images: [img(areaImageName(a), a.image)] } };
}

export default async function Page({ params }: Props) {
  const a = getArea((await params).slug);
  if (!a) notFound();
  const path = areaPath(a.slug);
  const m = meta(a.city);
  const nearby = areas.filter((x) => x.slug !== a.slug && x.county === a.county).concat(areas.filter((x) => x.slug !== a.slug && x.county !== a.county)).slice(0, 6);
  const answer = `${site.name} provides water damage restoration, mold testing and mold remediation for homes in ${a.city}, Georgia, in ${a.county}. We dry out leaks, burst pipes and flooded basements, test for and remove mold, and fix the moisture behind it. Serving ${a.city} and the rest of ${site.region} since ${site.foundingYear}.`;

  const faqs: Faq[] = [
    { q: `Do you provide water damage restoration in ${a.city}, GA?`, a: `Yes. ${site.name} handles water removal, structural drying, burst pipe cleanup, basement and ceiling water damage throughout ${a.city} and ${a.county}.` },
    { q: `Do you do mold testing and mold removal in ${a.city}?`, a: `Yes. We provide mold testing, mold inspection and mold remediation in ${a.city}, including black mold, crawl space mold and attic mold.` },
    { q: `What water and mold problems are common in ${a.city} homes?`, a: `The issues we see most in ${a.city} are: ${a.commonIssues.join('; ').toLowerCase()}.` },
  ];

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema(path, m.title, m.description, 'WebPage', img(areaImageName(a), a.image)),
          serviceSchema(path, 'Water Damage Restoration And Mold Remediation', answer, a.city),
          faqSchema(faqs, path),
          breadcrumbSchema([{ name: 'Service Areas', path: '/service-areas' }, { name: a.city, path }]),
        )}
      />
      <PageHero
        title={`Water Damage And Mold Services In ${a.city}, ${site.state}`}
        answer={answer}
        image={areaImageName(a)}
        fallback={a.image}
        imageAlt={`Home in ${a.city}, Georgia`}
        eyebrow={a.county}
        crumbs={[{ name: 'Service Areas', path: '/service-areas' }, { name: a.city, path }]}
        ctaHref="#estimate"
      />

      <section className="section">
        <div className="wrap content-grid">
          <div className="content-main">
            <h2>Water Damage And Mold In {a.city} Homes</h2>
            {a.local.map((p) => <p key={p}>{p}</p>)}

            <div className="block tint-0">
              <h2>Common Issues We See In {a.city}</h2>
              <ul className="pill-list">{a.commonIssues.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>

            <div className="block tint-1">
              <h2>{a.city} Neighborhoods We Serve</h2>
              <ul className="pill-list pill-list-green">{a.neighborhoods.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <aside className="content-side">
            <div id="estimate" className="sticky-side">
              <LeadForm title={`Free Estimate In ${a.city}`} />
            </div>
          </aside>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="section-head"><span className="pill pill-blue">Water Damage</span><h2>Water Damage Services In {a.city}</h2></div>
          <div className="grid-3">{waterServices.map((s) => <ServiceCard key={s.slug} s={s} cityName={a.city} />)}</div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head"><span className="pill pill-green">Mold</span><h2>Mold Services In {a.city}</h2></div>
          <div className="grid-3">{moldServices.map((s) => <ServiceCard key={s.slug} s={s} cityName={a.city} />)}</div>
        </div>
      </section>

      <FaqList faqs={faqs} heading={`${a.city} Questions`} alt />

      <section className="section">
        <div className="wrap">
          <h2 className="center">Water Damage And Mold Services Near {a.city}</h2>
          <div className="area-pills dark">
            {nearby.map((n) => <Link key={n.slug} href={areaPath(n.slug)} className="area-pill">{n.city}</Link>)}
          </div>
        </div>
      </section>
      <CtaBand title={`Need Water Damage Or Mold Help In ${a.city}, GA?`} />
    </>
  );
}
