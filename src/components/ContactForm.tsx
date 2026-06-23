'use client';

import { useState } from 'react';
import { site } from '@/lib/site';
import { WhatsAppIcon } from './icons';

const serviceOptions = [
  'Mutfak Dolabı',
  'Banyo Dolabı',
  'Oda Kapısı',
  'Anahtar Teslim Tadilat',
  'Gardırop / Vestiyer',
  'Diğer / Özel Ölçü Mobilya',
];

/**
 * Hızlı teklif formu — backend gerektirmez.
 * Form bilgilerini biçimlendirip WhatsApp üzerinden firmaya iletir.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: serviceOptions[0],
    district: '',
    message: '',
  });

  const update =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      'Merhaba, web sitesi üzerinden teklif talebi:',
      `• Ad Soyad: ${form.name}`,
      `• Telefon: ${form.phone}`,
      `• Hizmet: ${form.service}`,
      form.district ? `• İlçe/Bölge: ${form.district}` : '',
      form.message ? `• Mesaj: ${form.message}` : '',
    ].filter(Boolean);
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const inputCls =
    'w-full min-h-[50px] rounded-lg border border-ink-900/15 bg-white px-4 text-[15px] text-ink-900 placeholder:text-ink-400 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30';

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink-800">
            Ad Soyad <span className="text-gold-dark">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={update('name')}
            placeholder="Adınız Soyadınız"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-ink-800">
            Telefon <span className="text-gold-dark">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={update('phone')}
            placeholder="05XX XXX XX XX"
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-ink-800">
            Hizmet
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={update('service')}
            className={inputCls}
          >
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="district" className="mb-1.5 block text-sm font-medium text-ink-800">
            İlçe / Bölge
          </label>
          <input
            id="district"
            name="district"
            type="text"
            value={form.district}
            onChange={update('district')}
            placeholder="Örn. Avcılar"
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink-800">
          Mesajınız
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={update('message')}
          placeholder="Projeniz hakkında kısaca bilgi verin (ölçü, model, beklentiler...)"
          className={`${inputCls} min-h-[120px] resize-y py-3`}
        />
      </div>

      <button type="submit" className="btn-whatsapp w-full text-base">
        <WhatsAppIcon className="h-5 w-5" />
        WhatsApp ile Teklif Gönder
      </button>

      {sent && (
        <p className="rounded-lg bg-[#25D366]/10 px-4 py-3 text-center text-sm font-medium text-[#1a7a42]">
          WhatsApp uygulaması açılıyor. Mesajınızı göndererek talebinizi
          iletebilirsiniz. En kısa sürede dönüş yapacağız.
        </p>
      )}

      <p className="text-center text-xs text-ink-500">
        Formu göndererek talebiniz WhatsApp üzerinden firmamıza iletilir. Bilgileriniz
        üçüncü kişilerle paylaşılmaz.
      </p>
    </form>
  );
}
