import createNextIntlPlugin from 'next-intl/plugin';
import withPWA from '@ducanh2912/next-pwa';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));

const withNextIntl = createNextIntlPlugin({
  locales: ['en', 'zh'],
  defaultLocale: 'en',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: projectRoot,
  outputFileTracingIncludes: {
    '/api/og': [
      './node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf',
      './node_modules/geist/dist/fonts/geist-sans/Geist-SemiBold.ttf',
      './node_modules/geist/dist/fonts/geist-mono/GeistMono-Medium.ttf',
      './node_modules/@fontsource/noto-sans-sc/files/noto-sans-sc-chinese-simplified-700-normal.woff',
    ],
  },
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'ghchart.rshah.org' }],
  },
  async headers() {
    return [
      {
        source: '/private/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive',
          },
        ],
      },
      {
        source: '/:locale(en|zh)/private/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive',
          },
        ],
      },
      {
        source: '/api/private/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive',
          },
        ],
      },
    ];
  },
};

const pwaConfig = withPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
  runtimeCaching: [
    {
      urlPattern: /^https?.*/,
      handler: 'NetworkFirst',
      options: {
        cacheName: 'offlineCache',
        expiration: {
          maxEntries: 200,
        },
      },
    },
  ],
});

export default phase =>
  withNextIntl(
    pwaConfig({
      ...nextConfig,
      distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
    })
  );
