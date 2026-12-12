import Link from 'next/link';
import { site, telHref, smsHref, hasPhone } from '@/lib/site';

export default function CtaBand({ title = 'Water Or Mold Problem? Get Straight Answers.' }: { title?: string }) {
  return (
    <section className="cta-band">
      <div className="wrap cta-row">
        <div>
          <h2>{title}</h2>
          <p>Serving {site.region} homeowners since {site.foundingYear}. Written quotes before any work starts.</p>
        </div>
        <div className="cta-actions">
          <Link href="/contact#estimate" className="btn btn-white">Get A Quote</Link>
          {hasPhone && <a href={telHref} className="btn btn-outline-white">Call {site.phoneDisplay}</a>}
          {hasPhone && <a href={smsHref} className="btn btn-outline-white">Text Us</a>}
        </div>
      </div>
    </section>
  );
}
