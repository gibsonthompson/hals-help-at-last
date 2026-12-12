import Link from 'next/link';
import { site, nav, hasPhone, telHref } from '@/lib/site';

export default function Footer() {
  const a = site.address;
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">{site.name}</p>
          <p>{site.tagline}.</p>
          <p>Flat-rate ${site.moldTest.price} mold testing.</p>
        </div>
        <div>
          <p className="footer-head">Services</p>
          <ul>
            {nav.slice(0, 3).map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-head">Company</p>
          <ul>
            {nav.slice(3).map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-head">Contact</p>
          <address>
            {hasPhone && <><a href={telHref}>{site.phoneDisplay}</a><br /></>}
            {site.email && <><a href={`mailto:${site.email}`}>{site.email}</a><br /></>}
            {a.city && <>{a.street && <>{a.street}<br /></>}{a.city}, {a.region} {a.postalCode}<br /></>}
            {site.hoursDisplay && <>{site.hoursDisplay}<br /></>}
            <Link href="/contact">Book A Mold Test</Link>
          </address>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} {site.name}. Serving homeowners since {site.foundingYear}.</span>
        <span>Last updated {site.updated}</span>
      </div>
    </footer>
  );
}
