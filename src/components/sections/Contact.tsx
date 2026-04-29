'use client';

import { useTranslations } from 'next-intl';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { ContactForm } from './ContactForm';
import { siteConfig } from '@/lib/site-config';
import { ArrowUpRight } from 'lucide-react';

export function Contact() {
  const t = useTranslations('contact');

  return (
    <Section id="contact">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <p className="text-micro font-medium uppercase tracking-[0.08em] text-ink-muted">
              {t('eyebrow')}
            </p>
            <h2 className="mt-4 font-serif text-h2 text-ink">
              {t('headline')}
            </h2>
            <p className="mt-5 max-w-prose text-body-lg text-ink-muted">
              {t('subhead')}
            </p>

            <a
              href={siteConfig.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-body font-medium text-ink underline-offset-4 transition-colors hover:text-accent-hover hover:underline"
            >
              {t('calendlyLabel')}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <p className="mt-8 text-small text-ink-muted">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="underline-offset-4 hover:text-ink hover:underline"
              >
                {siteConfig.contactEmail}
              </a>
            </p>
          </div>

          <ContactForm />
        </div>
      </Container>
    </Section>
  );
}
