import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: `Privacy Policy | ${site.name}`, description: `Privacy policy for ${site.name}.`, alternates: { canonical: '/privacy-policy' } };

export default function Page() {
  return (
    <section className="section">
      <div className="wrap narrow legal">
        <nav className="crumbs dark" aria-label="Breadcrumb"><Link href="/">Home</Link> / <span>Privacy Policy</span></nav>
        <h1>Privacy Policy</h1>
        <p>Last updated {site.updated}</p>
        <h2>What We Collect</h2>
        <p>When you request an estimate, we collect the information you enter: your name, phone number, ZIP code, the service you need and any notes. We do not sell or rent this information.</p>
        <h2>How We Use It</h2>
        <p>We use your information only to respond to your request, schedule service and communicate with you about your job. By submitting the form, you agree that we may call or text you about your request. Message and data rates may apply, and you can reply STOP to opt out of texts at any time.</p>
        <h2>Cookies And Analytics</h2>
        <p>This site may use basic analytics to understand how visitors use it. Your browser also stores a small note so our one-time offer popup is not shown again.</p>
        <h2>Contact</h2>
        <p>Questions about this policy can be sent through our <Link href="/contact">contact page</Link>.</p>
      </div>
    </section>
  );
}
