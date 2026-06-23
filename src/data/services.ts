export interface Service {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  image: string;
  features: string[];
  icon: 'kitchen' | 'bath' | 'door' | 'renovation';
}

export const services: Service[] = [
  {
    slug: 'mutfak-dolabi',
    href: '/mutfak-dolabi',
    title: 'Mutfak Dolabı İmalatı',
    shortTitle: 'Mutfak Dolabı',
    excerpt:
      'Özel ölçü mutfak dolapları; modern, akrilik, lake, membran ve country modeller ile alanınızı en verimli şekilde değerlendiriyoruz.',
    image: '/images/projeler/proje-3.jpeg',
    features: [
      'Özel ölçü tasarım',
      'Akrilik & lake kapak',
      'Ücretsiz keşif',
      'Suya dayanıklı malzeme',
    ],
    icon: 'kitchen',
  },
  {
    slug: 'banyo-dolabi',
    href: '/banyo-dolabi',
    title: 'Banyo Dolabı İmalatı',
    shortTitle: 'Banyo Dolabı',
    excerpt:
      'Suya dayanıklı malzemelerle üretilen, ayna üniteli ve lavabo altı çözümleriyle banyolarınızı düzenli ve şık hale getiriyoruz.',
    image: '/images/projeler/proje-5.jpeg',
    features: [
      'Neme dayanıklı yüzey',
      'Aynalı üst modül',
      'Lavabo altı dolap',
      'Ölçüye özel üretim',
    ],
    icon: 'bath',
  },
  {
    slug: 'oda-kapilari',
    href: '/oda-kapilari',
    title: 'Oda Kapısı İmalatı ve Montajı',
    shortTitle: 'Oda Kapıları',
    excerpt:
      'Amerikan panel, lake ve melamin iç mekan kapıları; ölçüye özel üretim ve profesyonel montaj ile estetik bir görünüm.',
    image: '/images/projeler/proje-8.jpeg',
    features: [
      'Amerikan panel kapı',
      'Lake & melamin seçenek',
      'Kapı yenileme',
      'Profesyonel montaj',
    ],
    icon: 'door',
  },
  {
    slug: 'anahtar-teslim-tadilat',
    href: '/anahtar-teslim-tadilat',
    title: 'Anahtar Teslim Tadilat',
    shortTitle: 'Tadilat',
    excerpt:
      'Alçı, boya, elektrik, tesisat, seramik ve parke dahil A’dan Z’ye komple iç tadilat. Tek firma, tek sorumluluk, zamanında teslim.',
    image: '/images/projeler/proje-6.jpeg',
    features: [
      'Komple iç tadilat',
      'Mutfak & banyo yenileme',
      'Boya, alçı, seramik',
      'Tek elden yönetim',
    ],
    icon: 'renovation',
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
