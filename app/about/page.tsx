import type { Metadata } from 'next';
import { about as p } from '@/lib/content';
import { graph, breadcrumbSchema, webPageSchema } from '@/lib/schema';
import { site } from '@/lib/site';
import JsonLd from '@/components/JsonLd';
import ContentPage from '@/components/ContentPage';

export const metadata: Metadata = {
  title: p.metaTitle,
  description: p.description,
  alternates: { canonical: p.path },
  openGraph: { title: p.metaTitle, description: p.description, url: p.path },
};

export default function Page() {
  const page = { ...webPageSchema(p.path, p.metaTitle, p.description), '@type': 'AboutPage', mainEntity: { '@id': `${site.url}/#business` } };
  return (
    <>
      <JsonLd data={graph(page, breadcrumbSchema([{ name: 'About', path: p.path }]))} />
      <ContentPage title={p.title} answer={p.answer} sections={p.sections} crumb="About" />
    </>
  );
}
