import { cn } from '@/lib/cn';
import type { HTMLAttributes } from 'react';

type SectionProps = HTMLAttributes<HTMLElement> & {
  variant?: 'default' | 'muted';
};

export function Section({
  className,
  variant = 'default',
  ...props
}: SectionProps) {
  return (
    <section
      {...props}
      className={cn(
        'section-y',
        variant === 'muted' && 'bg-surface-muted',
        className
      )}
    />
  );
}
