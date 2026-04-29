'use client';

import { useTranslations } from 'next-intl';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';

const keys = [
  'missedCall',
  'leadCapture',
  'appointment',
  'review',
  'pipeline',
  'aiRouting'
] as const;

export function Examples() {
  const t = useTranslations('examples');

  return (
    <Section id="examples">
      <Container>
        <div className="max-w-3xl">
          <p className="text-micro font-medium uppercase tracking-[0.08em] text-ink-muted">
            {t('eyebrow')}
          </p>
          <h2 className="mt-4 font-serif text-h2 text-ink">{t('headline')}</h2>
          <p className="mt-5 max-w-prose text-body-lg text-ink-muted">
            {t('subhead')}
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {keys.map((key) => (
            <Card key={key}>
              <h3 className="font-serif text-h3 text-ink">
                {t(`items.${key}.title`)}
              </h3>
              <p className="mt-4 font-mono text-small text-ink-muted">
                {t(`items.${key}.flow`)}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="/#contact"
            className="inline-flex items-center gap-2 text-body font-medium text-ink underline-offset-4 transition-colors hover:text-accent-hover hover:underline"
          >
            {t('cta')}
          </a>
        </div>
      </Container>
    </Section>
  );
}
