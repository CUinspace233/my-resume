import type { Metadata } from 'next';
import { createElement } from 'react';

export const siteUrl = (process.env.NEXT_PUBLIC_BASE_URL ?? 'https://www.cuinspace.com').replace(
  /\/+$/,
  ''
);
export const siteName = 'Henrick Lin';
export const siteAuthor = 'Henrick Lin';
export const avatarImage = '/smallsizeavatar.png';

export const personId = `${siteUrl}/#person`;
export const websiteId = `${siteUrl}/#website`;

export const profileLinks = {
  github: 'https://github.com/CUinspace233',
  linkedin: 'https://www.linkedin.com/in/henrick-lin-8a2043325/',
} as const;

export type SeoLocale = 'en' | 'zh';
export const seoLocales: SeoLocale[] = ['en', 'zh'];
export const defaultSeoLocale: SeoLocale = 'en';

export function normalizeSeoLocale(locale: string): SeoLocale {
  return locale === 'zh' ? 'zh' : 'en';
}

export function ogLocale(locale: SeoLocale) {
  return locale === 'zh' ? 'zh_CN' : 'en_US';
}

export function htmlLang(locale: SeoLocale) {
  return locale === 'zh' ? 'zh-CN' : 'en';
}

/**
 * Public URL of a page as served with next-intl `localePrefix: 'as-needed'`:
 * the default locale (en) has no prefix, `/en/...` redirects to it.
 * `path` is the locale-less pathname, e.g. '' or '/resume'.
 */
export function localizedPath(locale: string, path = '') {
  const normalizedPath = path === '/' ? '' : path;
  const normalizedLocale = normalizeSeoLocale(locale);

  if (normalizedLocale === defaultSeoLocale) {
    return normalizedPath || '/';
  }

  return `/${normalizedLocale}${normalizedPath}`;
}

export function localizedUrl(locale: string, path = '') {
  const pathname = localizedPath(locale, path);
  return pathname === '/' ? siteUrl : `${siteUrl}${pathname}`;
}

export function localeAlternates(path = '') {
  return {
    en: localizedUrl('en', path),
    zh: localizedUrl('zh', path),
    'x-default': localizedUrl(defaultSeoLocale, path),
  };
}

export const ogImageSize = { width: 1200, height: 630 } as const;

/** Generated share image (see src/app/api/og/route.tsx). `page` is 'home', 'resume' or a blog slug. */
export function ogImageUrl(locale: string, page: string) {
  const params = new URLSearchParams({ page, locale: normalizeSeoLocale(locale) });
  return `${siteUrl}/api/og?${params.toString()}`;
}

type LocalizedSeoCopy = Record<
  SeoLocale,
  {
    title: string;
    description: string;
  }
>;

export type BlogSeoConfig = {
  /** Locale-less path without leading slash, e.g. 'blog/my-article'. */
  slug: string;
  copy: LocalizedSeoCopy;
  publishedTime: string;
  modifiedTime?: string;
  category?: string;
  keywords?: string[];
  tags?: string[];
};

export function getLocalizedBlogSeo(config: BlogSeoConfig, locale: string) {
  const normalizedLocale = normalizeSeoLocale(locale);
  const copy = config.copy[normalizedLocale];
  const path = `/${config.slug}`;
  const url = localizedUrl(normalizedLocale, path);
  const image = {
    url: ogImageUrl(normalizedLocale, config.slug),
    width: 1200,
    height: 630,
    alt: copy.title,
  };
  const modifiedTime = config.modifiedTime ?? config.publishedTime;

  return {
    copy,
    image,
    modifiedTime,
    normalizedLocale,
    path,
    url,
  };
}

export function createBlogMetadata(config: BlogSeoConfig, locale: string): Metadata {
  const { copy, image, modifiedTime, normalizedLocale, path, url } = getLocalizedBlogSeo(
    config,
    locale
  );

  return {
    title: { absolute: `${copy.title} | ${siteName}` },
    description: copy.description,
    authors: [{ name: siteAuthor, url: localizedUrl(normalizedLocale) }],
    creator: siteAuthor,
    category: config.category ?? 'Technology',
    keywords: config.keywords,
    alternates: {
      canonical: url,
      languages: localeAlternates(path),
    },
    openGraph: {
      type: 'article',
      url,
      siteName,
      title: copy.title,
      description: copy.description,
      locale: ogLocale(normalizedLocale),
      alternateLocale: [ogLocale(normalizedLocale === 'zh' ? 'en' : 'zh')],
      publishedTime: config.publishedTime,
      modifiedTime,
      authors: [localizedUrl(normalizedLocale)],
      tags: config.tags,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.title,
      description: copy.description,
      images: [image.url],
    },
  };
}

/* ---------------------------------------------------------------- JSON-LD */

const personCopy: Record<SeoLocale, { jobTitle: string; description: string }> = {
  en: {
    jobTitle: 'Full-Stack Engineer',
    description:
      'Henrick Lin is a full-stack engineer at Noah Holdings, building the Noah Mind AI client-companion platform. UNSW Sydney Computer Science graduate (Class of 2026) working with React, Next.js, Vue, Python, FastAPI, Docker and AI agent tooling.',
  },
  zh: {
    jobTitle: '全栈开发工程师',
    description:
      'Henrick Lin，诺亚控股全栈开发工程师，参与企业级全球 AI 客户陪伴平台 Noah Mind 的研发。毕业于新南威尔士大学（UNSW）计算机科学专业（2026 届），技术栈包括 React、Next.js、Vue、Python、FastAPI、Docker 与 AI Agent 工具开发。',
  },
};

