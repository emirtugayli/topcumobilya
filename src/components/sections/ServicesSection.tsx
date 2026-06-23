import Link from 'next/link';
import Image from 'next/image';
import SectionHeading from '@/components/SectionHeading';
import { services } from '@/data/services';
import { serviceIcons, ArrowRightIcon, CheckIcon } from '@/components/icons';

export default function ServicesSection() {
  return (
    <section id="hizmetler" className="section bg-white">
      <div className="container-px">
        <SectionHeading
          eyebrow="Hizmetlerimiz"
          title="Tek Çatı Altında Tüm Çözümler"
          description="Mobilya imalatından komple iç tadilata kadar; yaşam alanınızı yenilemek için ihtiyacınız olan her şey."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <article
                key={service.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-ink-900/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-lg"
              >
                <Link
                  href={service.href}
                  className="relative block aspect-[4/3] overflow-hidden"
                  aria-label={service.title}
                >
                  <Image
                    src={service.image}
                    alt={`${service.title} - Avcılar`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/95 text-gold-dark shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-ink-900">
                    <Link href={service.href} className="hover:text-gold-dark">
                      {service.shortTitle}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">
                    {service.excerpt}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {service.features.slice(0, 3).map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-[13px] text-ink-700"
                      >
                        <CheckIcon className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={service.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900 transition-colors hover:text-gold-dark"
                  >
                    Detaylı Bilgi
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
