'use client';

import { useTranslations } from 'next-intl';
import { Container } from '../ui/Container';
import { ButtonLink } from '../ui/Button';
import { siteConfig } from '@/lib/site-config';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

const winKeys = ['a', 'b', 'c'] as const;

export function Hero() {
  const t = useTranslations('hero');

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-lumen-veil pb-16 pt-20 md:pb-24 md:pt-28"
    >
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-micro font-medium uppercase tracking-[0.08em] text-ink-muted">
            {t('eyebrow')}
          </p>

          <h1 className="mt-6 font-serif text-[2.75rem] leading-[1.08] tracking-[-0.02em] text-ink sm:text-[3.25rem] md:text-display">
            <span className="block sm:inline">{t('headlineLead')}</span>{' '}
            <em className="italic text-ink">{t('headlineEmph')}</em>
          </h1>

          <p className="mx-auto mt-8 max-w-prose text-body-lg text-ink-muted">
            {t('subhead')}
          </p>

          <ul className="mx-auto mt-10 flex max-w-xl flex-col gap-3 text-left sm:max-w-none sm:flex-row sm:justify-center sm:gap-6 sm:text-center">
            {winKeys.map((key) => (
              <li
                key={key}
                className="flex-1 rounded-lg border border-border bg-surface/80 px-4 py-3 text-small font-medium text-ink shadow-sm backdrop-blur-sm sm:py-3.5"
              >
                {t(`wins.${key}`)}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <ButtonLink
              href={siteConfig.calendlyUrl}
              external
              variant="primary"
              size="lg"
            >
              {t('primaryCta')}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/#problems" variant="secondary" size="lg">
              {t('secondaryCta')}
            </ButtonLink>
          </div>

          <div className="mx-auto mt-10 max-w-prose space-y-3 text-small text-ink-muted">
            <p>{t('taglineA')}</p>
            <p className="font-medium text-ink">{t('taglineB')}</p>
          </div>

          <a
            href="/#outcomes"
            className="mt-12 inline-flex items-center gap-2 text-micro font-medium uppercase tracking-[0.08em] text-ink-muted transition-colors hover:text-ink"
          >
            {t('scrollHint')}
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
