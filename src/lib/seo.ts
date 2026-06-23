import type { Metadata } from 'next';
import { site, SITE_URL } from './site';

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
}

/** Her sayfa için tutarlı, benzersiz metadata üretir (canonical, OG, Twitter dahil). */
export function pageMetadata({
  title,
  description,
  path,
  image = '/og-image.jpg',
  keywords,
}: PageSeoOptions): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle =
    path === '/' ? title : `${title} | ${site.shortName}`;

  return {
    // absolute: kök layout'taki "%s | Topcu Mobilya" şablonunun
    // başlığı tekrar eklemesini engeller (çift markalama olmaz).
    title: { absolute: fullTitle },
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'website',
      locale: 'tr_TR',
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: site.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
