'use client';

import { useTranslations } from 'next-intl';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { ButtonLink } from '../ui/Button';
import { siteConfig } from '@/lib/site-config';
import { ArrowUpRight } from 'lucide-react';

export function NextStep() {
  const t = useTranslations('nextStep');

  return (
    <Section variant="muted" className="border-t border-border">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-micro font-medium uppercase tracking-[0.08em] text-ink-muted">
            {t('eyebrow')}
          </p>
          <h2 className="mt-4 font-serif text-h2 text-ink">{t('headline')}</h2>
          <p className="mx-auto mt-5 max-w-prose text-body-lg text-ink-muted">
            {t('subhead')}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <ButtonLink href="/about" variant="secondary" size="lg">
              {t('aboutCta')}
            </ButtonLink>
            <ButtonLink
              href={siteConfig.calendlyUrl}
              external
              variant="primary"
              size="lg"
            >
              {t('bookCta')}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
