import { getRequestConfig } from 'next-intl/server';
import { routing, isLocale } from './routing';

/**
 * Resolves the locale for the current request and loads its messages.
 * Falls back to the default locale (English) for any unknown code.
 */
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = isLocale(requested) ? requested : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  };
});
