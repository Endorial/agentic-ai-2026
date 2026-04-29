/**
 * Single source of truth for brand-level constants. Change these and
 * the whole site updates — metadata, footer, structured data, etc.
 */
export const siteConfig = {
  name: 'Lumen Automations',
  shortName: 'Lumen',
  tagline: 'AI automation studio',
  description:
    'Lumen builds practical systems that capture leads, automate follow-up, reduce manual admin work, and keep your business running more consistently without relying on memory.',
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ??
    'https://lumenautomations.com',
  calendlyUrl:
    process.env.NEXT_PUBLIC_CALENDLY_URL ??
    'https://calendly.com/your-handle/intro',
  contactEmail: 'hello@lumenautomations.com',
  social: {
    linkedin: 'https://linkedin.com/company/lumen-automations',
    x: 'https://x.com/lumen_auto'
  }
} as const;

/**
 * Display labels for every locale we MIGHT ever ship. The locale
 * switcher only shows the ones that are also in `routing.locales`.
 */
export const localeNames: Record<string, string> = {
  en: 'English',
  fr: 'Français',
  es: 'Español'
};