export function createPersonJsonLd(locale: string) {
  const normalizedLocale = normalizeSeoLocale(locale);
  const copy = personCopy[normalizedLocale];

  return {
    '@type': 'Person',
    '@id': personId,
    name: siteAuthor,
    url: localizedUrl(normalizedLocale),
    image: `${siteUrl}${avatarImage}`,
    jobTitle: copy.jobTitle,
    description: copy.description,
    worksFor: {
      '@type': 'Organization',
      name: 'Noah Holdings',
      alternateName: '诺亚控股',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'UNSW Sydney',
      alternateName: 'University of New South Wales',
    },
    knowsAbout: [
      'Full-stack web development',
      'React',
      'Next.js',
      'Vue',
      'TypeScript',
      'Python',
      'FastAPI',
      'Docker',
      'AI agents',
      'LLM applications',
    ],
    sameAs: [profileLinks.github, profileLinks.linkedin],
  };
}

function createWebSiteJsonLd(locale: SeoLocale) {
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    name: siteName,
    url: siteUrl,
    inLanguage: ['en', 'zh-CN'],
    publisher: { '@id': personId },
    author: { '@id': personId },
    description: personCopy[locale].description,
  };
}

/** Home and resume pages: a ProfilePage about the site owner. */
export function createProfilePageJsonLd(
  locale: string,
  page: { path: string; name: string; description: string }
) {
  const normalizedLocale = normalizeSeoLocale(locale);
  const url = localizedUrl(normalizedLocale, page.path);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      createWebSiteJsonLd(normalizedLocale),
      createPersonJsonLd(normalizedLocale),
      {
        '@type': 'ProfilePage',
        '@id': `${url}#webpage`,
        url,
        name: page.name,
        description: page.description,
        inLanguage: htmlLang(normalizedLocale),
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
        about: { '@id': personId },
      },
    ],
  };
}

export function createBlogJsonLd(config: BlogSeoConfig, locale: string) {
  const { copy, image, modifiedTime, normalizedLocale, url } = getLocalizedBlogSeo(config, locale);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      createWebSiteJsonLd(normalizedLocale),
      createPersonJsonLd(normalizedLocale),
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: copy.title,
        description: copy.description,
        url,
        image: {
          '@type': 'ImageObject',
          url: image.url,
          width: image.width,
          height: image.height,
        },
        datePublished: config.publishedTime,
        dateModified: modifiedTime,
        inLanguage: htmlLang(normalizedLocale),
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        isPartOf: { '@id': websiteId },
        author: { '@id': personId },
        publisher: { '@id': personId },
        keywords: config.keywords,
        articleSection: config.category ?? 'Technology',
      },
    ],
  };
}

export function JsonLdScript({ data }: { data: unknown }) {
  return createElement('script', {
    type: 'application/ld+json',
    // Escape `<` so content can never close the script tag.
    dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, '\\u003c') },
  });
}

/* ------------------------------------------------------ Page metadata */

export const pageSeoCopy = {
  home: {
    path: '',
    en: {
      title: 'Henrick Lin — Full-Stack Engineer (React, Next.js, Python, AI Agents)',
      description:
        'Henrick Lin is a full-stack engineer at Noah Holdings and a UNSW Sydney Computer Science graduate. Projects, resume and notes on React, Next.js, FastAPI and AI agent runtimes.',
    },
    zh: {
      title: 'Henrick Lin — 全栈开发工程师（React · Next.js · Python · AI Agent）',
      description:
        'Henrick Lin，诺亚控股全栈开发工程师，毕业于新南威尔士大学（UNSW）计算机科学专业。这里有项目、简历，以及关于 React、Next.js、FastAPI 和 AI Agent 运行时的技术笔记。',
    },
  },
  resume: {
    path: '/resume',
    en: {
      title: 'Resume',
      description:
        'Resume of Henrick Lin, full-stack engineer: experience at Noah Holdings, Graviti and Cool AI, UNSW Computer Science education, projects and technical skills. PDF available.',
    },
    zh: {
      title: '简历',
      description:
        'Henrick Lin 的个人简历：诺亚控股、Graviti、酷爱科技的工作与实习经历，UNSW 计算机科学教育背景、项目与技术栈，支持导出 PDF。',
    },
  },
} as const;

export type PageSeoKey = keyof typeof pageSeoCopy;

export function createPageMetadata(page: PageSeoKey, locale: string): Metadata {
  const normalizedLocale = normalizeSeoLocale(locale);
  const { path } = pageSeoCopy[page];
  const copy = pageSeoCopy[page][normalizedLocale];
  const url = localizedUrl(normalizedLocale, path);
  const image = { url: ogImageUrl(normalizedLocale, page), ...ogImageSize, alt: siteAuthor };
  const title = page === 'home' ? { absolute: copy.title } : copy.title;
  const fullTitle = page === 'home' ? copy.title : `${copy.title} | ${siteName}`;

  return {
    title,
    description: copy.description,
    alternates: {
      canonical: url,
      languages: localeAlternates(path),
    },
    openGraph: {
      type: 'profile',
      url,
      siteName,
      title: fullTitle,
      description: copy.description,
      locale: ogLocale(normalizedLocale),
      alternateLocale: [ogLocale(normalizedLocale === 'zh' ? 'en' : 'zh')],
      firstName: 'Henrick',
      lastName: 'Lin',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: copy.description,
      images: [image.url],
    },
  };
}

export function createPageJsonLd(page: PageSeoKey, locale: string) {
  const normalizedLocale = normalizeSeoLocale(locale);
  const copy = pageSeoCopy[page][normalizedLocale];
  return createProfilePageJsonLd(normalizedLocale, {
    path: pageSeoCopy[page].path,
    name: page === 'home' ? copy.title : `${copy.title} | ${siteName}`,
    description: copy.description,
  });
}
