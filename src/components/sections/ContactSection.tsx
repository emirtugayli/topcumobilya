import ContactForm from '@/components/ContactForm';
import MapEmbed from '@/components/MapEmbed';
import SectionHeading from '@/components/SectionHeading';
import {
  site,
  telLink,
  whatsappLink,
  MAPS_DIRECTIONS_URL,
} from '@/lib/site';
import {
  PhoneIcon,
  WhatsAppIcon,
  MapPinIcon,
  ClockIcon,
} from '@/components/icons';

interface ContactSectionProps {
  showHeading?: boolean;
  showMap?: boolean;
}

export default function ContactSection({
  showHeading = true,
  showMap = true,
}: ContactSectionProps) {
  return (
    <section id="iletisim" className="section bg-white">
      <div className="container-px">
        {showHeading && (
          <SectionHeading
            eyebrow="İletişim"
            title="Ücretsiz Teklif Alın"
            description="Formu doldurun, WhatsApp üzerinden size hızlıca dönüş yapalım. Dilerseniz doğrudan arayabilirsiniz."
          />
        )}

        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Sol: iletişim bilgileri */}
          <div className="space-y-4">
            <a
              href={telLink()}
              className="flex items-start gap-4 rounded-xl border border-ink-900/10 bg-wood-50 p-5 transition-colors hover:border-gold/50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-gold-light">
                <PhoneIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-medium text-ink-600">
                  Telefon
                </span>
                <span className="block text-lg font-bold text-ink-900">
                  {site.phone}
                </span>
                <span className="text-xs text-ink-500">
                  Hafta içi & Cumartesi 08:30 - 19:00
                </span>
              </span>
            </a>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-xl border border-ink-900/10 bg-wood-50 p-5 transition-colors hover:border-gold/50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-white">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-medium text-ink-600">
                  WhatsApp
                </span>
                <span className="block text-lg font-bold text-ink-900">
                  Hemen yazın
                </span>
                <span className="text-xs text-ink-500">
                  Fotoğraf gönderin, hızlı fiyat alın
                </span>
              </span>
            </a>

            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-xl border border-ink-900/10 bg-wood-50 p-5 transition-colors hover:border-gold/50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-gold-light">
                <MapPinIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-medium text-ink-600">
                  Adres
                </span>
                <span className="block font-semibold text-ink-900">
                  {site.address.full}
                </span>
                <span className="text-xs text-ink-500">Yol tarifi için tıklayın</span>
              </span>
            </a>

            <div className="flex items-start gap-4 rounded-xl border border-ink-900/10 bg-wood-50 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-gold-light">
                <ClockIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-medium text-ink-600">
                  Çalışma Saatleri
                </span>
                {site.openingHours.map((o) => (
                  <span key={o.days} className="block text-sm font-semibold text-ink-900">
                    {o.days}: {o.hours}
                  </span>
                ))}
              </span>
            </div>
          </div>

          {/* Sağ: form */}
          <div className="rounded-2xl border border-ink-900/10 bg-white p-6 shadow-card sm:p-8">
            <h3 className="text-xl font-bold text-ink-900">Hızlı Teklif Formu</h3>
            <p className="mt-1.5 text-sm text-ink-600">
              Bilgilerinizi bırakın, en kısa sürede dönüş yapalım.
            </p>
            <div className="mt-5">
              <ContactForm />
            </div>
          </div>
        </div>

        {showMap && (
          <div className="mt-10">
            <MapEmbed className="h-[320px]" />
          </div>
        )}
      </div>
    </section>
  );
}
