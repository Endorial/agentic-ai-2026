import { cn } from '@/lib/cn';
import type {
  InputHTMLAttributes,
  LabelHTMLAttributes,
  TextareaHTMLAttributes
} from 'react';

const fieldBase =
  'block w-full rounded-md border bg-surface px-4 py-3 text-body text-ink placeholder:text-ink-subtle transition-colors duration-150 ease-premium focus:outline-none focus:border-ink focus-visible:ring-0';

const fieldState = {
  default: 'border-border hover:border-border-strong',
  error: 'border-[#B91C1C]'
};

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
};

export function Input({ invalid, className, ...props }: InputProps) {
  return (
    <input
      {...props}
      aria-invalid={invalid || undefined}
      className={cn(
        fieldBase,
        invalid ? fieldState.error : fieldState.default,
        className
      )}
    />
  );
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  invalid?: boolean;
};

export function Textarea({ invalid, className, ...props }: TextareaProps) {
  return (
    <textarea
      {...props}
      aria-invalid={invalid || undefined}
      className={cn(
        fieldBase,
        'min-h-[140px] resize-y',
        invalid ? fieldState.error : fieldState.default,
        className
      )}
    />
  );
}

type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      {...props}
      className={cn(
        'mb-2 block text-small font-medium text-ink',
        className
      )}
    />
  );
}

export function FieldHint({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      {...props}
      className={cn('mt-1.5 text-small text-ink-muted', className)}
    />
  );
}

export function FieldError({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      {...props}
      role="alert"
      className={cn('mt-1.5 text-small text-[#B91C1C]', className)}
    />
  );
}
