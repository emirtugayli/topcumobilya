import SectionHeading from '@/components/SectionHeading';
import { testimonials, reviewSummary } from '@/data/testimonials';
import { StarIcon } from '@/components/icons';

function Stars({ count = 5 }: { count?: number }) {
  return (
    <span className="flex text-gold" aria-label={`${count} / 5 puan`}>
      {Array.from({ length: count }).map((_, i) => (
        <StarIcon key={i} className="h-4 w-4" />
      ))}
    </span>
  );
}

export default function Testimonials() {
  return (
    <section id="yorumlar" className="section bg-white">
      <div className="container-px">
        <SectionHeading
          eyebrow="Müşteri Yorumları"
          title="Müşterilerimiz Ne Diyor?"
          description="Memnuniyetiniz en büyük referansımız. İşte bizimle çalışan müşterilerimizin görüşleri."
        />

        {/* Google puan özeti */}
        <div className="mx-auto mt-8 flex max-w-md flex-col items-center gap-3 rounded-xl border border-ink-900/10 bg-wood-50 p-5 sm:flex-row sm:justify-center sm:gap-5">
          <div className="flex items-center gap-2">
            <span className="font-display text-4xl font-bold text-ink-900">
              {reviewSummary.ratingValue.toFixed(1)}
            </span>
            <div>
              <Stars />
              <p className="mt-0.5 text-xs text-ink-600">
                {reviewSummary.reviewCount}+ değerlendirme
              </p>
            </div>
          </div>
          <span className="hidden h-10 w-px bg-ink-900/10 sm:block" />
          <p className="text-center text-sm text-ink-600 sm:text-left">
            Google ve müşteri yorumlarında <br className="hidden sm:block" />
            <span className="font-semibold text-ink-900">5 üzerinden 5.0</span>{' '}
            memnuniyet
          </p>
        </div>

        {/* Yorum kartları */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col rounded-xl border border-ink-900/10 bg-white p-6 shadow-card"
            >
              <Stars count={t.rating} />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-700">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-ink-900/5 pt-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 font-display text-base font-bold text-gold-dark">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink-900">
                    {t.name}
                  </span>
                  <span className="block text-xs text-ink-600">
                    {t.location} · {t.service}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
