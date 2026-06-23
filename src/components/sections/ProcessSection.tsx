import SectionHeading from '@/components/SectionHeading';

const steps = [
  {
    no: '01',
    title: 'İletişim & Randevu',
    text: 'Telefon veya WhatsApp ile bize ulaşın. Size en uygun günde keşif randevusu oluşturalım.',
  },
  {
    no: '02',
    title: 'Ücretsiz Keşif & Ölçü',
    text: 'Uzman ekibimiz yerinde ölçü alır, ihtiyaçlarınızı dinler ve doğru çözümü birlikte belirleriz.',
  },
  {
    no: '03',
    title: 'Tasarım & Net Teklif',
    text: 'Projenize özel tasarım ve şeffaf, sürprizsiz bir fiyat teklifi hazırlarız.',
  },
  {
    no: '04',
    title: 'Üretim & Montaj',
    text: 'Onay sonrası üretime başlar, söz verdiğimiz tarihte kurulumu yapıp temiz teslim ederiz.',
  },
];

export default function ProcessSection() {
  return (
    <section className="section bg-white">
      <div className="container-px">
        <SectionHeading
          eyebrow="Nasıl Çalışıyoruz?"
          title="4 Adımda Hayalinizdeki Sonuç"
          description="İlk telefondan teslimata kadar süreci sizin için basit ve şeffaf tutuyoruz."
        />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.no} className="relative">
              <div className="flex h-full flex-col rounded-xl border border-ink-900/10 bg-wood-50 p-6">
                <span className="font-display text-4xl font-bold text-gold">
                  {s.no}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-ink-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {s.text}
                </p>
              </div>
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -right-3 top-1/2 hidden h-px w-6 -translate-y-1/2 bg-gold/40 lg:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
