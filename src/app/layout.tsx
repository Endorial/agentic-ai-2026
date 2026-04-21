/**
 * Passthrough root layout. The real <html>/<body> live in
 * `app/[locale]/layout.tsx` so the `lang` attribute tracks the active
 * locale. This is the pattern recommended by next-intl for App Router.
 */
export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return children;
}
