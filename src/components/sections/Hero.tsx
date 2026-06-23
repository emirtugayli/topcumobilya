import Image from 'next/image';
import Link from 'next/link';
import { whatsappLink, telLink, site } from '@/lib/site';
import { PhoneIcon, WhatsAppIcon, StarIcon, CheckIcon } from '@/components/icons';

const highlights = [
  'Ücretsiz keşif & ölçü',
  'Özel ölçü üretim',
  'Zamanında teslim',
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-900">
      {/* Arka plan görseli */}
      <div className="absolute inset-0">
        <Image
          src="/images/projeler/proje-3.jpeg"
          alt="Topcu Mobilya tarafından üretilen özel ölçü lake mutfak dolabı"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/85 to-ink-900/60 sm:bg-gradient-to-r sm:from-ink-900 sm:via-ink-900/90 sm:to-ink-900/30"
        />
      </div>

      <div className="container-px relative">
        <div className="flex min-h-[88svh] flex-col justify-center py-16 sm:min-h-0 sm:py-24 lg:py-32">
          <div className="max-w-2xl animate-fade-up">
            {/* Puan rozeti */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 backdrop-blur">
              <span className="flex text-gold-light">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-3.5 w-3.5" />
                ))}
              </span>
              <span className="text-xs font-medium text-white/85">
                Avcılar’da 2005’ten beri · Yüzlerce mutlu müşteri
              </span>
            </div>

            <h1 className="mt-5 text-[2rem] font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              Avcılar’ın Güvenilir{' '}
              <span className="text-gold-light">Mobilya Ustası</span>
            </h1>

            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/75 sm:text-lg">
              20 yılı aşkın tecrübeyle özel ölçü mutfak dolabı, banyo dolabı, oda
              kapısı imalatı ve A’dan Z’ye anahtar teslim tadilat. Tek firma, tek
              sorumluluk, kusursuz işçilik.
            </p>

            {/* Öne çıkanlar */}
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm text-white/85">
                  <CheckIcon className="h-4 w-4 text-gold-light" />
                  {h}
                </li>
              ))}
            </ul>

            {/* CTA'lar */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-base sm:px-8"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Ücretsiz Teklif Al
              </a>
              <a href={telLink()} className="btn-outline border-white/25 bg-white/5 text-white hover:bg-white/10 sm:px-8">
                <PhoneIcon className="h-5 w-5" />
                {site.phone}
              </a>
            </div>

            <p className="mt-5 text-xs text-white/50">
              Hizmet bölgeleri: {site.areas.slice(0, 4).join(' · ')} ve İstanbul geneli
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
