'use client';

import { useTranslations } from 'next-intl';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';

const founders = ['a', 'b'] as const;

export function About() {
  const t = useTranslations('about');

  return (
    <Section id="about">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-20">
          <div>
            <p className="text-micro font-medium uppercase tracking-[0.08em] text-ink-muted">
              {t('eyebrow')}
            </p>
            <h2 className="mt-4 font-serif text-h2 text-ink">
              {t('headline')}
            </h2>
          </div>
          <div>
            <p className="text-body-lg text-ink">{t('body')}</p>

            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {founders.map((key) => (
                <div key={key}>
                  {/* Square avatar placeholder. Drop a real portrait at
                      /public/founders/<name>.jpg and swap the <div> for an
                      <Image src=... />. */}
                  <div
                    aria-hidden="true"
                    className="mb-4 aspect-square w-full rounded-lg bg-surface-muted"
                  />
                  <p className="font-serif text-body-lg text-ink">
                    {t(`founders.${key}.name`)}
                  </p>
                  <p className="text-micro font-medium uppercase tracking-[0.08em] text-ink-muted">
                    {t(`founders.${key}.role`)}
                  </p>
                  <p className="mt-3 text-small text-ink-muted">
                    {t(`founders.${key}.bio`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
