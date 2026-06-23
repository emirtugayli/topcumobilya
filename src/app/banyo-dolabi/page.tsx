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

const content = serviceContent['banyo-dolabi'];
const faqs = serviceFaqs['banyo-dolabi'];

export const metadata: Metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: '/banyo-dolabi',
  image: `${content.images[0].src}`,
  keywords: content.keywords,
});

export default function BanyoDolabiPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: content.h1,
          description: content.metaDescription,
          url: `${SITE_URL}/banyo-dolabi`,
          image: `${SITE_URL}${content.images[0].src}`,
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        title={content.h1}
        subtitle={content.heroSubtitle}
        crumbs={[{ name: 'Banyo Dolabı', href: '/banyo-dolabi' }]}
      />
      <ServiceArticle content={content} />
      <FaqSection faqs={faqs} background="wood" />
      <CtaBand
        title="Banyonuz İçin Özel Ölçü Çözüm"
        text="Suya dayanıklı, ölçüye özel banyo dolabı için ücretsiz keşif alın."
      />
    </>
  );
}
