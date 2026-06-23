import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ContactSection from '@/components/sections/ContactSection';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'İletişim',
  description:
    'Topcu Mobilya İmalat iletişim: Üniversite Mahallesi Kanarya Sokak No: 28/A Avcılar / İstanbul. Telefon 0532 693 06 97. Ücretsiz keşif ve fiyat teklifi.',
  path: '/iletisim',
  keywords: [
    'Topcu Mobilya iletişim',
    'Avcılar mobilyacı telefon',
    'Avcılar mobilya atölyesi',
  ],
});

export default function IletisimPage() {
  return (
    <>
      <PageHero
        title="İletişim"
        subtitle={`${site.name} — ${site.address.full}. Ücretsiz keşif ve fiyat teklifi için bize ulaşın.`}
        crumbs={[{ name: 'İletişim', href: '/iletisim' }]}
      />
      <ContactSection showHeading={false} />
    </>
  );
}
