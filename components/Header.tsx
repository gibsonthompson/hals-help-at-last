import Link from 'next/link';
import { site, nav, telHref, callLabel } from '@/lib/site';

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          <img src="/logo-mark.png" alt="" width={40} height={46} />
          <span>
            <b className="brand-blue">Hal&apos;s</b> <b className="brand-green">Help At Last</b>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </nav>

        <a href={telHref} className="btn btn-primary btn-sm header-call">{callLabel}</a>

        {/* No-JavaScript mobile menu: works for every visitor and every crawler */}
        <details className="nav-mobile">
          <summary aria-label="Menu">Menu</summary>
          <nav aria-label="Mobile">
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>{n.label}</Link>
            ))}
            <a href={telHref} className="btn btn-primary">{callLabel}</a>
          </nav>
        </details>
      </div>
      <a href="/mold-testing" className="offer-bar">
        Find Out If You Have Mold For Just <b>${site.moldTest.price}</b>. Book Your Mold Test
      </a>
    </header>
  );
}
