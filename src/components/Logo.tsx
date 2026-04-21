import { cn } from '@/lib/cn';

/**
 * Lumen wordmark. Minimalist, professional treatment:
 *   - "Lumen" in Instrument Serif italic (brand signature)
 *   - thin vertical rule
 *   - "Automations" in Inter small-caps
 * No icon or pictorial mark — intentional. Keeps the mark B2B-appropriate
 * and scales cleanly from favicon size to full-width footer.
 */
export function Logo({
  className,
  showTagline = true
}: {
  className?: string;
  showTagline?: boolean;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-baseline gap-3 leading-none',
        className
      )}
      aria-label="Lumen Automations"
    >
      <span className="font-serif italic text-h3 text-ink">Lumen</span>
      {showTagline && (
        <>
          <span
            aria-hidden="true"
            className="h-4 w-px bg-border-strong"
          />
          <span className="text-micro font-medium uppercase tracking-[0.12em] text-ink-muted">
            Automations
          </span>
        </>
      )}
    </span>
  );
}
