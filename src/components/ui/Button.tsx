import { cn } from '@/lib/cn';
import Link from 'next/link';
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode
} from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 ease-premium disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary:
    'bg-ink text-white hover:bg-[#222] active:translate-y-0.5 shadow-sm hover:shadow-md',
  secondary:
    'bg-transparent text-ink border border-border-strong hover:bg-surface-muted active:translate-y-0.5',
  ghost:
    'bg-transparent text-ink hover:text-accent-hover underline-offset-4 hover:underline'
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-small',
  md: 'h-11 px-5 text-body',
  lg: 'h-12 px-6 text-body-lg'
};

function classes(variant: Variant, size: Size, className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={classes(variant, size, className)}
    >
      {children}
    </button>
  );
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  href: string;
  external?: boolean;
  children: ReactNode;
};

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  href,
  external,
  children,
  ...rest
}: ButtonLinkProps) {
  if (external) {
    return (
      <a
        {...rest}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes(variant, size, className)}
      >
        {children}
      </a>
    );
  }
  return (
    <Link {...rest} href={href} className={classes(variant, size, className)}>
      {children}
    </Link>
  );
}
