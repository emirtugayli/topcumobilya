export interface FAQ {
  question: string;
  answer: string;
}

/** Ana sayfa / genel SSS */
export const homeFaqs: FAQ[] = [
  {
    question: 'Avcılar’da hangi mobilya hizmetlerini veriyorsunuz?',
    answer:
      'Topcu Mobilya İmalat olarak özel ölçü mutfak dolabı, banyo dolabı, gardırop, vestiyer, TV ünitesi, oda kapısı imalatı ve A’dan Z’ye anahtar teslim iç tadilat hizmetleri sunuyoruz. 2005’ten bu yana Avcılar ve çevre ilçelerde hizmet vermekteyiz.',
  },
  {
    question: 'Keşif ve fiyat teklifi ücretli mi?',
    answer:
      'Hayır. Avcılar, Beylikdüzü ve Esenyurt başta olmak üzere hizmet bölgelerimizde keşif ve fiyat teklifi tamamen ücretsizdir. Telefon veya WhatsApp üzerinden randevu vererek yerinde ölçü alıp size özel teklif hazırlıyoruz.',
  },
  {
    question: 'Projeler ne kadar sürede teslim ediliyor?',
    answer:
      'Teslim süresi projenin kapsamına göre değişir. Standart bir mutfak dolabı genellikle 7–15 iş günü içinde tamamlanır. Anahtar teslim tadilat projelerinde net teslim tarihini keşif sonrası baştan belirler ve söz verdiğimiz günde teslim ederiz.',
  },
  {
    question: 'Hangi bölgelere hizmet veriyorsunuz?',
    answer:
      'Merkezimiz Avcılar’dadır. Avcılar, Beylikdüzü, Esenyurt, Küçükçekmece, Başakşehir ve Bahçeşehir başta olmak üzere İstanbul Avrupa Yakası genelinde hizmet veriyoruz.',
  },
  {
    question: 'Kullandığınız malzemeler garantili mi?',
    answer:
      'Evet. Üretimlerimizde birinci sınıf, suya ve neme dayanıklı malzemeler, kaliteli kulp ve ray sistemleri kullanıyoruz. İşçilik ve montaj garantisi veriyor, teslim sonrası servis desteği sağlıyoruz.',
  },
  {
    question: 'Mevcut mutfağımı/dolabımı yenileyebilir misiniz?',
    answer:
      'Tabii ki. Komple yeni üretim yapabildiğimiz gibi, mevcut dolaplarınızın kapaklarını, tezgahını veya kulplarını yenileyerek bütçenize uygun çözümler de sunuyoruz.',
  },
];

/** Sayfa bazlı SSS */
export const serviceFaqs: Record<string, FAQ[]> = {
  'mutfak-dolabi': [
    {
      question: 'Mutfak dolabında hangi kapak modellerini üretiyorsunuz?',
      answer:
        'Akrilik, lake, membran, laminat ve country tarzı kapak modelleri üretiyoruz. Mutfağınızın tarzına ve bütçenize en uygun seçeneği ücretsiz keşifte birlikte belirliyoruz.',
    },
    {
      question: 'Mutfak tezgahı da yapıyor musunuz?',
      answer:
        'Evet. Çimstone, granit ve laminat tezgah seçenekleri ile dolapla uyumlu komple çözümler sunuyoruz.',
    },
    {
      question: 'Küçük mutfaklar için çözümünüz var mı?',
      answer:
        'Özel ölçü üretim yaptığımız için her metrekareyi en verimli şekilde değerlendiriyoruz. Köşe dolapları, çekmece sistemleri ve akıllı depolama çözümleriyle küçük mutfakları ferah hale getiriyoruz.',
    },
    {
      question: 'Mutfak dolabı ne kadar sürede teslim edilir?',
      answer:
        'Ortalama bir mutfak projesi keşiften sonra 7–15 iş günü içinde üretilip monte edilir. Net süre proje büyüklüğüne göre keşifte netleşir.',
    },
  ],
  'banyo-dolabi': [
    {
      question: 'Banyo dolaplarında neme dayanıklı malzeme kullanıyor musunuz?',
      answer:
        'Evet. Banyo dolaplarımızda suya ve neme dayanıklı malzemeler, paslanmaz aksesuar ve özel kenar bantları kullanıyoruz; böylece nemli ortamda uzun yıllar sorunsuz kullanılır.',
    },
    {
      question: 'Aynalı banyo dolabı yapıyor musunuz?',
      answer:
        'Aynalı üst üniteler, ışıklı ayna modülleri ve lavabo altı dolaplarını ölçüye özel üretiyoruz.',
    },
    {
      question: 'Dar banyolar için özel çözüm sunuyor musunuz?',
      answer:
        'Banyonuzun ölçülerine göre özel tasarım yapıyor, dar ve köşe alanları değerlendiren depolama çözümleri üretiyoruz.',
    },
  ],
  'oda-kapilari': [
    {
      question: 'Hangi oda kapısı tiplerini üretiyorsunuz?',
      answer:
        'Amerikan panel kapı, lake kapı, melamin kapı ve özel üretim iç mekan kapıları imal edip montajını yapıyoruz.',
    },
    {
      question: 'Mevcut kapı kasalarına montaj yapabiliyor musunuz?',
      answer:
        'Evet. Ölçüye özel üretim yaptığımız için mevcut kasalarınıza uygun kapı üretebilir veya kasa dahil komple yenileme yapabiliriz.',
    },
    {
      question: 'Kapı değişimi ne kadar sürer?',
      answer:
        'Standart bir dairenin tüm iç kapılarının üretimi ve montajı genellikle birkaç iş günü içinde tamamlanır.',
    },
  ],
  'anahtar-teslim-tadilat': [
    {
      question: 'Anahtar teslim tadilat neleri kapsıyor?',
      answer:
        'Alçı ve boya, elektrik tesisatı, su tesisatı, seramik ve fayans, parke döşeme, mutfak ve banyo yenileme, oda kapısı değişimi ile özel ölçü mobilya uygulamalarının tamamını kapsar. Tüm süreci tek firma olarak yönetiriz.',
    },
    {
      question: 'Farklı ustalarla uğraşmak zorunda kalır mıyım?',
      answer:
        'Hayır. Alçıdan boyaya, elektrikten tesisata kadar tüm işleri tek çatı altında biz yönetiyoruz. Siz tek muhatapla çalışır, süreçle uğraşmazsınız.',
    },
    {
      question: 'Tadilat süresince evde yaşayabilir miyim?',
      answer:
        'Projenin kapsamına göre değişir. Keşifte iş planını sizinle paylaşır, yaşam koşullarınıza en az etki edecek şekilde çalışma programı oluştururuz.',
    },
    {
      question: 'Tadilat fiyatı nasıl belirleniyor?',
      answer:
        'Ücretsiz keşif sonrası yapılacak işlerin detaylı dökümünü çıkarır, net ve şeffaf bir fiyat teklifi sunarız. Sürpriz maliyet çıkarmadan, baştan anlaştığımız bütçeyle ilerleriz.',
    },
  ],
};
