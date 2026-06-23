import Breadcrumbs, { type Crumb } from './Breadcrumbs';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  crumbs: Crumb[];
}

/** İç sayfalar için koyu, kompakt başlık alanı + breadcrumb. */
export default function PageHero({ title, subtitle, crumbs }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink-900">
      {/* Ahşap dokulu hafif degrade */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-wood-900 via-ink-900 to-ink-900"
      />
      <div
        aria-hidden
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
      />
      <div className="container-px relative py-10 sm:py-14 lg:py-16">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-white/70 sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
