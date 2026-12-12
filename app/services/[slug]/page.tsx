import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { site, shareImage } from '@/lib/site';
import { services, getService, servicePath } from '@/lib/services';
import { areas, areaPath } from '@/lib/areas';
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
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  const path = servicePath(s.slug);
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: path },
    openGraph: { title: s.metaTitle, description: s.metaDescription, url: path, images: [shareImage] },
  };
}

export default async function Page({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const path = servicePath(s.slug);
  const related = s.related.map(getService).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const isTest = s.slug === 'mold-testing' || s.slug === 'mold-inspection';
  const formService = s.category === 'water' ? 'Water Damage' : isTest ? 'Mold Testing' : 'Mold Removal';
  const cta = isTest ? (s.slug === 'mold-inspection' ? 'Schedule A Mold Inspection' : 'Schedule A Mold Test') : 'Get A Free Estimate';

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema(path, s.metaTitle, s.metaDescription, 'WebPage', img(s.image)),
          serviceSchema(path, s.name, s.answer),
          faqSchema(s.faqs, path),
          breadcrumbSchema([{ name: 'Services', path: '/services' }, { name: s.name, path }]),
        )}
      />
      <PageHero
        title={`${s.name} In ${site.region}`}
        answer={s.answer}
        image={s.image}
        imageAlt={s.imageAlt}
        eyebrow={s.category === 'water' ? 'Water Damage' : 'Mold'}
        crumbs={[{ name: 'Services', path: '/services' }, { name: s.name, path }]}
        ctaLabel={cta}
        ctaHref="#estimate"
      />

      <section className="section">
        <div className="wrap content-grid">
          <div className="content-main">
            <h2>About {s.name}</h2>
            {s.intro.map((p) => <p key={p}>{p}</p>)}

            <div className={`block tint-${s.category === 'water' ? 0 : 1}`}>
              <h2>{s.signsTitle}</h2>
              <ul className="pill-list">{s.signs.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>

            <h2>Our {s.name} Process</h2>
            <ol className="process-list">
              {s.steps.map((st, i) => (
                <li key={st.t}>
                  <span className="step-num">{i + 1}</span>
                  <div><h3>{st.t}</h3><p>{st.d}</p></div>
                </li>
              ))}
            </ol>

            <div className="detail-split">
              <div className="detail-img">
                <Image src={img(s.image)} alt={s.imageAlt} fill sizes="(max-width: 860px) 100vw, 30vw" />
              </div>
              <div>
                <h2>{s.detailTitle}</h2>
                {s.detail.map((p) => <p key={p}>{p}</p>)}
              </div>
            </div>
          </div>

          <aside className="content-side">
            <div id="estimate" className="sticky-side">
              <LeadForm defaultService={formService} title={`Free ${s.name} Estimate`} testTitle={isTest ? cta : undefined} />
              <div className="side-areas">
                <p className="side-head">{s.name} Near You</p>
                <div className="mini-pills">
                  {areas.map((a) => <Link key={a.slug} href={areaPath(a.slug)}>{a.city}</Link>)}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <FaqList faqs={s.faqs} heading={`${s.name} Questions`} alt />

      <section className="section">
        <div className="wrap">
          <h2 className="center">Related Water Damage And Mold Services In {site.region}</h2>
          <div className="grid-3">{related.map((r) => <ServiceCard key={r.slug} s={r} />)}</div>
        </div>
      </section>
      <CtaBand ctaLabel={cta} ctaHref={isTest ? '/contact?service=mold-test#estimate' : '/contact#estimate'} />
    </>
  );
}
