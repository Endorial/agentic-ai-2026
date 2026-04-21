import { siteConfig } from '@/lib/site-config';

/**
 * Schema.org Organization JSON-LD. Helps Google display a rich result
 * for the company name / logo. Single-source-of-truth via siteConfig.
 */
export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    sameAs: [siteConfig.social.linkedin, siteConfig.social.x],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: siteConfig.contactEmail,
      availableLanguage: ['English']
    }
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify is safe here — no user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
