import { site, SITE_URL } from './site';
import { reviewSummary } from '@/data/testimonials';
import type { FAQ } from '@/data/faqs';

/**
 * Google için yapısal veri (JSON-LD) üreticileri.
 * Schema.org tiplerine uygun, LocalBusiness / FAQ / Breadcrumb desteği.
 */

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness', 'GeneralContractor'],
    '@id': `${SITE_URL}/#business`,
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: SITE_URL,
    telephone: site.phoneIntl,
    email: site.email,
    image: `${SITE_URL}/logo.png`,
    logo: `${SITE_URL}/logo.png`,
    foundingDate: String(site.foundingYear),
    founder: {
      '@type': 'Person',
      name: site.founder,
    },
    priceRange: '₺₺',
    currenciesAccepted: 'TRY',
    paymentAccepted: 'Nakit, Kredi Kartı, Havale',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.district,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    hasMap: `https://www.google.com/maps?q=${encodeURIComponent(site.address.full)}`,
    areaServed: site.areas.map((name) => ({
      '@type': 'City',
      name,
    })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '08:30',
        closes: '19:00',
      },
    ],
    sameAs: [site.social.instagram, site.social.facebook].filter(Boolean),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: reviewSummary.ratingValue,
      reviewCount: reviewSummary.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    makesOffer: [
      'Mutfak Dolabı İmalatı',
      'Banyo Dolabı İmalatı',
      'Oda Kapısı İmalatı',
      'Anahtar Teslim Tadilat',
      'Özel Ölçü Mobilya',
    ].map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: site.name,
    inLanguage: 'tr-TR',
    publisher: { '@id': `${SITE_URL}/#business` },
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  url: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    ...(opts.image ? { image: opts.image } : {}),
    serviceType: opts.name,
    provider: { '@id': `${SITE_URL}/#business` },
    areaServed: site.areas.map((name) => ({ '@type': 'City', name })),
    availableChannel: {
      '@type': 'ServiceChannel',
      servicePhone: site.phoneIntl,
      serviceUrl: `${SITE_URL}/iletisim`,
    },
  };
}

export function faqSchema(faqs: FAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}

/** JSON-LD'yi script etiketi içine güvenli biçimde gömmek için */
export function jsonLd(data: unknown) {
  return {
    __html: JSON.stringify(data).replace(/</g, '\\u003c'),
  };
}
