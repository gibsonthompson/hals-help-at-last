import Link from 'next/link';
import { site, telHref, callLabel, hasPhone } from '@/lib/site';
import { waterServices, moldServices, servicePath } from '@/lib/services';

const links = [
  { href: '/service-areas', label: 'Service Areas' },
  { href: '/guides', label: 'Guides' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          <img src="/logo-mark.png" alt="" width={42} height={48} />
          <span>
            <span className="brand-name"><b className="brand-blue">Hal&apos;s</b> <b className="brand-green">Help At Last</b></span>
            <small>Open 24/7 · Water Damage And Mold Since {site.foundingYear}</small>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Main">
          <div className="has-menu">
            <Link href="/services" className="menu-trigger">Services</Link>
            <div className="mega">
              <div>
                <p className="mega-head mega-blue">Water Damage</p>
                {waterServices.map((s) => <Link key={s.slug} href={servicePath(s.slug)}>{s.name}</Link>)}
              </div>
              <div>
                <p className="mega-head mega-green">Mold</p>
                {moldServices.map((s) => <Link key={s.slug} href={servicePath(s.slug)}>{s.name}</Link>)}
              </div>
            </div>
          </div>
          {links.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>

        <a href={telHref} className="btn btn-primary btn-sm header-call">{hasPhone ? `Call 24/7: ${site.phoneDisplay}` : callLabel}</a>

        {/* No-JavaScript mobile menu */}
        <details className="nav-mobile">
          <summary aria-label="Menu">Menu</summary>
          <nav aria-label="Mobile">
            <p className="mega-head mega-blue">Water Damage</p>
            {waterServices.map((s) => <Link key={s.slug} href={servicePath(s.slug)}>{s.name}</Link>)}
            <p className="mega-head mega-green">Mold</p>
            {moldServices.map((s) => <Link key={s.slug} href={servicePath(s.slug)}>{s.name}</Link>)}
            <p className="mega-head">Company</p>
            {links.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          </nav>
        </details>
      </div>
    </header>
  );
}
