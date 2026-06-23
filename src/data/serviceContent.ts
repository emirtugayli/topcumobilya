export interface ContentBlock {
  h2: string;
  paragraphs: string[];
}

export interface ServiceContent {
  slug: string;
  h1: string;
  heroSubtitle: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string[];
  images: { src: string; alt: string }[];
  highlights: { title: string; text: string }[];
  blocks: ContentBlock[];
  bullets?: { title: string; items: string[] };
}

export const serviceContent: Record<string, ServiceContent> = {
  'mutfak-dolabi': {
    slug: 'mutfak-dolabi',
    h1: 'Avcılar Mutfak Dolabı İmalatı',
    heroSubtitle:
      'Özel ölçü mutfak dolapları; modern, akrilik, lake, membran ve country modeller ile alanınızı en verimli şekilde değerlendiriyoruz.',
    metaTitle: 'Avcılar Mutfak Dolabı İmalatı | Özel Ölçü Mutfak',
    metaDescription:
      'Avcılar mutfak dolabı imalatı: akrilik, lake, membran ve country modeller. Özel ölçü üretim, ücretsiz keşif. Beylikdüzü, Esenyurt ve İstanbul geneli. Topcu Mobilya.',
    keywords: [
      'Avcılar mutfak dolabı',
      'Avcılar mutfak dolabı imalatı',
      'özel ölçü mutfak',
      'akrilik mutfak dolabı',
      'lake mutfak Avcılar',
      'İstanbul mutfak dolabı',
    ],
    intro: [
      'Topcu Mobilya İmalat olarak Avcılar ve çevresinde özel ölçü mutfak dolabı üretimi yapıyoruz. Her mutfağın farklı ihtiyaçlara sahip olduğunun bilinciyle, alanınızı en verimli şekilde kullanabileceğiniz fonksiyonel ve estetik mutfak çözümleri sunuyoruz.',
      'Modern, country, lake, akrilik ve membran mutfak dolabı modelleri ile evinizin tarzına uygun tasarımlar hazırlıyoruz. Üretim sürecinde kaliteli malzemeler kullanarak uzun ömürlü ve dayanıklı mutfaklar oluşturuyoruz.',
      'Ücretsiz keşif hizmetimiz sayesinde mutfağınızı yerinde inceliyor, ihtiyaçlarınıza ve bütçenize uygun projeler hazırlıyoruz.',
    ],
    images: [
      { src: '/images/projeler/proje-3.jpeg', alt: 'Avcılar parlak lake mutfak dolabı imalatı' },
      { src: '/images/projeler/proje-4.jpeg', alt: 'Avcılar modern özel ölçü mutfak dolabı' },
    ],
    highlights: [
      { title: 'Akrilik & Lake', text: 'Parlak ve mat yüzey seçenekleriyle modern görünüm.' },
      { title: 'Özel Ölçü', text: 'Her santimi değerlendiren, mekâna özel tasarım.' },
      { title: 'Kaliteli Donanım', text: 'Frenli menteşe, tam açılır ray ve dayanıklı kulplar.' },
      { title: 'Ücretsiz Keşif', text: 'Yerinde ölçü, net teklif, sürprizsiz fiyat.' },
    ],
    blocks: [
      {
        h2: 'Mutfak Dolabı Modelleri',
        paragraphs: [
          'Akrilik mutfak dolapları yüksek parlaklığı ve kolay temizlenebilir yüzeyiyle modern mutfaklarda öne çıkar. Lake mutfaklar mat veya parlak seçenekleriyle şık bir duruş sunarken, membran kapaklar uygun bütçeli ve dayanıklı bir alternatiftir. Country tarzı mutfaklar ise sıcak ve klasik bir atmosfer arayanlar için idealdir.',
          'Tezgah tercihinde çimstone, granit ve laminat seçenekleriyle dolaplarınızla uyumlu, suya ve ısıya dayanıklı çözümler sunuyoruz.',
        ],
      },
      {
        h2: 'Küçük Mutfaklara Akıllı Çözümler',
        paragraphs: [
          'Özel ölçü üretim yaptığımız için dar ve küçük mutfaklarda dahi her metrekareyi verimli kullanıyoruz. Köşe dolabı mekanizmaları, geniş çekmece sistemleri, baharatlık ve şişelik üniteleriyle mutfağınızı hem ferah hem düzenli hale getiriyoruz.',
        ],
      },
    ],
    bullets: {
      title: 'Mutfak Dolabı Hizmetlerimiz',
      items: [
        'Akrilik, lake, membran ve laminat kapak',
        'Çimstone, granit ve laminat tezgah',
        'Ankastre uyumlu özel tasarım',
        'Köşe ve çekmece mekanizmaları',
        'Mevcut mutfak yenileme & kapak değişimi',
        'Ücretsiz keşif ve 3D yerleşim',
      ],
    },
  },

  'banyo-dolabi': {
    slug: 'banyo-dolabi',
    h1: 'Avcılar Banyo Dolabı İmalatı',
    heroSubtitle:
      'Banyonuzun ölçülerine özel, suya ve neme dayanıklı banyo dolabı çözümleri; aynalı üniteler ve lavabo altı dolaplarıyla düzenli bir banyo.',
    metaTitle: 'Avcılar Banyo Dolabı İmalatı | Özel Ölçü Banyo',
    metaDescription:
      'Avcılar banyo dolabı imalatı: suya dayanıklı malzeme, aynalı üst ünite, lavabo altı dolap. Özel ölçü üretim ve montaj. Beylikdüzü, Esenyurt geneli. Topcu Mobilya.',
    keywords: [
      'Avcılar banyo dolabı',
      'Avcılar banyo dolabı imalatı',
      'özel ölçü banyo dolabı',
      'aynalı banyo dolabı',
      'lavabo altı dolap Avcılar',
      'İstanbul banyo dolabı',
    ],
    intro: [
      'Banyonuzun ölçülerine ve kullanım ihtiyaçlarına özel banyo dolabı çözümleri sunuyoruz. Topcu Mobilya İmalat olarak modern ve kullanışlı tasarımlar ile banyolarınızı daha düzenli ve şık hale getiriyoruz.',
      'Suya dayanıklı malzemeler kullanılarak üretilen banyo dolaplarımız uzun yıllar boyunca güvenle kullanılabilmektedir. Ayna üniteleri, lavabo altı dolapları ve özel depolama çözümleri ile banyolarınıza değer katıyoruz.',
      'Avcılar, Beylikdüzü, Esenyurt ve çevre ilçelerde banyo dolabı üretimi ve montaj hizmeti vermekteyiz.',
    ],
    images: [
      { src: '/images/projeler/proje-5.jpeg', alt: 'Avcılar özel ölçü banyo lavabo dolabı, ahşap ve yuvarlak ayna' },
    ],
    highlights: [
      { title: 'Neme Dayanıklı', text: 'Suya ve neme dirençli malzeme, paslanmaz aksesuar.' },
      { title: 'Aynalı Üniteler', text: 'Işıklı ve aynalı üst modüllerle ferah görünüm.' },
      { title: 'Lavabo Altı', text: 'Tesisatı gizleyen pratik ve düzenli depolama.' },
      { title: 'Ölçüye Özel', text: 'Dar ve köşe banyolar için akıllı tasarım.' },
    ],
    blocks: [
      {
        h2: 'Suya Dayanıklı Üretim',
        paragraphs: [
          'Banyo gibi nemli ortamlarda malzeme seçimi kritik öneme sahiptir. Banyo dolaplarımızda neme dayanıklı yüzeyler, özel kenar bantları ve paslanmaz menteşe-ray sistemleri kullanıyoruz. Böylece dolaplarınız uzun yıllar şişme, kabarma ve deformasyon yaşamadan kullanılır.',
        ],
      },
      {
        h2: 'Dar Banyolara Özel Tasarım',
        paragraphs: [
          'Küçük ve dar banyolarda alanı verimli kullanmak için ölçüye özel üretim yapıyoruz. Lavabo altı dolaplar, aynalı üst üniteler, köşe rafları ve çamaşır makinesi üstü çözümleriyle banyonuzu hem düzenli hem ferah hale getiriyoruz.',
        ],
      },
    ],
    bullets: {
      title: 'Banyo Dolabı Hizmetlerimiz',
      items: [
        'Suya dayanıklı özel ölçü üretim',
        'Aynalı ve ışıklı üst üniteler',
        'Lavabo altı dolap çözümleri',
        'Köşe ve dar alan tasarımları',
        'Çamaşır makinesi üstü dolaplar',
        'Yerinde montaj ve servis',
      ],
    },
  },

  'oda-kapilari': {
    slug: 'oda-kapilari',
    h1: 'Avcılar Oda Kapısı İmalatı ve Montajı',
    heroSubtitle:
      'Amerikan panel, lake ve melamin iç mekan kapıları; ölçüye özel üretim ve profesyonel montaj ile şık bir görünüm.',
    metaTitle: 'Avcılar Oda Kapısı İmalatı ve Montajı | İç Mekan Kapı',
    metaDescription:
      'Avcılar oda kapısı imalatı ve montajı: Amerikan panel, lake ve melamin kapılar. Ölçüye özel üretim, kapı yenileme. Beylikdüzü, Esenyurt geneli. Topcu Mobilya.',
    keywords: [
      'Avcılar oda kapısı',
      'Avcılar oda kapısı imalatı',
      'Amerikan panel kapı Avcılar',
      'lake kapı',
      'melamin kapı',
      'iç mekan kapı İstanbul',
    ],
    intro: [
      'Topcu Mobilya İmalat olarak Amerikan panel kapı, lake kapı, melamin kapı ve özel üretim iç mekan kapıları üretmekte ve montajını gerçekleştirmekteyiz.',
      'Ev ve iş yerleriniz için estetik görünüm sunan kapılarımız kaliteli malzeme ve profesyonel işçilikle üretilmektedir. Ölçüye özel üretim yaparak mevcut alanınıza en uygun çözümleri sunuyoruz.',
      'Kapı değişimi, kapı yenileme ve yeni projeler için oda kapısı üretimi konusunda profesyonel destek almak için bizimle iletişime geçebilirsiniz.',
    ],
    images: [
      { src: '/images/projeler/proje-8.jpeg', alt: 'Avcılar beyaz panel oda kapısı ve ahşap antre dolabı uygulaması' },
    ],
    highlights: [
      { title: 'Amerikan Panel', text: 'Hafif, dayanıklı ve ekonomik popüler seçenek.' },
      { title: 'Lake & Melamin', text: 'Zengin renk ve doku seçenekleriyle özel üretim.' },
      { title: 'Kapı Yenileme', text: 'Mevcut kasaya uygun değişim ve yenileme.' },
      { title: 'Profesyonel Montaj', text: 'Hassas ölçü, kusursuz ve gıcırtısız montaj.' },
    ],
    blocks: [
      {
        h2: 'Oda Kapısı Çeşitleri',
        paragraphs: [
          'Amerikan panel kapılar hafif yapısı ve uygun fiyatıyla en çok tercih edilen iç mekan kapı tipidir. Lake kapılar mat veya parlak yüzeyleriyle modern ve şık bir görünüm sunar. Melamin kapılar ise dayanıklılığı ve geniş renk yelpazesiyle öne çıkar. İhtiyacınıza ve dekorasyonunuza en uygun modeli birlikte belirliyoruz.',
        ],
      },
      {
        h2: 'Ölçüye Özel Üretim ve Montaj',
        paragraphs: [
          'Her dairenin kapı ölçüleri farklıdır. Ölçüye özel üretim yaptığımız için mevcut kasalarınıza uygun kapı imal edebilir veya kasa dahil komple yenileme yapabiliriz. Montajı kendi uzman ekibimiz gerçekleştirir; menteşe, kilit ve kol işçiliğini kusursuz teslim ederiz.',
        ],
      },
    ],
    bullets: {
      title: 'Oda Kapısı Hizmetlerimiz',
      items: [
        'Amerikan panel kapı üretimi',
        'Lake ve melamin kapı seçenekleri',
        'Kasa dahil komple yenileme',
        'Mevcut kasaya uyumlu üretim',
        'Kilit, kol ve menteşe montajı',
        'Daire geneli toplu kapı değişimi',
      ],
    },
  },

  'anahtar-teslim-tadilat': {
    slug: 'anahtar-teslim-tadilat',
    h1: 'Avcılar Anahtar Teslim Tadilat Hizmetleri',
    heroSubtitle:
      'Ev, daire, ofis ve iş yerleri için A’dan Z’ye anahtar teslim tadilat. Alçı, boya, elektrik, tesisat, seramik ve mobilya tek elden.',
    metaTitle: 'Avcılar Anahtar Teslim Tadilat | Komple İç Tadilat',
    metaDescription:
      'Avcılar anahtar teslim tadilat: boya, alçı, elektrik, tesisat, seramik, parke, mutfak ve banyo yenileme. Tek firma, zamanında teslim. İstanbul geneli. Topcu Mobilya.',
    keywords: [
      'Avcılar anahtar teslim tadilat',
      'Avcılar tadilat',
      'komple ev tadilatı',
      'daire tadilatı İstanbul',
      'mutfak yenileme Avcılar',
      'banyo yenileme Avcılar',
    ],
    intro: [
      'Topcu Mobilya İmalat olarak ev, daire, ofis ve iş yerleri için A’dan Z’ye anahtar teslim tadilat hizmeti sunuyoruz.',
      'Tüm süreci tek bir firma ile yöneterek zaman kaybını önlüyor ve projelerinizi planlanan sürede teslim ediyoruz. Farklı ustalarla uğraşmadan, tek muhatapla güvenle çalışırsınız.',
      'Avcılar, Beylikdüzü, Esenyurt ve İstanbul genelinde anahtar teslim tadilat hizmeti almak için bizimle iletişime geçebilirsiniz.',
    ],
    images: [
      { src: '/images/projeler/proje-2.jpeg', alt: 'Avcılar anahtar teslim tadilat ve gardırop uygulaması' },
      { src: '/images/projeler/proje-6.jpeg', alt: 'Avcılar komple daire yenileme projesi' },
    ],
    highlights: [
      { title: 'Tek Elden Yönetim', text: 'Tüm ustalar ve süreç tek firma sorumluluğunda.' },
      { title: 'Şeffaf Fiyat', text: 'Keşif sonrası detaylı, sürprizsiz teklif.' },
      { title: 'Zamanında Teslim', text: 'Planlı çalışma, söz verilen tarihte bitirme.' },
      { title: 'Garantili İşçilik', text: 'Kaliteli malzeme ve sonrası servis desteği.' },
    ],
    blocks: [
      {
        h2: 'Tadilat Kapsamımız',
        paragraphs: [
          'Anahtar teslim tadilat projelerimiz; alçı ve boya işleri, elektrik tesisatı, su tesisatı, seramik ve fayans uygulamaları, parke döşeme, mutfak yenileme, banyo yenileme, oda kapısı değişimi ve özel ölçü mobilya uygulamalarının tamamını kapsar. Tüm işler uzman ekiplerimiz tarafından profesyonel şekilde gerçekleştirilir.',
        ],
      },
      {
        h2: 'Neden Anahtar Teslim?',
        paragraphs: [
          'Tadilat sürecinde en büyük zorluk farklı ustaları koordine etmek ve süreci takip etmektir. Biz bu yükü tamamen üstleniyoruz. Tek sözleşme, tek muhatap ve tek sorumlulukla; alçıdan boyaya, tesisattan mobilyaya kadar her şeyi planlı bir şekilde yönetiyor, evinizi yaşanmaya hazır teslim ediyoruz.',
        ],
      },
    ],
    bullets: {
      title: 'Anahtar Teslim Tadilat Hizmetleri',
      items: [
        'Alçı ve boya işleri',
        'Elektrik tesisatı',
        'Su tesisatı',
        'Seramik ve fayans uygulamaları',
        'Parke döşeme',
        'Mutfak yenileme',
        'Banyo yenileme',
        'Oda kapısı değişimi',
        'Özel ölçü mobilya uygulamaları',
      ],
    },
  },
};
