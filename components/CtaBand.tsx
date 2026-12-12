import Link from 'next/link';
import { site, telHref, smsHref, callLabel, hasPhone } from '@/lib/site';

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="wrap cta-row">
        <div>
          <h2>Not Sure If It’s Mold? Find Out For ${site.moldTest.price}.</h2>
          <p>Flat price, quoted up front. Inspection, moisture readings and lab-analyzed samples included.</p>
        </div>
        <div className="cta-actions">
          <a href={telHref} className="btn btn-white">{callLabel}</a>
          {hasPhone ? (
            <a href={smsHref} className="btn btn-outline-white">Text Us</a>
          ) : (
            <Link href="/mold-testing" className="btn btn-outline-white">See What’s Included</Link>
          )}
        </div>
      </div>
    </section>
  );
}
