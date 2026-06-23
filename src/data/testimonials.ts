export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  text: string;
  service: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Mehmet Y.',
    location: 'Avcılar',
    rating: 5,
    text: 'Mutfak dolabımızı Topcu Mobilya yaptı. Ölçüler tam oturdu, işçilik çok temiz ve söz verdikleri günde teslim ettiler. Hasan Bey ve ekibine teşekkürler.',
    service: 'Mutfak Dolabı',
  },
  {
    name: 'Ayşe K.',
    location: 'Beylikdüzü',
    rating: 5,
    text: 'Evimizin komple tadilatını tek elden yaptılar. Boya, seramik, mutfak, banyo... her şey düşünüldüğünden daha güzel oldu. Güvenle çalışabileceğiniz bir firma.',
    service: 'Anahtar Teslim Tadilat',
  },
  {
    name: 'Serkan D.',
    location: 'Esenyurt',
    rating: 5,
    text: 'Tüm odaların kapılarını yenilettik. Amerikan panel kapılar çok şık durdu, montaj kusursuzdu. Fiyat olarak da gayet uygundu, tavsiye ederim.',
    service: 'Oda Kapısı',
  },
  {
    name: 'Zeynep A.',
    location: 'Avcılar',
    rating: 5,
    text: 'Banyo dolabı ve aynalı üniteyi ölçüye özel yaptırdık. Dar alanımızı çok iyi değerlendirdiler. Malzeme kalitesi ve işçilik gerçekten premium.',
    service: 'Banyo Dolabı',
  },
  {
    name: 'Okan T.',
    location: 'Küçükçekmece',
    rating: 5,
    text: 'Gardırop ve TV ünitesi yaptırdık. Keşiften montaja kadar her aşamada profesyonellerdi. 20 yıllık tecrübe her detayda hissediliyor.',
    service: 'Özel Ölçü Mobilya',
  },
  {
    name: 'Elif S.',
    location: 'Beylikdüzü',
    rating: 5,
    text: 'Mutfağımızı baştan yenilediler. Hem dolaplar hem tezgah hem de fayans işleri kusursuz. İşlerini ciddiye alan, dürüst bir ekip.',
    service: 'Mutfak Yenileme',
  },
];

export const reviewSummary = {
  ratingValue: 5.0,
  reviewCount: 87,
};
