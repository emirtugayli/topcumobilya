/**
 * Firma ve site geneli sabit bilgiler.
 * Tüm bileşenler ve SEO şemaları bu tek kaynaktan beslenir.
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'https://www.topcumobilya.com';

export const site = {
  name: 'Topcu Mobilya İmalat',
  shortName: 'Topcu Mobilya',
  legalName: 'Topcu Mobilya İmalat',
  founder: 'Hasan Topcu',
  foundingYear: 2005,
  slogan: 'Avcılar’ın güvenilir mobilya ustası',
  description:
    '2005’ten bu yana Avcılar’da özel ölçü mutfak dolabı, banyo dolabı, oda kapısı imalatı ve anahtar teslim tadilat hizmetleri. Kaliteli işçilik, zamanında teslimat.',
  url: SITE_URL,

  // İletişim
  phone: '0532 693 06 97',
  phoneIntl: '+905326930697',
  whatsapp: '905326930697',
  email: 'info@topcumobilya.com',

  // Adres
  address: {
    street: 'Üniversite Mahallesi Kanarya Sokak No: 28/A',
    district: 'Avcılar',
    city: 'İstanbul',
    region: 'İstanbul',
    country: 'TR',
    postalCode: '34320',
    full: 'Üniversite Mahallesi Kanarya Sokak No: 28/A, Avcılar / İstanbul',
  },

  // Harita koordinatları (Avcılar Üniversite Mah. yaklaşık merkez)
  geo: {
    latitude: 40.9989,
    longitude: 28.7225,
  },

  // Çalışma saatleri
  openingHours: [
    { days: 'Pazartesi - Cumartesi', hours: '08:30 - 19:00' },
    { days: 'Pazar', hours: 'Randevu ile' },
  ],

  // Hizmet bölgeleri
  areas: [
    'Avcılar',
    'Beylikdüzü',
    'Esenyurt',
    'Küçükçekmece',
    'Başakşehir',
    'Bahçeşehir',
  ],

  // Sosyal medya (mevcut olduğunda doldurun)
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
  },
} as const;

export const WHATSAPP_DEFAULT_MESSAGE =
  'Merhaba, Topcu Mobilya web sitesi üzerinden ulaşıyorum. Ücretsiz keşif ve fiyat teklifi almak istiyorum.';

export function whatsappLink(message: string = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function telLink() {
  return `tel:${site.phoneIntl}`;
}

/** Google Maps embed (API anahtarı gerektirmeyen sürüm) */
export const MAPS_EMBED_SRC =
  'https://www.google.com/maps?q=' +
  encodeURIComponent(site.address.full) +
  '&output=embed';

export const MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent(site.address.full);
