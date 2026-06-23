export interface GalleryItem {
  src: string;
  alt: string;
  category: 'Mutfak' | 'Banyo' | 'Gardırop' | 'Oda Kapısı' | 'Tadilat' | 'Vestiyer';
  title: string;
}

export const gallery: GalleryItem[] = [
  {
    src: '/images/projeler/proje-1.jpeg',
    alt: 'Avcılar özel ölçü beyaz antre vestiyer dolabı, askılık ve oturma bankı',
    category: 'Vestiyer',
    title: 'Antre Vestiyer Dolabı',
  },
  {
    src: '/images/projeler/proje-2.jpeg',
    alt: 'Avcılar ahşap detaylı antre dolabı, askılıklı ve çekmeceli vestiyer',
    category: 'Vestiyer',
    title: 'Ahşap Detaylı Antre',
  },
  {
    src: '/images/projeler/proje-3.jpeg',
    alt: 'Avcılar modern beyaz mutfak dolabı imalatı, desenli fayans',
    category: 'Mutfak',
    title: 'Modern Beyaz Mutfak',
  },
  {
    src: '/images/projeler/proje-4.jpeg',
    alt: 'Avcılar ahşap desenli özel ölçü mutfak dolabı',
    category: 'Mutfak',
    title: 'Ahşap Desenli Mutfak',
  },
  {
    src: '/images/projeler/proje-5.jpeg',
    alt: 'Avcılar özel ölçü banyo lavabo dolabı, ahşap ve yuvarlak ayna',
    category: 'Banyo',
    title: 'Banyo Lavabo Dolabı',
  },
  {
    src: '/images/projeler/proje-6.jpeg',
    alt: 'Avcılar parlak lake mutfak dolabı, granit tezgah ve mermer fayans',
    category: 'Mutfak',
    title: 'Parlak Lake Mutfak',
  },
  {
    src: '/images/projeler/proje-7.jpeg',
    alt: 'Avcılar aynalı gardırop imalatı, altın kulplu krem dolap',
    category: 'Gardırop',
    title: 'Aynalı Gardırop',
  },
  {
    src: '/images/projeler/proje-8.jpeg',
    alt: 'Avcılar ahşap aynalı antre dolabı ve beyaz panel oda kapısı',
    category: 'Vestiyer',
    title: 'Aynalı Antre Dolabı',
  },
];
