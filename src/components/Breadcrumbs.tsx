import Link from 'next/link';
import JsonLd from './JsonLd';
import { breadcrumbSchema } from '@/lib/schema';

export interface Crumb {
  name: string;
  href: string;
}

/** Görsel + yapısal veri (BreadcrumbList) breadcrumb bileşeni. */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const full: Crumb[] = [{ name: 'Ana Sayfa', href: '/' }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="text-[13px]">
      <JsonLd data={breadcrumbSchema(full)} />
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-white/70">
        {full.map((item, i) => {
          const last = i === full.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              {last ? (
                <span className="font-medium text-gold-light" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.name}
                </Link>
              )}
              {!last && <span className="text-white/30">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
