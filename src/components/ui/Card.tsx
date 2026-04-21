import { cn } from '@/lib/cn';
import type { HTMLAttributes } from 'react';

export function Card({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={cn(
        'rounded-xl border border-border bg-surface p-8 shadow-sm transition-all duration-200 ease-premium hover:-translate-y-0.5 hover:shadow-md',
        className
      )}
    />
  );
}
