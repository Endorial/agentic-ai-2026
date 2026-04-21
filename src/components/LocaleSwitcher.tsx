'use client';

import { useLocale } from 'next-intl';
import { useTransition } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { localeNames } from '@/lib/site-config';
import { cn } from '@/lib/cn';

export function LocaleSwitcher({ className }: { className?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const active = useLocale() as Locale;
  const [isPending, startTransition] = useTransition();

  function onChange(next: Locale) {
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 text-small text-ink-muted',
        isPending && 'opacity-50',
        className
      )}
      role="group"
      aria-label="Language"
    >
      {routing.locales.map((code, i) => (
        <span key={code} className="inline-flex items-center">
          {i > 0 && <span className="mx-1 text-ink-subtle">·</span>}
          <button
            type="button"
            onClick={() => onChange(code)}
            aria-current={active === code ? 'true' : undefined}
            className={cn(
              'rounded-sm px-1 transition-colors',
              active === code
                ? 'text-ink font-medium'
                : 'hover:text-ink'
            )}
          >
            {localeNames[code]}
          </button>
        </span>
      ))}
    </div>
  );
}
