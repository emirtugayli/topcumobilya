# Topcu Mobilya İmalat — Kurumsal Web Sitesi

Avcılar merkezli **Topcu Mobilya İmalat** için Next.js 15 (App Router), TypeScript ve
TailwindCSS ile geliştirilmiş, SEO ve mobil odaklı, üretime hazır kurumsal web sitesi.

## Özellikler

- **Next.js 15 App Router** + **TypeScript** + **TailwindCSS**
- Sunucu tarafı render (SSR) ve statik üretim
- Mobil öncelikli (mobile-first) tasarım — 320px’ten masaüstüne kusursuz
- Sticky header, mobil hamburger menü, yüzen WhatsApp + alt sabit aksiyon çubuğu
- Premium siyah / beyaz / koyu ahşap + altın vurgu tema
- Filtrelenebilir referans projeler galerisi + lightbox
- WhatsApp’a bağlı hızlı teklif formu (backend gerektirmez)
- Google Maps embed, telefon ve WhatsApp tıkla-ara butonları
- **SEO:** benzersiz title/description, canonical, Open Graph, Twitter Card,
  `sitemap.xml`, `robots.txt`, PWA manifest
- **Yapısal veri (JSON-LD):** LocalBusiness, Service, FAQPage, BreadcrumbList,
  WebSite, AggregateRating
- Lazy-loading görseller, AVIF/WebP, uzun süreli cache başlıkları

## Sayfalar

| Sayfa | Yol |
| --- | --- |
| Ana Sayfa | `/` |
| Hakkımızda | `/hakkimizda` |
| Mutfak Dolabı | `/mutfak-dolabi` |
| Banyo Dolabı | `/banyo-dolabi` |
| Oda Kapıları | `/oda-kapilari` |
| Anahtar Teslim Tadilat | `/anahtar-teslim-tadilat` |
| İletişim | `/iletisim` |

## Kurulum

```bash
npm install
npm run dev      # http://localhost:3000
```

Üretim derlemesi:

```bash
npm run build
npm run start
```

## Yapılandırma

Tüm firma bilgileri tek dosyada toplanmıştır: [`src/lib/site.ts`](src/lib/site.ts)
(telefon, adres, çalışma saatleri, hizmet bölgeleri, sosyal medya).

Alan adını ayarlamak için `.env.example` dosyasını `.env.local` olarak kopyalayın:

```
NEXT_PUBLIC_SITE_URL=https://www.topcumobilya.com
```

Bu değer canonical URL, sitemap, robots ve Open Graph etiketlerinde kullanılır.

## İçeriği Güncelleme

- **Hizmet metinleri:** `src/data/serviceContent.ts`
- **Galeri görselleri:** `public/images/projeler/` + `src/data/gallery.ts`
- **Yorumlar:** `src/data/testimonials.ts`
- **SSS:** `src/data/faqs.ts`

## Deploy

[Vercel](https://vercel.com) önerilir: depoyu içe aktarın, `NEXT_PUBLIC_SITE_URL`
ortam değişkenini ekleyin ve deploy edin. Alternatif olarak Node.js destekleyen
herhangi bir platformda `npm run build && npm run start` ile çalışır.

> Yayına aldıktan sonra Google Search Console’a alan adını ekleyip
> `https://alanadiniz.com/sitemap.xml` adresini göndermeyi unutmayın.
