import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { mainNav } from '@/data/navigation';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-06-23');

  return mainNav.map((item) => {
    const isHome = item.href === '/';
    return {
      url: `${SITE_URL}${item.href === '/' ? '' : item.href}`,
      lastModified,
      changeFrequency: isHome ? 'weekly' : 'monthly',
      priority: isHome ? 1 : item.href === '/iletisim' ? 0.7 : 0.8,
    };
  });
}
