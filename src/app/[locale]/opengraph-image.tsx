import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';

export const alt = 'Lumen Automations — AI automation for modern businesses';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#FAFAF7',
          padding: '80px',
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 20
          }}
        >
          <span
            style={{
              fontSize: 44,
              fontStyle: 'italic',
              color: '#0A0A0A',
              fontFamily: 'Georgia, serif'
            }}
          >
            Lumen
          </span>
          <span
            style={{
              width: 1,
              height: 24,
              background: '#D4D1C9'
            }}
          />
          <span
            style={{
              fontSize: 14,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#6B6B66'
            }}
          >
            Automations
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <p
            style={{
              fontSize: 60,
              lineHeight: 1.1,
              color: '#0A0A0A',
              letterSpacing: '-0.02em',
              maxWidth: 960,
              margin: 0,
              fontFamily: 'Georgia, serif'
            }}
          >
            {t('title')}
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 20,
            color: '#6B6B66'
          }}
        >
          <span>lumenautomations.com</span>
          <span>Business automation · Powered by AI</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
