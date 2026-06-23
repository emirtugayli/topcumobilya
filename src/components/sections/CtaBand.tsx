import { whatsappLink, telLink, site } from '@/lib/site';
import { PhoneIcon, WhatsAppIcon } from '@/components/icons';

interface CtaBandProps {
  title?: string;
  text?: string;
}

export default function CtaBand({
  title = 'Ücretsiz Keşif İçin Hemen Arayın',
  text = 'Projenizi konuşalım. Avcılar ve çevresinde keşif ve fiyat teklifi tamamen ücretsiz.',
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-ink-900">
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-wood-900 to-ink-900"
      />
      <div
        aria-hidden
        className="absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
      />
      <div className="container-px relative">
        <div className="flex flex-col items-center gap-6 py-14 text-center lg:flex-row lg:justify-between lg:gap-10 lg:py-16 lg:text-left">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-white/70">
              {text}
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp sm:px-8"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp’tan Yaz
            </a>
            <a href={telLink()} className="btn-primary sm:px-8">
              <PhoneIcon className="h-5 w-5" />
              {site.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
