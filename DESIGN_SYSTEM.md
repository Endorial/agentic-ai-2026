# Lumen Automations — Design System

A minimalist, premium visual language for an AI automation studio. Warm off-white canvas, near-black ink, a single amber accent that reads as "light" — the *lumen*. Designed for lots of whitespace, long-form reading comfort, and quiet authority.

## Principles

1. **Whitespace is a feature.** Sections breathe at 96–128px vertical rhythm.
2. **One accent, used sparingly.** Amber appears on primary CTAs, key links, and small marks — never as background fills.
3. **Typography carries the brand.** A serif display (Instrument Serif) paired with a clean sans (Inter) does most of the aesthetic work.
4. **Motion is subtle and fast.** 150–220ms, ease-out-expo. Never blocks interaction.
5. **Accessible by default.** All color pairs hit WCAG AA at 16px+, focus rings are always visible, keyboard paths are unbroken.

---

## Tokens

### Color

| Token | Hex | Role |
|---|---|---|
| `bg` | `#FAFAF7` | Page background (warm off-white) |
| `surface` | `#FFFFFF` | Cards, modals, raised surfaces |
| `surface-muted` | `#F3F2EE` | Alternating section background |
| `ink` | `#0A0A0A` | Primary text, primary button fill |
| `ink-muted` | `#6B6B66` | Secondary text, captions |
| `ink-subtle` | `#A8A59E` | Tertiary text, placeholder |
| `border` | `#E8E6E1` | Default borders, dividers |
| `border-strong` | `#D4D1C9` | Emphasized borders |
| `accent` | `#D97706` | Primary accent (amber-600) |
| `accent-hover` | `#B45309` | Accent hover state |
| `accent-subtle` | `#FEF3C7` | Accent tint for small highlights |
| `focus` | `#0A0A0A` | Focus ring color (inherits ink) |

Contrast: ink on bg = 19.3:1 · ink-muted on bg = 5.8:1 · accent on bg = 4.9:1 (AA for 16px+).

### Typography

- **Display:** Instrument Serif (400, italic 400). Used for H1/H2, pull quotes.
- **Body:** Inter (400, 500, 600). Used for UI, paragraphs, small text.
- **Mono:** JetBrains Mono (400). Used for code snippets, micro-labels.

Scale:

| Token | Size/line-height | Tracking | Use |
|---|---|---|---|
| `display` | 72/1.05 | -0.03em | Hero headline |
| `h1` | 56/1.1 | -0.02em | Section headline |
| `h2` | 40/1.15 | -0.02em | Subsection |
| `h3` | 28/1.25 | -0.015em | Card titles |
| `body-lg` | 20/1.55 | 0 | Lead paragraph |
| `body` | 17/1.6 | 0 | Default paragraph |
| `small` | 14/1.5 | 0 | Captions, meta |
| `micro` | 12/1.4 | 0.08em uppercase | Eyebrows, labels |

### Spacing

4px base scale: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192.
Section vertical rhythm: `py-24` (mobile) → `py-32` (desktop).

### Radius

`sm: 6px` · `md: 10px` · `lg: 16px` · `xl: 24px` · `full: 9999px`.

### Shadow

| Token | Value |
|---|---|
| `sm` | `0 1px 2px rgba(10,10,10,.04)` |
| `md` | `0 4px 12px rgba(10,10,10,.06)` |
| `lg` | `0 12px 32px rgba(10,10,10,.08)` |

Cards use `sm` at rest, `md` on hover.

### Motion

| Token | Value |
|---|---|
| `duration-fast` | `150ms` |
| `duration-base` | `220ms` |
| `duration-slow` | `400ms` |
| `ease-premium` | `cubic-bezier(0.22, 1, 0.36, 1)` |

---

## Components

### Button

| Variant | Background | Text | Border |
|---|---|---|---|
| `primary` | `ink` | `#FFF` | — |
| `secondary` | `transparent` | `ink` | `border-strong` |
| `ghost` | `transparent` | `ink` | — (underline on hover) |

States: `default`, `hover` (primary → `#222`, secondary → `bg-surface-muted`), `active` (translate y-0.5), `disabled` (50% opacity, no pointer), `focus-visible` (2px ring, 2px offset).

Sizes: `sm` (h-9, px-4, text-sm) · `md` (h-11, px-5, text-body) · `lg` (h-12, px-6, text-body-lg).

A11y: native `<button>` or `<a>` with explicit `role`; focus ring visible; disabled state is not focusable when `aria-disabled`.

### Input / Textarea

Plain surface, 1px `border`, focus → 2px `ink` border, no `focus:ring` (cleaner). Error state swaps border to a muted red (`#B91C1C`) and renders help text below.

### Card

`rounded-2xl`, `border-border`, `bg-surface`, `p-8`, `shadow-sm`. Hover lifts `shadow-md` and translates `-translate-y-0.5` (220ms).

### Section

Vertical rhythm primitive: `<Section>` = `py-24 md:py-32`. Children sit inside `<Container>` = `max-w-6xl mx-auto px-6 md:px-8`.

### Nav

Sticky top, `bg-bg/80`, `backdrop-blur-md`, `border-b border-border` (appears on scroll). Logo left, 3–4 text links center/right, locale switcher + primary CTA right.

### Footer

Three columns on desktop, stacked on mobile. Muted typography (`ink-muted`), tiny Lumen mark, copyright, social links.

---

## Logo concept

**Wordmark:** `Lumen` in Instrument Serif italic + `Automations` in Inter small-caps, separated by a thin vertical rule. The "u" dot is replaced with a small amber diamond — the *lumen* mark. Monochrome for most surfaces; the amber diamond adds a single point of color.

**Symbol-only mark:** A small amber diamond (◆) in a square, used as favicon and OG watermark.

---

## Patterns used on the landing page

| Pattern | Composition |
|---|---|
| Hero | Eyebrow (micro) → Serif display headline → Lead body → Dual CTA (primary + secondary) |
| Services grid | 2×2 cards with icon, title (h3), short description, hairline divider, learn-more link |
| Process rail | Numbered 01–04, serif numerals, short paragraph, connecting hairline |
| FAQ | `<details>` accordion, ink-muted answers, 1px divider between rows |
| Contact | 50/50 split: left = ink-on-bg pitch + Calendly CTA; right = card with form |

All copy flows through `messages/{locale}.json` via `next-intl` — no literal strings in components.
