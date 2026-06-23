import Link from 'next/link';
import Image from 'next/image';
import { mainNav, serviceNav } from '@/data/navigation';
import { site, telLink, whatsappLink, MAPS_DIRECTIONS_URL } from '@/lib/site';
import { PhoneIcon, WhatsAppIcon, MapPinIcon, ClockIcon } from './icons';

export default function Footer() {
  return (
    <footer className="mt-2 bg-ink-900 text-white/80">
      <div className="container-px grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {/* Marka */}
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="flex items-center gap-3">
            <span className="relative block h-12 w-16 shrink-0">
              <Image
                src="/logo.png"
                alt={`${site.name} logo`}
                fill
                sizes="64px"
                className="object-contain"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold text-white">
                Topcu Mobilya
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                İmalat · 2005
              </span>
            </span>
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            Avcılar’da 2005’ten bu yana özel ölçü mutfak dolabı, banyo dolabı, oda
            kapısı imalatı ve anahtar teslim tadilat hizmetleri.
          </p>
          <p className="mt-4 text-sm text-white/60">
            Kurucu: <span className="text-white/80">{site.founder}</span>
          </p>
        </div>

        {/* Sayfalar */}
        <nav aria-label="Alt menü">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
            Kurumsal
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/65 transition-colors hover:text-gold-light"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Hizmetler */}
        <nav aria-label="Hizmetler">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
            Hizmetlerimiz
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {serviceNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/65 transition-colors hover:text-gold-light"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <span className="text-white/65">Özel Ölçü Mobilya</span>
            </li>
          </ul>
        </nav>

        {/* İletişim */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
            İletişim
          </h2>
          <ul className="mt-4 space-y-4 text-sm">
            <li>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-2.5 text-white/65 transition-colors hover:text-gold-light"
              >
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <span>{site.address.full}</span>
              </a>
            </li>
            <li>
              <a
                href={telLink()}
                className="flex items-center gap-2.5 text-white/65 transition-colors hover:text-gold-light"
              >
                <PhoneIcon className="h-4 w-4 shrink-0 text-gold-light" />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white/65 transition-colors hover:text-gold-light"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-gold-light" />
                WhatsApp ile yazın
              </a>
            </li>
            <li className="flex gap-2.5 text-white/65">
              <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
              <span>
                {site.openingHours.map((o) => (
                  <span key={o.days} className="block">
                    {o.days}: {o.hours}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Hizmet bölgeleri şeridi */}
      <div className="border-t border-white/10">
        <div className="container-px py-4 text-center text-xs text-white/50">
          <span className="font-medium text-white/70">Hizmet Bölgeleri: </span>
          {site.areas.join(' · ')}
        </div>
      </div>

      {/* Telif */}
      <div className="border-t border-white/10">
        <div className="container-px flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/45 sm:flex-row">
          <p>
            © {site.foundingYear}–2026 {site.name}. Tüm hakları saklıdır.
          </p>
          <p>Avcılar / İstanbul · Özel Ölçü Mobilya & Anahtar Teslim Tadilat</p>
        </div>
      </div>
    </footer>
  );
}
