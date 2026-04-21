'use server';

import { z } from 'zod';
import { getTranslations } from 'next-intl/server';

/**
 * Contact form server action.
 *
 * Validation runs server-side with zod. Delivery uses Resend if
 * `RESEND_API_KEY` is configured — otherwise it logs the submission
 * so the form stays usable during local dev without email credentials.
 *
 * No database is touched. No user data is persisted beyond the email
 * we send to ourselves.
 */

export type ContactFormState = {
  status: 'idle' | 'success' | 'error';
  fieldErrors?: Partial<Record<'name' | 'email' | 'company' | 'message', string>>;
  message?: string;
};

export async function submitContact(
  _prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const t = await getTranslations('contact');

  const schema = z.object({
    name: z.string().trim().min(1, t('validation.name')),
    email: z.string().trim().email(t('validation.email')),
    company: z.string().trim().min(1, t('validation.company')),
    message: z.string().trim().min(10, t('validation.message')),
    // Honeypot — should always be empty. If bots fill it we silently
    // pretend success and drop the submission.
    website: z.string().optional()
  });

  const parsed = schema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    company: formData.get('company'),
    message: formData.get('message'),
    website: formData.get('website')
  });

  if (!parsed.success) {
    const fieldErrors: ContactFormState['fieldErrors'] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<ContactFormState['fieldErrors']>;
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: 'error', fieldErrors, message: t('form.errorBody') };
  }

  // Honeypot check — drop silently.
  if (parsed.data.website && parsed.data.website.length > 0) {
    return { status: 'success' };
  }

  const { name, email, company, message } = parsed.data;

  try {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_INBOX ?? 'hello@lumenautomations.com';
    const from = process.env.CONTACT_FROM ??
      'Lumen Automations <hello@lumenautomations.com>';

    if (!apiKey) {
      // Dev fallback — log so the developer sees the payload.
      // eslint-disable-next-line no-console
      console.info('[contact] RESEND_API_KEY not set — logging submission:', {
        name,
        email,
        company,
        message
      });
      return { status: 'success' };
    }

    const { Resend } = await import('resend');
    const resend = new Resend(apiKey);

    const subject = `New inquiry from ${name} (${company})`;
    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company}`,
      '',
      message
    ].join('\n');

    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject,
      text
    });

    if (error) {
      // eslint-disable-next-line no-console
      console.error('[contact] Resend error:', error);
      return { status: 'error', message: t('form.errorBody') };
    }

    return { status: 'success' };
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[contact] unexpected error:', err);
    return { status: 'error', message: t('form.errorBody') };
  }
}
