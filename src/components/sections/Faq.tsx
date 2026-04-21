import { useTranslations } from 'next-intl';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { Plus } from 'lucide-react';

const items = ['q1', 'q2', 'q3', 'q4', 'q5'] as const;

export function Faq() {
  const t = useTranslations('faq');

  return (
    <Section id="faq" variant="muted">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1fr_1.5fr] md:gap-20">
          <div>
            <p className="text-micro font-medium uppercase tracking-[0.08em] text-ink-muted">
              {t('eyebrow')}
            </p>
            <h2 className="mt-4 font-serif text-h2 text-ink">
              {t('headline')}
            </h2>
          </div>

          <div className="divide-y divide-border border-t border-border">
            {items.map((key) => (
              <details
                key={key}
                className="group py-6"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-ink">
                  <span className="font-medium text-body">
                    {t(`items.${key}.q`)}
                  </span>
                  <Plus
                    aria-hidden="true"
                    className="mt-1 h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 ease-premium group-open:rotate-45"
                  />
                </summary>
                <p className="mt-4 max-w-prose text-body text-ink-muted">
                  {t(`items.${key}.a`)}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
