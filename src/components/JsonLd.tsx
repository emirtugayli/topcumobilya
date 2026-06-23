import { jsonLd } from '@/lib/schema';

/** Sayfaya JSON-LD yapısal verisini güvenli şekilde ekler. */
export default function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify çıktısı schema.ts içinde escape ediliyor
      dangerouslySetInnerHTML={jsonLd(data)}
    />
  );
}
