'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useTranslations } from 'next-intl';
import {
  submitContact,
  type ContactFormState
} from '@/app/[locale]/actions';
import { Input, Textarea, Label, FieldError } from '../ui/Field';
import { Button } from '../ui/Button';
import { Check } from 'lucide-react';

const initialState: ContactFormState = { status: 'idle' };

function SubmitButton() {
  const t = useTranslations('contact');
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="md" disabled={pending}>
      {pending ? t('form.submitting') : t('form.submit')}
    </Button>
  );
}

export function ContactForm() {
  const t = useTranslations('contact');
  const [state, formAction] = useActionState(submitContact, initialState);

  if (state.status === 'success') {
    return (
      <div
        role="status"
        className="rounded-xl border border-border bg-surface p-8 shadow-sm"
      >
        <div
          className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-subtle text-accent-hover"
          aria-hidden="true"
        >
          <Check className="h-5 w-5" />
        </div>
        <h3 className="font-serif text-h3 text-ink">
          {t('form.successTitle')}
        </h3>
        <p className="mt-3 text-body text-ink-muted">{t('form.successBody')}</p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      noValidate
      className="rounded-xl border border-border bg-surface p-8 shadow-sm"
    >
      <div className="grid gap-5">
        <div>
          <Label htmlFor="name">{t('form.name')}</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            required
            invalid={Boolean(state.fieldErrors?.name)}
            aria-describedby={state.fieldErrors?.name ? 'name-error' : undefined}
          />
          {state.fieldErrors?.name && (
            <FieldError id="name-error">{state.fieldErrors.name}</FieldError>
          )}
        </div>

        <div>
          <Label htmlFor="email">{t('form.email')}</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            invalid={Boolean(state.fieldErrors?.email)}
            aria-describedby={
              state.fieldErrors?.email ? 'email-error' : undefined
            }
          />
          {state.fieldErrors?.email && (
            <FieldError id="email-error">{state.fieldErrors.email}</FieldError>
          )}
        </div>

        <div>
          <Label htmlFor="company">{t('form.company')}</Label>
          <Input
            id="company"
            name="company"
            autoComplete="organization"
            required
            invalid={Boolean(state.fieldErrors?.company)}
            aria-describedby={
              state.fieldErrors?.company ? 'company-error' : undefined
            }
          />
          {state.fieldErrors?.company && (
            <FieldError id="company-error">
              {state.fieldErrors.company}
            </FieldError>
          )}
        </div>

        <div>
          <Label htmlFor="message">{t('form.message')}</Label>
          <Textarea
            id="message"
            name="message"
            placeholder={t('form.messagePlaceholder')}
            required
            invalid={Boolean(state.fieldErrors?.message)}
            aria-describedby={
              state.fieldErrors?.message ? 'message-error' : undefined
            }
          />
          {state.fieldErrors?.message && (
            <FieldError id="message-error">
              {state.fieldErrors.message}
            </FieldError>
          )}
        </div>

        {/* Honeypot — hidden from humans, bots tend to fill it. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[-10000px] top-auto h-px w-px overflow-hidden"
        >
          <label>
            Website
            <input
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
        </div>

        {state.status === 'error' && !state.fieldErrors && state.message && (
          <p role="alert" className="text-small text-[#B91C1C]">
            {state.message}
          </p>
        )}

        <div className="mt-2 flex items-center justify-end">
          <SubmitButton />
        </div>
      </div>
    </form>
  );
}
