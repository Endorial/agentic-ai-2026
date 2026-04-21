import { useTranslations } from 'next-intl';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { Bot, Workflow, PlugZap, Compass } from 'lucide-react';

const items = [
  { key: 'agentic', Icon: Bot },
  { key: 'process', Icon: Workflow },
  { key: 'integrations', Icon: PlugZap },
  { key: 'strategy', Icon: Compass }
] as const;

export function Services() {
  const t = useTranslations('services');

  return (
    <Section id="services">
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
          {items.map(({ key, Icon }) => (
            <Card key={key}>
              <div
                className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-md bg-surface-muted text-ink"
                aria-hidden="true"
              >
                <Icon className="h-5 w-5" />
              </div>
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
