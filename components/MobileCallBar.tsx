import Link from 'next/link';
import { hasPhone, telHref, smsHref } from '@/lib/site';

// Fixed bottom bar on phones: one tap to call, text or get a quote.
export default function MobileCallBar() {
  return (
    <div className={`mobile-bar ${hasPhone ? 'three' : 'one'}`}>
      {hasPhone && <a href={telHref} className="mb-call">Call</a>}
      {hasPhone && <a href={smsHref} className="mb-text">Text</a>}
      <Link href="/contact#estimate" className="mb-quote">Free Estimate</Link>
    </div>
  );
}
