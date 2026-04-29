'use client';

import { useTranslations } from 'next-intl';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';

const keys = ['leads', 'calls', 'ai', 'scheduling'] as const;

export function Problems() {
  const t = useTranslations('problems');

  return (
    <Section id="problems" variant="muted">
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

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {keys.map((key) => (
            <Card key={key}>
              <p className="text-2xl" aria-hidden="true">
                {t(`items.${key}.icon`)}
              </p>
              <h3 className="mt-4 font-serif text-h3 text-ink">
                {t(`items.${key}.title`)}
              </h3>
              <p className="mt-4 text-body text-ink-muted">
                {t(`items.${key}.body`)}
              </p>
              <ul className="mt-4 space-y-2 border-t border-border pt-4 text-small text-ink-muted">
                <li className="flex gap-2">
                  <span className="text-ink" aria-hidden="true">
                    •
                  </span>
                  {t(`items.${key}.bullet1`)}
                </li>
                <li className="flex gap-2">
                  <span className="text-ink" aria-hidden="true">
                    •
                  </span>
                  {t(`items.${key}.bullet2`)}
                </li>
              </ul>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
