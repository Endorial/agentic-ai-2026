'use client';

import { useTranslations } from 'next-intl';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';

const keys = ['a', 'b', 'c', 'd', 'e', 'f', 'g'] as const;

export function Outcomes() {
  const t = useTranslations('outcomes');

  return (
    <Section id="outcomes">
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

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {keys.map((key) => (
            <Card key={key}>
              <h3 className="font-serif text-h3 text-ink">
                {t(`items.${key}.title`)}
              </h3>
              <p className="mt-4 text-body text-ink-muted">
                {t(`items.${key}.body`)}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
