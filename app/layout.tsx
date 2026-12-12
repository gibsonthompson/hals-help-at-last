import type { Metadata, Viewport } from 'next';
import './globals.css';
import { site } from '@/lib/site';
import { businessSchema, websiteSchema, moldTestOfferSchema, graph } from '@/lib/schema';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | $${site.moldTest.price} Mold Testing, Mold Remediation And Water Damage`, template: `%s` },
  description: `${site.name}: flat-rate $${site.moldTest.price} mold testing, mold remediation and water damage restoration since ${site.foundingYear}.`,
  applicationName: site.name,
  alternates: { canonical: '/', types: { 'text/plain': '/llms.txt' } },
  openGraph: { type: 'website', siteName: site.name, locale: 'en_US', url: '/' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = { themeColor: '#1f5fa8', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <body>
        <JsonLd data={graph(businessSchema(), websiteSchema(), moldTestOfferSchema())} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
