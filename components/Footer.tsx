import Link from 'next/link';
import { site, hasPhone, telHref } from '@/lib/site';
import { waterServices, moldServices, servicePath } from '@/lib/services';
import { areas, areaPath } from '@/lib/areas';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">
            <img src="/logo-mark.png" alt="" width={30} height={34} /> {site.name}
          </p>
          <p>Water damage restoration, mold testing and mold remediation for {site.region} homes since {site.foundingYear}.</p>
          <address>
            {hasPhone && <><a href={telHref}>{site.phoneDisplay}</a><br /></>}
            {site.email && <><a href={`mailto:${site.email}`}>{site.email}</a><br /></>}
            {site.hoursDisplay && <>{site.hoursDisplay}<br /></>}
            Serving {site.counties.join(', ')}
          </address>
          <Link href="/contact#estimate" className="btn btn-green btn-sm footer-cta">Get A Free Estimate</Link>
        </div>
        <div>
          <p className="footer-head">Water Damage</p>
          <ul>{waterServices.map((s) => <li key={s.slug}><Link href={servicePath(s.slug)}>{s.name}</Link></li>)}</ul>
        </div>
        <div>
          <p className="footer-head">Mold</p>
          <ul>{moldServices.map((s) => <li key={s.slug}><Link href={servicePath(s.slug)}>{s.name}</Link></li>)}</ul>
        </div>
        <div>
          <p className="footer-head">Service Areas</p>
          <ul className="two-col-list">{areas.map((a) => <li key={a.slug}><Link href={areaPath(a.slug)}>{a.city}</Link></li>)}</ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <span className="footer-links">
          <Link href="/about">About</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
        </span>
      </div>
    </footer>
  );
}
