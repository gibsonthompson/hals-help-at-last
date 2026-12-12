import Image from 'next/image';
import Link from 'next/link';
import { telHref, hasPhone, site } from '@/lib/site';
import { img } from '@/lib/images';

type Crumb = { name: string; path: string };

export default function PageHero({
  title,
  answer,
  image,
  imageAlt,
  crumbs,
  eyebrow,
  fallback,
  ctaLabel = 'Get A Free Estimate',
  ctaHref = '/contact#estimate',
}: {
  title: string;
  answer: string;
  image: string;
  imageAlt: string;
  crumbs: Crumb[];
  eyebrow?: string;
  fallback?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="photo-hero">
      <Image src={img(image, fallback)} alt={imageAlt} fill priority sizes="100vw" className="photo-hero-img" />
      <div className="photo-hero-shade" />
      <div className="wrap photo-hero-inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map((c, i) => (
            <span key={c.path}>
              <span aria-hidden> / </span>
              {i === crumbs.length - 1 ? <span>{c.name}</span> : <Link href={c.path}>{c.name}</Link>}
            </span>
          ))}
        </nav>
        {eyebrow && <span className="pill pill-light">{eyebrow}</span>}
        <h1>{title}</h1>
        <p className="answer">{answer}</p>
        <div className="hero-actions">
          <Link href={ctaHref} className="btn btn-green">{ctaLabel}</Link>
          {hasPhone && <a href={telHref} className="btn btn-outline-white">Call {site.phoneDisplay}</a>}
        </div>
        <p className="updated">Updated <time dateTime={site.updated}>{site.updated}</time></p>
      </div>
    </section>
  );
}
