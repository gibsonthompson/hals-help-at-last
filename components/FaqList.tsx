import type { Faq } from '@/lib/faqs';

// Answers are rendered in the HTML and open by default, so the full text is in the page source.
export default function FaqList({ faqs, heading = 'Water Damage And Mold Questions', alt = false }: { faqs: Faq[]; heading?: string; alt?: boolean }) {
  const id = heading.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <section className={`section ${alt ? 'alt' : ''}`} aria-labelledby={id}>
      <div className="wrap narrow">
        <h2 id={id} className="center">{heading}</h2>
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
