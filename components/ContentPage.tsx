import Link from 'next/link';
import type { Faq, Section } from '@/lib/content';
import { site, telHref, callLabel } from '@/lib/site';
import FaqList from './FaqList';
import CtaBand from './CtaBand';

type Props = {
  title: string;
  answer: string;
  sections: Section[];
  faqs?: Faq[];
  crumb: string;
  eyebrow?: string;
};

// Shared layout for service and info pages. Structure is built for AI extraction:
// one H1, a direct answer paragraph right under it, then H2 sections with lists, then FAQs.
export default function ContentPage({ title, answer, sections, faqs, crumb, eyebrow }: Props) {
  return (
    <>
      <section className="page-hero">
        <div className="wrap narrow">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden>/</span> <span>{crumb}</span>
          </nav>
          {eyebrow && <span className="pill pill-green">{eyebrow}</span>}
          <h1>{title}</h1>
          <p className="answer">{answer}</p>
          <div className="hero-actions">
            <a href={telHref} className="btn btn-primary">{callLabel}</a>
            <Link href="/mold-testing" className="btn btn-ghost">Book The ${site.moldTest.price} Mold Test</Link>
          </div>
          <p className="updated">Last updated <time dateTime={site.updated}>{site.updated}</time></p>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow sections">
          {sections.map((s, i) => (
            <article key={s.heading} className={`block tint-${i % 3}`}>
              <h2>{s.heading}</h2>
              {s.body.map((p) => <p key={p}>{p}</p>)}
              {s.list && (
                <ul className={`checks ${s.list.length % 2 === 0 ? 'two-col' : ''}`}>
                  {s.list.map((li) => <li key={li}>{li}</li>)}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {faqs && faqs.length > 0 && <FaqList faqs={faqs} />}
      <CtaBand />
    </>
  );
}
