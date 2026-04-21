import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        bg: '#FAFAF7',
        surface: '#FFFFFF',
        'surface-muted': '#F3F2EE',
        ink: '#0A0A0A',
        'ink-muted': '#6B6B66',
        'ink-subtle': '#A8A59E',
        border: '#E8E6E1',
        'border-strong': '#D4D1C9',
        accent: {
          DEFAULT: '#D97706',
          hover: '#B45309',
          subtle: '#FEF3C7'
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-instrument-serif)', 'ui-serif', 'Georgia', 'serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace']
      },
      fontSize: {
        micro: ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.08em' }],
        small: ['0.875rem', { lineHeight: '1.5' }],
        body: ['1.0625rem', { lineHeight: '1.6' }],
        'body-lg': ['1.25rem', { lineHeight: '1.55' }],
        h3: ['1.75rem', { lineHeight: '1.25', letterSpacing: '-0.015em' }],
        h2: ['2.5rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        h1: ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        display: ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.03em' }]
      },
      spacing: {
        '18': '4.5rem',
        '30': '7.5rem'
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '24px'
      },
      boxShadow: {
        sm: '0 1px 2px rgba(10,10,10,0.04)',
        md: '0 4px 12px rgba(10,10,10,0.06)',
        lg: '0 12px 32px rgba(10,10,10,0.08)'
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)'
      },
      maxWidth: {
        prose: '65ch'
      }
    }
  },
  plugins: []
};

export default config;
