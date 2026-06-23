import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ServiceArticle from '@/components/ServiceArticle';
import FaqSection from '@/components/sections/FaqSection';
import CtaBand from '@/components/sections/CtaBand';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { serviceSchema, faqSchema } from '@/lib/schema';
import { serviceContent } from '@/data/serviceContent';
import { serviceFaqs } from '@/data/faqs';
import { SITE_URL } from '@/lib/site';

const content = serviceContent['anahtar-teslim-tadilat'];
const faqs = serviceFaqs['anahtar-teslim-tadilat'];

export const metadata: Metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: '/anahtar-teslim-tadilat',
  image: `${content.images[0].src}`,
  keywords: content.keywords,
});

export default function TadilatPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: content.h1,
          description: content.metaDescription,
          url: `${SITE_URL}/anahtar-teslim-tadilat`,
          image: `${SITE_URL}${content.images[0].src}`,
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        title={content.h1}
        subtitle={content.heroSubtitle}
        crumbs={[
          { name: 'Anahtar Teslim Tadilat', href: '/anahtar-teslim-tadilat' },
        ]}
      />
      <ServiceArticle content={content} />
      <FaqSection faqs={faqs} background="wood" />
      <CtaBand
        title="Tadilatınızı Tek Elden Teslim Edin"
        text="A’dan Z’ye anahtar teslim tadilat için ücretsiz keşif ve net teklif alın."
      />
    </>
  );
}
