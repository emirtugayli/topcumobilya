'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { gallery, type GalleryItem } from '@/data/gallery';
import SectionHeading from '@/components/SectionHeading';
import { CloseIcon, ArrowRightIcon } from '@/components/icons';

const categories = ['Tümü', 'Mutfak', 'Vestiyer', 'Banyo', 'Gardırop'] as const;

export default function GallerySection() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('Tümü');
  const [active, setActive] = useState<number | null>(null);

  const items = useMemo(
    () =>
      filter === 'Tümü'
        ? gallery
        : gallery.filter((g) => g.category === filter),
    [filter]
  );

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % items.length)),
    [items.length]
  );
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [active, close, next, prev]);

  const activeItem: GalleryItem | null = active === null ? null : items[active];

  return (
    <section id="projeler" className="section bg-wood-50">
      <div className="container-px">
        <SectionHeading
          eyebrow="Referans Projeler"
          title="Tamamladığımız Bazı Çalışmalar"
          description="Avcılar ve çevresinde hayata geçirdiğimiz mutfak, dolap ve tadilat projelerinden örnekler."
        />

        {/* Kategori filtreleri */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              className={`min-h-[40px] rounded-full px-4 text-sm font-medium transition-colors ${
                filter === c
                  ? 'bg-ink-900 text-white'
                  : 'border border-ink-900/15 bg-white text-ink-700 hover:border-ink-900/40'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Izgara */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((item, i) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActive(i)}
              className="group relative aspect-square overflow-hidden rounded-xl bg-ink-700 text-left"
              aria-label={`${item.title} görselini büyüt`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent opacity-80" />
              <span className="absolute bottom-0 left-0 right-0 p-3">
                <span className="block text-xs font-medium uppercase tracking-wider text-gold-light">
                  {item.category}
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-white">
                  {item.title}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-900/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Kapat"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <CloseIcon className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Önceki"
            className="absolute left-3 flex h-11 w-11 rotate-180 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
          >
            <ArrowRightIcon className="h-6 w-6" />
          </button>

          <figure
            className="relative max-h-[85vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative mx-auto aspect-[4/3] max-h-[80vh] w-auto">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="100vw"
                className="rounded-lg object-contain"
              />
            </div>
            <figcaption className="mt-3 text-center text-sm text-white/80">
              <span className="font-semibold text-gold-light">
                {activeItem.category}
              </span>{' '}
              · {activeItem.title}
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Sonraki"
            className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
          >
            <ArrowRightIcon className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
