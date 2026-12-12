import type { Metadata, Viewport } from 'next';
import './globals.css';
import { site, shareImage } from '@/lib/site';
import { businessSchema, websiteSchema, graph } from '@/lib/schema';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import MobileCallBar from '@/components/MobileCallBar';
import OfferPopup from '@/components/OfferPopup';
import Tracker from '@/components/Tracker';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Water Damage Restoration And Mold Remediation In ${site.region}`, template: '%s' },
  description: `${site.name} provides water damage restoration, mold testing and mold remediation across ${site.region}. Serving homeowners since ${site.foundingYear}.`,
  applicationName: site.name,
  alternates: { canonical: '/', types: { 'text/plain': '/llms.txt' } },
  openGraph: { type: 'website', siteName: site.name, locale: 'en_US', url: '/', images: [shareImage] },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
  formatDetection: { telephone: true },
  other: { 'geo.region': 'US-GA', 'geo.placename': 'Atlanta' },
};

export const viewport: Viewport = { themeColor: '#1f5fa8', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <body>
        <JsonLd data={graph(businessSchema(), websiteSchema())} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCallBar />
        <OfferPopup />
        <Tracker />
      </body>
    </html>
  );
}
