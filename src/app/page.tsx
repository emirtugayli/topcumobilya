import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import TrustBar from '@/components/sections/TrustBar';
import ServicesSection from '@/components/sections/ServicesSection';
import AboutPreview from '@/components/sections/AboutPreview';
import WhyUs from '@/components/sections/WhyUs';
import GallerySection from '@/components/sections/GallerySection';
import ProcessSection from '@/components/sections/ProcessSection';
import ServiceAreas from '@/components/sections/ServiceAreas';
import Testimonials from '@/components/sections/Testimonials';
import FaqSection from '@/components/sections/FaqSection';
import CtaBand from '@/components/sections/CtaBand';
import ContactSection from '@/components/sections/ContactSection';
import JsonLd from '@/components/JsonLd';
import { faqSchema, serviceSchema } from '@/lib/schema';
import { homeFaqs } from '@/data/faqs';
import { services } from '@/data/services';
import { pageMetadata } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title:
    'Topcu Mobilya İmalat | Avcılar Mobilyacı, Mutfak Dolabı & Anahtar Teslim Tadilat',
  description:
    '2005’ten beri Avcılar’da özel ölçü mutfak dolabı, banyo dolabı, oda kapısı imalatı ve anahtar teslim tadilat. Ücretsiz keşif. Beylikdüzü, Esenyurt ve İstanbul geneli hizmet.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      {/* Ana sayfa hizmet & SSS yapısal verileri */}
      {services.map((s) => (
        <JsonLd
          key={s.slug}
          data={serviceSchema({
            name: s.title,
            description: s.excerpt,
            url: `${SITE_URL}${s.href}`,
            image: `${SITE_URL}${s.image}`,
          })}
        />
      ))}
      <JsonLd data={faqSchema(homeFaqs)} />

      <Hero />
      <TrustBar />
      <ServicesSection />
      <AboutPreview />
      <WhyUs />
      <GallerySection />
      <ProcessSection />
      <ServiceAreas />
      <Testimonials />
      <FaqSection faqs={homeFaqs} />
      <CtaBand />
      <ContactSection />
    </>
  );
}
