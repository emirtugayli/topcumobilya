import Image from 'next/image';
import Link from 'next/link';
import type { ServiceContent } from '@/data/serviceContent';
import { services } from '@/data/services';
import { CheckIcon, ArrowRightIcon } from './icons';
import { whatsappLink, telLink, site } from '@/lib/site';
import { PhoneIcon, WhatsAppIcon } from './icons';

export default function ServiceArticle({
  content,
}: {
  content: ServiceContent;
}) {
  const related = services.filter((s) => s.slug !== content.slug);

  return (
    <article className="section bg-white">
      <div className="container-px">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Ana içerik */}
          <div className="lg:col-span-8">
            {/* Giriş + görsel */}
            <div className="prose-tm">
              {content.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div
              className={`mt-8 grid gap-4 ${
                content.images.length > 1 ? 'sm:grid-cols-2' : ''
              }`}
            >
              {content.images.map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-[16/10] overflow-hidden rounded-xl"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Öne çıkanlar */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {content.highlights.map((h) => (
                <div
                  key={h.title}
                  className="flex gap-3 rounded-xl border border-ink-900/10 bg-wood-50 p-4"
                >
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink-900">
                      {h.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-600">{h.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* İçerik blokları */}
            <div className="mt-10 space-y-8">
              {content.blocks.map((block) => (
                <section key={block.h2}>
                  <h2 className="text-xl font-bold text-ink-900 sm:text-2xl">
                    {block.h2}
                  </h2>
                  <div className="prose-tm mt-3">
                    {block.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Hizmet listesi */}
            {content.bullets && (
              <section className="mt-10 rounded-2xl border border-ink-900/10 bg-ink-900 p-6 sm:p-8">
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  {content.bullets.title}
                </h2>
                <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {content.bullets.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[15px] text-white/85"
                    >
                      <CheckIcon className="h-4 w-4 shrink-0 text-gold-light" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Yan panel */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-5">
              {/* Teklif kartı */}
              <div className="rounded-2xl border border-ink-900/10 bg-wood-50 p-6 shadow-card">
                <h2 className="text-lg font-bold text-ink-900">
                  Ücretsiz Keşif & Teklif
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  Projenizi konuşalım. Yerinde ölçü alıp size özel, net bir fiyat
                  teklifi hazırlayalım.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={whatsappLink(
                      `Merhaba, ${content.h1} hakkında bilgi ve teklif almak istiyorum.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    WhatsApp’tan Yaz
                  </a>
                  <a href={telLink()} className="btn-dark w-full">
                    <PhoneIcon className="h-5 w-5" />
                    {site.phone}
                  </a>
                </div>
                <p className="mt-4 text-xs text-ink-500">
                  Hizmet bölgeleri: {site.areas.slice(0, 4).join(', ')} ve İstanbul
                  geneli.
                </p>
              </div>

              {/* Diğer hizmetler */}
              <div className="rounded-2xl border border-ink-900/10 bg-white p-6 shadow-card">
                <h2 className="text-lg font-bold text-ink-900">Diğer Hizmetler</h2>
                <ul className="mt-4 divide-y divide-ink-900/5">
                  {related.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={s.href}
                        className="group flex items-center justify-between gap-3 py-3 text-[15px] font-medium text-ink-800 transition-colors hover:text-gold-dark"
                      >
                        {s.shortTitle}
                        <ArrowRightIcon className="h-4 w-4 text-ink-400 transition-transform group-hover:translate-x-1 group-hover:text-gold-dark" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
