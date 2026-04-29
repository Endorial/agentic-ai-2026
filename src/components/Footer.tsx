'use client';

import { useTranslations } from 'next-intl';
import { Container } from './ui/Container';
import { Logo } from './Logo';
import { siteConfig } from '@/lib/site-config';

export function Footer() {
  const t = useTranslations('footer');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-prose text-small text-ink-muted">
              {t('blurb')}
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-micro font-medium uppercase tracking-[0.08em] text-ink-muted">
              {t('contact')}
            </h3>
            <ul className="space-y-2 text-small">
              <li>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="text-ink hover:text-accent-hover"
                >
                  {siteConfig.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink hover:text-accent-hover"
                >
                  {t('book')}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-micro font-medium uppercase tracking-[0.08em] text-ink-muted">
              {t('follow')}
            </h3>
            <ul className="space-y-2 text-small">
              <li>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink hover:text-accent-hover"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink hover:text-accent-hover"
                >
                  X
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-small text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.name}. {t('rights')}
          </p>
          <p>{t('built')}</p>
        </div>
      </Container>
    </footer>
  );
}
