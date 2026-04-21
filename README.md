# Lumen Automations

Marketing site for an AI automation studio. Minimalist, premium aesthetic; Next.js 15 + App Router + `next-intl` so adding French, Spanish, or any other locale is a drop-in change.

No database, no users. Deploys to Vercel in one click.

## Stack

- **Next.js 15** (App Router, React 19, TypeScript strict)
- **next-intl 3** — i18n routing, `/` for English today, `/fr` & `/es` activate when you drop translated JSON in
- **Tailwind CSS 3.4** — design tokens live in `tailwind.config.ts`; visual system documented in `DESIGN_SYSTEM.md`
- **Zod** for contact-form validation
- **Resend** (optional) for contact-form delivery — if `RESEND_API_KEY` is absent, submissions log server-side so dev still works

## Quick start

```bash
# 1. Install
npm install

# 2. Copy the env template
cp .env.example .env.local
# (edit .env.local — at minimum set NEXT_PUBLIC_CALENDLY_URL)

# 3. Run
npm run dev
# → http://localhost:3000
```

Other scripts:

```bash
npm run build       # Production build
npm run start       # Run the built server
npm run lint        # ESLint
npm run typecheck   # tsc --noEmit
```

## Environment variables

Everything is optional for local dev. Production should set all of them.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Absolute URL of the deployed site. Drives canonical, OG, sitemap. |
| `NEXT_PUBLIC_CALENDLY_URL` | Booking link surfaced on hero & contact CTA. |
| `RESEND_API_KEY` | Enables email delivery for the contact form. If unset, submissions are logged instead. |
| `CONTACT_INBOX` | Destination inbox for contact emails. |
| `CONTACT_FROM` | Verified "From" address on your Resend domain. |

## Deploy to Vercel (from GitHub)

1. `git init && git add . && git commit -m "init: Lumen Automations"`
2. Create a GitHub repo and push.
3. Go to **vercel.com → Add new → Project**, import the repo.
4. Framework preset: **Next.js** (auto-detected).
5. Add your env vars in the Vercel project settings (same names as `.env.example`).
6. Deploy.
7. Add your custom domain in **Settings → Domains** and point DNS at Vercel.

Each push to `main` auto-deploys; PRs get preview URLs.

## Adding a language (e.g. French)

The architecture is already wired for multi-locale — activating a new one is three steps:

1. Open `messages/fr.json` and replace it with a translated copy of `messages/en.json` (same keys, translated values).
2. In `src/i18n/routing.ts`, add the locale code to `locales`:
   ```ts
   locales: ['en', 'fr']
   ```
3. Commit. `/fr` now serves the French site; `hreflang` alternates and the sitemap update automatically.

Display names for locales live in `src/lib/site-config.ts` (`localeNames`). The `<LocaleSwitcher>` shows whichever codes are in `routing.locales`.

## Customizing content

Every visible string flows through `messages/<locale>.json`. Change copy there — never hardcode strings in components.

Brand-level constants (name, URL, social, email, Calendly) live in `src/lib/site-config.ts`. Change once, everything else updates.

Visual tokens (colors, typography, spacing, shadows) live in `tailwind.config.ts`. The design rationale is documented in `DESIGN_SYSTEM.md`.

## Structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx       # <html lang>, fonts, NextIntlClientProvider
│   │   ├── page.tsx         # Landing page — composes section components
│   │   ├── actions.ts       # Contact form server action (zod + Resend)
│   │   └── opengraph-image.tsx
│   ├── globals.css
│   ├── icon.tsx             # Favicon (generated)
│   ├── layout.tsx           # Passthrough root layout
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── sections/            # Hero, Services, Process, About, Faq, Contact, ContactForm
│   ├── ui/                  # Button, Card, Container, Field, Section
│   ├── Footer.tsx
│   ├── LocaleSwitcher.tsx
│   ├── Logo.tsx
│   ├── Nav.tsx
│   └── StructuredData.tsx
├── i18n/
│   ├── navigation.ts        # Locale-aware Link/useRouter
│   ├── request.ts           # Message loader for the active locale
│   └── routing.ts           # Locale list, defaultLocale, prefix strategy
├── lib/
│   ├── cn.ts                # Tailwind classname merge helper
│   └── site-config.ts       # Brand-level constants
└── middleware.ts            # next-intl middleware
messages/
├── en.json                  # Canonical source of copy
├── fr.json                  # Placeholder — translate to activate /fr
└── es.json                  # Placeholder — translate to activate /es
```

## Accessibility

- WCAG 2.1 AA contrast on every ink/text pairing
- Always-visible focus ring (`:focus-visible`)
- Skip-to-content link in the locale layout
- `<details>` for FAQ — works with keyboard + screen readers out of the box
- Honeypot field on the contact form, no CAPTCHA required
- Reduced-motion: all transitions are short (≤400ms) and non-essential

## License

MIT — do whatever you want with the code on this site.
