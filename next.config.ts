import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

// Points next-intl at our request config.
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // Server actions are on by default in Next 15, kept explicit for clarity.
    serverActions: {
      bodySizeLimit: '1mb'
    }
  }
};

export default withNextIntl(nextConfig);
