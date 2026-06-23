import type { Metadata } from 'next';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import WhyUs from '@/components/sections/WhyUs';
import ProcessSection from '@/components/sections/ProcessSection';
import ServiceAreas from '@/components/sections/ServiceAreas';
import CtaBand from '@/components/sections/CtaBand';
import SectionHeading from '@/components/SectionHeading';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { CheckIcon } from '@/components/icons';

export const metadata: Metadata = pageMetadata({
  title: 'Hakkımızda',
  description:
    '2005’ten beri Avcılar’da hizmet veren Topcu Mobilya İmalat; kurucu Hasan Topcu liderliğinde özel ölçü mobilya ve anahtar teslim tadilat. Kaliteli işçilik, müşteri memnuniyeti.',
  path: '/hakkimizda',
  keywords: [
    'Topcu Mobilya hakkında',
    'Avcılar mobilyacı',
    'Hasan Topcu',
    'İstanbul mobilya imalatı',
  ],
});

const values = [
  'Özel ölçü mutfak dolabı, banyo dolabı ve gardırop imalatı',
  'Yatak odası, genç odası, vestiyer ve TV ünitesi üretimi',
  'Amerikan panel, lake ve melamin oda kapısı imalatı',
  'A’dan Z’ye anahtar teslim iç tadilat hizmetleri',
  'Alçı, boya, elektrik, tesisat, seramik ve parke uygulamaları',
  'Mutfak ve banyo yenileme projeleri',
];

export default function HakkimizdaPage() {
  return (
    <>
      <PageHero
        title="Hakkımızda"
        subtitle="2005’ten bu yana Avcılar’da kaliteli işçilik ve müşteri memnuniyetiyle yaşam alanlarına değer katıyoruz."
        crumbs={[{ name: 'Hakkımızda', href: '/hakkimizda' }]}
      />

      {/* Giriş */}
      <section className="section bg-white">
        <div className="container-px">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/projeler/proje-2.jpeg"
                alt="Topcu Mobilya İmalat tarafından üretilen özel ölçü gardırop"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
            <div>
              <span className="eyebrow">
                <span className="h-px w-6 bg-gold" />
                Topcu Mobilya İmalat
              </span>
              <h2 className="mt-3 text-2xl font-bold leading-tight text-ink-900 sm:text-3xl lg:text-[2.25rem]">
                20 Yılı Aşkın Tecrübe, Tek Çatı Altında Çözüm
              </h2>
              <div className="prose-tm mt-5">
                <p>
                  <strong>Topcu Mobilya İmalat</strong>, 2005 yılından bu yana İstanbul
                  Avcılar’da faaliyet gösteren, özel ölçü mobilya üretimi ve anahtar
                  teslim iç tadilat hizmetleri sunan köklü bir firmadır. Kurucusu{' '}
                  <strong>{site.founder}</strong> liderliğinde hizmet veren firmamız;
                  kaliteli işçilik, müşteri memnuniyeti ve zamanında teslimat ilkeleriyle
                  çalışmalarını sürdürmektedir.
                </p>
                <p>
                  20 yılı aşkın tecrübemizle mutfak dolabı, banyo dolabı, yatak odası,
                  genç odası, vestiyer, gardırop, TV ünitesi, oda kapısı üretimi ve özel
                  tasarım mobilya imalatı alanlarında hizmet vermekteyiz. Her projede
                  müşterilerimizin ihtiyaçlarını analiz ederek estetik, fonksiyonel ve
                  uzun ömürlü çözümler üretiyoruz.
                </p>
                <p>
                  Mobilya üretiminin yanı sıra A’dan Z’ye anahtar teslim iç tadilat
                  hizmetleri de sunmaktayız. Ev, daire, ofis ve iş yerleri için komple
                  yenileme projelerinde uzman ekibimizle hizmet veriyor; alçı, boya,
                  elektrik, su tesisatı, seramik, parke, mutfak ve banyo yenileme gibi tüm
                  süreçleri tek çatı altında yönetiyoruz.
                </p>
              </div>
            </div>
          </div>

          {/* Faaliyet alanları */}
          <div className="mt-14 rounded-2xl border border-ink-900/10 bg-wood-50 p-6 sm:p-10">
            <SectionHeading
              eyebrow="Faaliyet Alanlarımız"
              title="Neler Yapıyoruz?"
              align="left"
            />
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {values.map((v) => (
                <li key={v} className="flex items-start gap-3 text-[15px] text-ink-700">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                  {v}
                </li>
              ))}
            </ul>
            <p className="prose-tm mt-6">
              Üretim ve uygulama süreçlerimizde kaliteli malzeme kullanımı, titiz işçilik
              ve detaylara verilen önem sayesinde Avcılar başta olmak üzere İstanbul’un
              birçok ilçesinde yüzlerce başarılı projeye imza attık. Her bütçeye uygun
              çözümler sunarak yaşam alanlarını daha modern, kullanışlı ve değerli hale
              getiriyoruz.
            </p>
          </div>
        </div>
      </section>

      <WhyUs />
      <ProcessSection />
      <ServiceAreas />
      <CtaBand />
    </>
  );
}
