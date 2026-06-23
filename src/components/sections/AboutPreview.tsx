import Image from 'next/image';
import Link from 'next/link';
import { CheckIcon, ArrowRightIcon } from '@/components/icons';

const points = [
  'Kurucu Hasan Topcu liderliğinde aile titizliği',
  'Mutfak, banyo, dolap, kapı ve komple tadilat',
  'Avcılar, Beylikdüzü, Esenyurt ve İstanbul geneli',
  'Ücretsiz keşif, net teklif, garantili işçilik',
];

export default function AboutPreview() {
  return (
    <section className="section bg-white">
      <div className="container-px">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Görsel kolaj */}
          <div className="order-last grid grid-cols-2 gap-3 sm:gap-4 lg:order-first">
            <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-xl">
              <Image
                src="/images/projeler/proje-2.jpeg"
                alt="Avcılar ahşap detaylı antre vestiyer dolabı"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
              <Image
                src="/images/projeler/proje-6.jpeg"
                alt="Avcılar parlak lake mutfak dolabı projesi"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Metin */}
          <div>
            <span className="eyebrow">
              <span className="h-px w-6 bg-gold" />
              Hakkımızda
            </span>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-ink-900 sm:text-3xl lg:text-[2.25rem]">
              2005’ten Bu Yana Avcılar’da{' '}
              <span className="text-gold-dark">Mobilya ve Tadilat</span>
            </h2>
            <div className="prose-tm mt-5">
              <p>
                <strong>Topcu Mobilya İmalat</strong>, 2005 yılından bu yana İstanbul
                Avcılar’da özel ölçü mobilya üretimi ve anahtar teslim iç tadilat
                hizmetleri sunan köklü bir firmadır. 20 yılı aşkın tecrübemizle estetik,
                fonksiyonel ve uzun ömürlü çözümler üretiyoruz.
              </p>
            </div>

            <ul className="mt-6 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px] text-ink-700">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                  {p}
                </li>
              ))}
            </ul>

            <Link href="/hakkimizda" className="btn-dark mt-8">
              Hakkımızda Daha Fazlası
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
