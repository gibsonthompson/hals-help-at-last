import type { Metadata } from 'next';
import { moldTesting as p } from '@/lib/content';
import { graph, webPageSchema, serviceSchema, faqSchema, breadcrumbSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import ContentPage from '@/components/ContentPage';

export const metadata: Metadata = {
  title: p.metaTitle,
  description: p.description,
  alternates: { canonical: p.path },
  openGraph: { title: p.metaTitle, description: p.description, url: p.path },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema(p.path, p.metaTitle, p.description),
          serviceSchema(p.path, 'Mold Testing', p.answer, true),
          faqSchema(p.faqs, p.path),
          breadcrumbSchema([{ name: p.title, path: p.path }]),
        )}
      />
      <ContentPage title={p.title} answer={p.answer} sections={p.sections} faqs={p.faqs} crumb={p.title} eyebrow="Main Offer" />
    </>
  );
}
