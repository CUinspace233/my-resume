import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '@fontsource/noto-sans-sc/chinese-simplified-400.css';
import '@fontsource/noto-sans-sc/chinese-simplified-500.css';
import '@fontsource/noto-sans-sc/chinese-simplified-700.css';
import IntlProvider from '@/components/IntlProvider';
import { locales, type AppLocale } from '@/i18n/config';
import { getAppMessages } from '@/lib/messages';
import { htmlLang, normalizeSeoLocale, siteName, siteUrl } from '@/lib/seo';
import { notFound } from 'next/navigation';

export async function generateMetadata(): Promise<Metadata> {
  // Page-level metadata (title, description, canonical, OG) is set by each page.
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${siteName} — Full-Stack Engineer`,
      template: `%s | ${siteName}`,
    },
    applicationName: siteName,
    manifest: '/manifest.json',
    icons: {
      icon: [{ url: '/smallsizeavatar.png', sizes: '192x192', type: 'image/png' }],
      apple: [{ url: '/smallsizeavatar.png', sizes: '192x192', type: 'image/png' }],
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: 'default',
      title: siteName,
    },
    formatDetection: {
      telephone: false,
    },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

function isSupportedLocale(locale: string): locale is AppLocale {
  return locales.some(supportedLocale => supportedLocale === locale);
}

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export const dynamicParams = false;

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const messages = await getAppMessages(locale);

  return (
    <html
      lang={htmlLang(normalizeSeoLocale(locale))}
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{localStorage.removeItem('theme');var r=document.documentElement;var m=window.matchMedia('(prefers-color-scheme: dark)');var a=function(d){r.classList.toggle('dark',d)};a(m.matches);m.addEventListener('change',function(e){a(e.matches)})}catch(e){}})();`,
          }}
        />
        <IntlProvider locale={locale} messages={messages} timeZone="UTC">
          {children}
        </IntlProvider>
      </body>
    </html>
  );
}
