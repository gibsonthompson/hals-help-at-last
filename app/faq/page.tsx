import type { Metadata } from 'next';
import { site, shareImage } from '@/lib/site';
import { generalFaqs, allServiceFaqs } from '@/lib/faqs';
import { waterServices, moldServices } from '@/lib/services';
import { graph, webPageSchema, faqSchema, breadcrumbSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import CtaBand from '@/components/CtaBand';

const path = '/faq';
const title = `Water Damage And Mold FAQ | ${site.name}`;
const description = `Answers about water damage restoration, drying, insurance, mold testing, mold remediation and black mold from ${site.name} in ${site.region}.`;

export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, images: [shareImage] } };

export default function Page() {
  const water = waterServices.flatMap((s) => s.faqs);
  const mold = moldServices.flatMap((s) => s.faqs);
  return (
    <>
      <JsonLd data={graph(webPageSchema(path, title, description, 'FAQPage'), faqSchema([...generalFaqs, ...allServiceFaqs], path), breadcrumbSchema([{ name: 'FAQ', path }]))} />
      <PageHero
        title="Frequently Asked Questions"
        answer={`Straight answers about water damage and mold from ${site.name}, serving ${site.region} since ${site.foundingYear}.`}
        image="faq-hero"
        fallback="technician-checking-baseboard-moisture"
        imageAlt="Technician checking for moisture"
        crumbs={[{ name: 'FAQ', path }]}
      />
      <FaqList faqs={generalFaqs} heading="General Questions" />
      <FaqList faqs={water} heading="Water Damage Questions" alt />
      <FaqList faqs={mold} heading="Mold Questions" />
      <CtaBand />
    </>
  );
}
