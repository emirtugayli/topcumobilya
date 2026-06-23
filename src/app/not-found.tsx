import Link from 'next/link';
import type { Metadata } from 'next';
import { mainNav } from '@/data/navigation';

export const metadata: Metadata = {
  title: 'Sayfa Bulunamadı',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-ink-900">
      <div className="container-px flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <span className="font-display text-7xl font-bold text-gold sm:text-8xl">
          404
        </span>
        <h1 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
          Aradığınız sayfa bulunamadı
        </h1>
        <p className="mt-3 max-w-md text-white/65">
          Sayfa taşınmış veya kaldırılmış olabilir. Aşağıdaki bağlantılardan devam
          edebilirsiniz.
        </p>
        <Link href="/" className="btn-primary mt-8">
          Ana Sayfaya Dön
        </Link>
        <nav className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          {mainNav
            .filter((i) => i.href !== '/')
            .map((i) => (
              <Link
                key={i.href}
                href={i.href}
                className="text-white/60 transition-colors hover:text-gold-light"
              >
                {i.label}
              </Link>
            ))}
        </nav>
      </div>
    </section>
  );
}
