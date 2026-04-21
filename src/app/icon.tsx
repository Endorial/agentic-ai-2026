import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

/**
 * Favicon: a serif italic "L" on the warm off-white background.
 * Matches the Lumen wordmark — no pictorial mark.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#FAFAF7',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Georgia, serif'
        }}
      >
        <span
          style={{
            fontSize: 26,
            fontStyle: 'italic',
            color: '#0A0A0A',
            lineHeight: 1,
            transform: 'translateY(-1px)'
          }}
        >
          L
        </span>
      </div>
    ),
    { ...size }
  );
}
