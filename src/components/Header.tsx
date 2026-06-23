'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { mainNav } from '@/data/navigation';
import { site, telLink, whatsappLink } from '@/lib/site';
import {
  PhoneIcon,
  WhatsAppIcon,
  MenuIcon,
  CloseIcon,
} from './icons';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menü açıkken arka plan kaymasın
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Sayfa değişince mobil menüyü kapat
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-200 ${
        scrolled
          ? 'bg-white/95 shadow-[0_1px_0_rgba(0,0,0,0.06),0_8px_24px_-16px_rgba(0,0,0,0.3)] backdrop-blur'
          : 'bg-white'
      }`}
    >
      {/* Üst ince bilgi şeridi (sadece masaüstü) */}
      <div className="hidden bg-ink-900 text-white lg:block">
        <div className="container-px flex h-9 items-center justify-between text-[13px]">
          <span className="text-white/80">
            2005’ten beri Avcılar’da özel ölçü mobilya ve anahtar teslim tadilat
          </span>
          <div className="flex items-center gap-5">
            <a
              href={telLink()}
              className="flex items-center gap-1.5 text-white/90 transition-colors hover:text-gold-light"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              {site.phone}
            </a>
            <span className="text-white/30">|</span>
            <span className="text-white/80">{site.address.district} / İstanbul</span>
          </div>
        </div>
      </div>

      <nav
        className="container-px flex items-center justify-between"
        style={{ height: 'var(--header-h)' }}
        aria-label="Ana menü"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label={`${site.name} ana sayfa`}
        >
          <span className="relative block h-11 w-[3.5rem] shrink-0 lg:h-12 lg:w-[4rem]">
            <Image
              src="/logo.png"
              alt={`${site.name} logo`}
              fill
              sizes="64px"
              className="object-contain"
              priority
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-display text-[17px] font-bold tracking-tight text-ink-900 lg:text-lg">
              Topcu Mobilya
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
              İmalat · 2005
            </span>
          </span>
        </Link>

        {/* Masaüstü menü (geniş ekran ≥1280px) */}
        <ul className="hidden flex-1 items-center justify-center gap-0.5 pl-6 xl:flex 2xl:gap-1.5 2xl:pl-10">
          {mainNav.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block whitespace-nowrap rounded-md px-2.5 py-2 text-[14.5px] font-medium transition-colors 2xl:px-3 ${
                    active
                      ? 'text-gold-dark'
                      : 'text-ink-700 hover:bg-ink-900/5 hover:text-ink-900'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Sağ aksiyonlar (geniş ekran) */}
        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <a
            href={telLink()}
            className="btn-outline !hidden !min-h-[44px] !px-4 text-sm 2xl:!inline-flex"
          >
            <PhoneIcon className="h-4 w-4" />
            Hemen Ara
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !min-h-[44px] !px-4 text-sm"
          >
            Teklif Al
          </a>
        </div>

        {/* Orta/küçük ekran: hızlı ara + hamburger */}
        <div className="flex items-center gap-1.5 xl:hidden">
          <a
            href={telLink()}
            aria-label="Hemen ara"
            className="flex h-11 w-11 items-center justify-center rounded-md bg-gold text-ink-900"
          >
            <PhoneIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-ink-900/15 text-ink-900"
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobil / orta ekran menü paneli */}
      <div
        className={`xl:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        {/* Karartma */}
        <div
          className={`fixed inset-0 top-[var(--header-h)] z-40 bg-ink-900/40 transition-opacity duration-200 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setOpen(false)}
        />
        {/* Panel */}
        <div
          className={`fixed inset-x-0 top-[var(--header-h)] z-40 max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-ink-900/10 bg-white transition-transform duration-200 ${
            open ? 'translate-y-0' : '-translate-y-2 opacity-0'
          }`}
        >
          <ul className="container-px flex flex-col py-2">
            {mainNav.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href} className="border-b border-ink-900/5 last:border-0">
                  <Link
                    href={item.href}
                    className={`flex min-h-[52px] items-center text-[16px] font-medium ${
                      active ? 'text-gold-dark' : 'text-ink-800'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="container-px grid grid-cols-2 gap-2 pb-5 pt-2">
            <a href={telLink()} className="btn-dark">
              <PhoneIcon className="h-4 w-4" />
              Ara
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
