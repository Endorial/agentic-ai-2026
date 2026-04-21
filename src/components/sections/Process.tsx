import { useTranslations } from 'next-intl';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';

const steps = ['discover', 'design', 'deploy', 'evolve'] as const;

export function Process() {
  const t = useTranslations('process');

  return (
    <Section id="process" variant="muted">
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
              className="grid grid-cols-[auto_1fr] items-start gap-6 border-t border-border pt-10 md:grid-cols-[120px_1fr] md:gap-12"
            >
              <div>
                <p className="font-serif text-[2.5rem] italic leading-none text-ink">
                  {t(`steps.${step}.num`)}
                </p>
                <p className="mt-2 text-micro font-medium uppercase tracking-[0.08em] text-ink-muted">
                  {t(`steps.${step}.duration`)}
                </p>
              </div>
              <div>
                <h3 className="font-serif text-h3 text-ink">
                  {t(`steps.${step}.title`)}
                </h3>
                <p className="mt-4 max-w-prose text-body text-ink-muted">
                  {t(`steps.${step}.body`)}
                </p>
              </div>
              {/* keep step count for screen readers even if the list style changes */}
              <span className="sr-only">Step {i + 1} of {steps.length}</span>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
