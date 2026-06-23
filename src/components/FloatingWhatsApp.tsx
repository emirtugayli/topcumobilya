'use client';

import { useEffect, useState } from 'react';
import { whatsappLink, telLink } from '@/lib/site';
import { WhatsAppIcon, PhoneIcon } from './icons';

/**
 * Mobilde sayfanın altına sabitlenen, başparmakla kolay erişilen
 * WhatsApp + Ara çubuğu; masaüstünde sağ altta yüzen WhatsApp butonu.
 */
export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Mobil alt sabit aksiyon çubuğu */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-900/10 bg-white/95 backdrop-blur lg:hidden">
        <div className="grid grid-cols-2 gap-2 px-3 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
          <a href={telLink()} className="btn-dark !min-h-[50px]">
            <PhoneIcon className="h-5 w-5" />
            Hemen Ara
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp !min-h-[50px]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp
          </a>
        </div>
      </div>

      {/* Masaüstü yüzen WhatsApp butonu */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile iletişime geç"
        className={`fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-card-lg transition-all duration-300 hover:scale-105 hover:bg-[#1ebe5b] lg:flex ${
          show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-20" />
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  );
}
