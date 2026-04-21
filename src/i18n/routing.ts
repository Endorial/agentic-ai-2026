import { defineRouting } from 'next-intl/routing';

/**
 * next-intl routing config.
 *
 * Right now English is the only shipped locale. French and Spanish
 * message files exist in `/messages` as placeholders — to activate
 * them once they're translated, just add their codes to `locales`
 * below. `localePrefix: 'as-needed'` keeps the default locale at `/`
 * (no prefix) and gives other locales a `/fr`, `/es`, … prefix.
 *
 * To add a language end-to-end:
 *   1. Translate `messages/<code>.json`
 *   2. Add the code to `locales` below
 *   3. Add a display label to `localeNames` in `src/lib/site-config.ts`
 */
export const routing = defineRouting({
  // When you're ready: ['en', 'fr', 'es']
  locales: ['en'],
  defaultLocale: 'en',
  localePrefix: 'as-needed'
});

export type Locale = (typeof routing.locales)[number];

/**
 * Type guard: returns true if `value` is one of our configured locales.
 * Replacement for next-intl's `hasLocale` helper, which isn't exported
 * by every version of the package — this version is framework-agnostic.
 */
export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === 'string' &&
    (routing.locales as readonly string[]).includes(value)
  );
}
