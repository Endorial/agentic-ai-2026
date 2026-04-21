import { useTranslations } from 'next-intl';
import { Container } from '../ui/Container';
import { ButtonLink } from '../ui/Button';
import { siteConfig } from '@/lib/site-config';
import { ArrowUpRight } from 'lucide-react';

export function Hero() {
  const t = useTranslations('hero');

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-lumen-veil pt-20 md:pt-28"
    >
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-micro font-medium uppercase tracking-[0.08em] text-ink-muted">
            {t('eyebrow')}
          </p>

          <h1 className="mt-6 font-serif text-[3rem] leading-[1.05] tracking-[-0.02em] text-ink md:text-display">
            {t('headlineLead')}{' '}
            <em className="italic text-ink">{t('headlineEmph')}</em>{' '}
            {t('headlineTail')}
          </h1>

          <p className="mx-auto mt-8 max-w-prose text-body-lg text-ink-muted">
            {t('subhead')}
          </p>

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
            <ButtonLink href="#process" variant="secondary" size="lg">
              {t('secondaryCta')}
            </ButtonLink>
          </div>
        </div>
      </Container>

      <Container className="mt-20 md:mt-28">
        <p className="border-t border-border pt-6 text-center text-small text-ink-muted">
          {t('trustLabel')}
        </p>
      </Container>
    </section>
  );
}
