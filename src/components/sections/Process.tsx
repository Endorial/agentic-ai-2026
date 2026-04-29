'use client';

import { useTranslations } from 'next-intl';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';

const steps = ['bottleneck', 'build', 'maintain'] as const;

export function Process() {
  const t = useTranslations('process');

  return (
    <Section id="process">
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

        <ol className="mt-14 space-y-10 md:space-y-14">
          {steps.map((step, i) => (
            <li
              key={step}
              className="grid grid-cols-[auto_1fr] items-start gap-6 border-t border-border pt-10 md:grid-cols-[72px_1fr] md:gap-10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border-strong bg-surface font-serif text-xl text-ink">
                {t(`steps.${step}.num`)}
              </div>
              <div>
                <h3 className="font-serif text-h3 text-ink">
                  {t(`steps.${step}.title`)}
                </h3>
                <p className="mt-4 max-w-prose text-body text-ink-muted">
                  {t(`steps.${step}.body`)}
                </p>
                <span className="sr-only">
                  Step {i + 1} of {steps.length}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
