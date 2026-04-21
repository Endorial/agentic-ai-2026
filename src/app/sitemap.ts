import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return routing.locales.map((locale) => ({
    url:
      locale === routing.defaultLocale
        ? `${siteConfig.url}/`
        : `${siteConfig.url}/${locale}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: locale === routing.defaultLocale ? 1 : 0.8
  }));
}
