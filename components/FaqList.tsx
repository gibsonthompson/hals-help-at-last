import type { Faq } from '@/lib/content';

// Answers are rendered in the HTML (open by default for crawlers via <details open>),
// so the full text is always in the page source, never hidden behind JavaScript.
export default function FaqList({ faqs, heading = 'Frequently Asked Questions' }: { faqs: Faq[]; heading?: string }) {
  const id = heading.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <section className="section" aria-labelledby={id}>
      <div className="wrap narrow">
        <h2 id={id}>{heading}</h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q} open>
              <summary><h3>{f.q}</h3></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
