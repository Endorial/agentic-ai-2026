import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return routing.locales.flatMap((locale) => {
    const base =
      locale === routing.defaultLocale
        ? siteConfig.url
        : `${siteConfig.url}/${locale}`;
    return [
      {
        url: `${base}/`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: locale === routing.defaultLocale ? 1 : 0.8
      },
      {
        url: `${base}/about`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: 0.7
      }
    ];
  });
}
