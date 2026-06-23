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

const content = serviceContent['mutfak-dolabi'];
const faqs = serviceFaqs['mutfak-dolabi'];

export const metadata: Metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: '/mutfak-dolabi',
  image: `${content.images[0].src}`,
  keywords: content.keywords,
});

export default function MutfakDolabiPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: content.h1,
          description: content.metaDescription,
          url: `${SITE_URL}/mutfak-dolabi`,
          image: `${SITE_URL}${content.images[0].src}`,
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        title={content.h1}
        subtitle={content.heroSubtitle}
        crumbs={[{ name: 'Mutfak Dolabı', href: '/mutfak-dolabi' }]}
      />
      <ServiceArticle content={content} />
      <FaqSection faqs={faqs} background="wood" />
      <CtaBand
        title="Mutfağınız İçin Ücretsiz Keşif"
        text="Avcılar ve çevresinde özel ölçü mutfak dolabı için hemen teklif alın."
      />
    </>
  );
}
