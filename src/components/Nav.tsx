'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Logo } from './Logo';
import { LocaleSwitcher } from './LocaleSwitcher';
import { ButtonLink } from './ui/Button';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/cn';

export function Nav() {
  const t = useTranslations('nav');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '/#outcomes', label: t('outcomes') },
    { href: '/#problems', label: t('services') },
    { href: '/#process', label: t('process') },
    { href: '/#faq', label: t('faq') }
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-200 ease-premium',
        scrolled
          ? 'border-b border-border bg-bg/80 backdrop-blur-md'
          : 'bg-transparent'
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:px-8">
        <Link href="/" aria-label="Lumen Automations — home">
          <Logo />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-4 sm:flex md:gap-8"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-small text-ink-muted transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <LocaleSwitcher className="hidden sm:inline-flex" />
          <ButtonLink
            href={siteConfig.calendlyUrl}
            external
            size="sm"
            variant="primary"
            className="text-small sm:text-body"
          >
            {t('cta')}
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
