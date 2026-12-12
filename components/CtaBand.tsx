import Link from 'next/link';
import { site, telHref, smsHref, hasPhone } from '@/lib/site';

export default function CtaBand({
  title = 'Need Water Damage Or Mold Help In Metro Atlanta?',
  ctaLabel = 'Get A Free Estimate',
  ctaHref = '/contact#estimate',
}: {
  title?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="cta-band">
      <div className="wrap cta-row">
        <div>
          <h2>{title}</h2>
          <p>Open 24/7 for emergencies. Free estimates on water damage and mold removal across {site.region}.</p>
        </div>
        <div className="cta-actions">
          <Link href={ctaHref} className="btn btn-white">{ctaLabel}</Link>
          {hasPhone && <a href={telHref} className="btn btn-outline-white">Call {site.phoneDisplay}</a>}
          {hasPhone && <a href={smsHref} className="btn btn-outline-white">Text Us</a>}
        </div>
      </div>
    </section>
  );
}
