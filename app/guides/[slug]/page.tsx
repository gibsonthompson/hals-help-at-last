import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { site } from '@/lib/site';
import { guides, getGuide, guidePath, guideImageName } from '@/lib/guides';
import { getService } from '@/lib/services';
import { graph, webPageSchema, articleSchema, breadcrumbSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import ServiceCard from '@/components/ServiceCard';
import LeadForm from '@/components/LeadForm';
import { img } from '@/lib/images';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  const path = guidePath(g.slug);
  const title = `${g.title} | ${site.name}`;
  return { title, description: g.description, alternates: { canonical: path }, openGraph: { title, description: g.description, url: path, type: 'article', images: [img(guideImageName(g), g.image)] } };
}

export default async function Page({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const path = guidePath(g.slug);
  const related = g.related.map(getService).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const others = guides.filter((x) => x.slug !== g.slug).slice(0, 4);
  const isTest = g.related[0] === 'mold-testing';
  const cta = isTest ? 'Schedule A Mold Test' : 'Get A Free Estimate';

  return (
    <>
      <JsonLd data={graph(webPageSchema(path, g.title, g.description, 'WebPage', img(guideImageName(g), g.image)), articleSchema(path, g.title, g.description, img(guideImageName(g), g.image)), breadcrumbSchema([{ name: 'Guides', path: '/guides' }, { name: g.title, path }]))} />
      <PageHero title={g.title} answer={g.answer} image={guideImageName(g)} fallback={g.image} imageAlt={g.imageAlt} eyebrow="Homeowner Guide" crumbs={[{ name: 'Guides', path: '/guides' }, { name: g.title, path }]} ctaLabel={cta} ctaHref="#estimate" />

      <section className="section">
        <div className="wrap content-grid">
          <article className="content-main">
            <div className="answer-box">
              <p className="answer-label">Short Answer</p>
              <p>{g.answer}</p>
            </div>
            {g.sections.map((s, i) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((p) => <p key={p}>{p}</p>)}
                {s.list && <ul className={`pill-list ${i % 2 ? 'pill-list-green' : ''}`}>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              </section>
            ))}
            <p className="byline">Written by the team at {site.name}, helping {site.region} homeowners with water damage and mold since {site.foundingYear}. Updated {site.updated}.</p>
          </article>
          <aside className="content-side">
            <div id="estimate" className="sticky-side">
              <LeadForm defaultService={isTest ? 'Mold Testing' : ''} />
              <div className="side-areas">
                <p className="side-head">More Guides</p>
                <ul className="side-links">{others.map((o) => <li key={o.slug}><Link href={guidePath(o.slug)}>{o.title}</Link></li>)}</ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <h2 className="center">{site.region} Services Related To This Guide</h2>
          <div className="grid-3">{related.map((r) => <ServiceCard key={r.slug} s={r} />)}</div>
        </div>
      </section>
      <CtaBand ctaLabel={cta} ctaHref={isTest ? '/contact?service=mold-test#estimate' : '/contact#estimate'} />
    </>
  );
}
