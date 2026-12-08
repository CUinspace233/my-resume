import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { findBlogPost } from '@/lib/blogPosts';
import {
  normalizeSeoLocale,
  ogImageSize,
  pageSeoCopy,
  siteAuthor,
  siteUrl,
  type SeoLocale,
} from '@/lib/seo';

export const runtime = 'nodejs';

// Font files are read from node_modules; next.config.mjs adds them to this route's trace.
const fontFiles = {
  sans: 'node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf',
  sansBold: 'node_modules/geist/dist/fonts/geist-sans/Geist-SemiBold.ttf',
  mono: 'node_modules/geist/dist/fonts/geist-mono/GeistMono-Medium.ttf',
  cjkBold:
    'node_modules/@fontsource/noto-sans-sc/files/noto-sans-sc-chinese-simplified-700-normal.woff',
} as const;

let fontsPromise: Promise<Record<keyof typeof fontFiles, Buffer>> | null = null;

function loadFonts() {
  fontsPromise ??= Promise.all(
    Object.entries(fontFiles).map(
      async ([key, file]) => [key, await readFile(path.join(process.cwd(), file))] as const
    )
  ).then(entries => Object.fromEntries(entries) as Record<keyof typeof fontFiles, Buffer>);
  return fontsPromise;
}

type Card = {
  eyebrow: string;
  title: string;
  subtitle: string;
  footer: string;
};

const homeCard: Record<SeoLocale, Omit<Card, 'footer'>> = {
  en: {
    eyebrow: 'Full-Stack Engineer · Noah Holdings',
    title: siteAuthor,
    subtitle: 'React · Next.js · Python · FastAPI · AI Agents',
  },
  zh: {
    eyebrow: '全栈开发工程师 · 诺亚控股',
    title: siteAuthor,
    subtitle: 'React · Next.js · Python · FastAPI · AI Agent',
  },
};

const resumeCard: Record<SeoLocale, Omit<Card, 'footer'>> = {
  en: {
    eyebrow: 'Resume',
    title: siteAuthor,
    subtitle: 'Full-Stack Engineer · UNSW Computer Science',
  },
  zh: {
    eyebrow: '简历',
    title: siteAuthor,
    subtitle: '全栈开发工程师 · UNSW 计算机科学',
  },
};

function resolveCard(page: string, locale: SeoLocale): Card | null {
  const footer = new URL(siteUrl).host;

  if (page === 'home') return { ...homeCard[locale], footer };
  if (page === 'resume') return { ...resumeCard[locale], footer };

  const post = findBlogPost(page);
  if (!post) return null;

  return {
    eyebrow: locale === 'zh' ? '技术博客' : 'Writing',
    title: post.copy[locale].title,
    subtitle: `${siteAuthor} · ${new Date(post.publishedTime).toISOString().slice(0, 10)}`,
    footer,
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const locale = normalizeSeoLocale(searchParams.get('locale') ?? 'en');
  const page = searchParams.get('page') ?? 'home';
  // Only known pages render; anything else is a 404, never free text from the query.
  const card = page in pageSeoCopy || findBlogPost(page) ? resolveCard(page, locale) : null;

  if (!card) {
    return new Response('Not found', { status: 404 });
  }

  const fonts = await loadFonts();
  // CJK glyphs are roughly twice as wide as Latin ones.
  const titleWidth = [...card.title].reduce(
    (width, char) => width + (/[\u3000-\u9fff\uff00-\uffef]/.test(char) ? 2 : 1),
    0
  );
  const titleSize = titleWidth <= 24 ? 96 : titleWidth <= 60 ? 64 : 54;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#ffffff',
          color: '#171717',
          fontFamily: 'Geist, Noto Sans SC',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontFamily: 'Geist Mono, Noto Sans SC',
              fontSize: 26,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: '#0a72ef',
            }}
          >
            {card.eyebrow}
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 28,
              fontSize: titleSize,
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: titleSize === 96 ? -3 : -1,
              maxWidth: 1040,
            }}
          >
            {card.title}
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 32, color: '#4d4d4d' }}>
            {card.subtitle}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid #ebebeb',
            paddingTop: 28,
            fontFamily: 'Geist Mono, Noto Sans SC',
            fontSize: 24,
          }}
        >
          <div style={{ display: 'flex', gap: 28 }}>
            <span style={{ color: '#0a72ef' }}>● Develop</span>
            <span style={{ color: '#de1d8d' }}>● Preview</span>
            <span style={{ color: '#ff5b4f' }}>● Ship</span>
          </div>
          <span style={{ color: '#808080' }}>{card.footer}</span>
        </div>
      </div>
    ),
    {
      ...ogImageSize,
      fonts: [
        { name: 'Geist', data: fonts.sans, weight: 400, style: 'normal' },
        { name: 'Geist', data: fonts.sansBold, weight: 700, style: 'normal' },
        { name: 'Geist Mono', data: fonts.mono, weight: 400, style: 'normal' },
        { name: 'Noto Sans SC', data: fonts.cjkBold, weight: 700, style: 'normal' },
        { name: 'Noto Sans SC', data: fonts.cjkBold, weight: 400, style: 'normal' },
      ],
      headers: {
        'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800',
      },
    }
  );
}
