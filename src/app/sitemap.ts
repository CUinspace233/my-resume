import type { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blogPosts';
import { localeAlternates, localizedUrl, seoLocales } from '@/lib/seo';

// Bump when the home/resume content changes meaningfully.
const PROFILE_LAST_MODIFIED = '2026-12-08T00:00:00.000Z';

type SitemapPage = {
  path: string;
  lastModified: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  priority: number;
};

const pages: SitemapPage[] = [
  { path: '', lastModified: PROFILE_LAST_MODIFIED, changeFrequency: 'monthly', priority: 1 },
  {
    path: '/resume',
    lastModified: PROFILE_LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  ...blogPosts.map(post => ({
    path: `/${post.slug}`,
    lastModified: post.modifiedTime ?? post.publishedTime,
    changeFrequency: 'yearly' as const,
    priority: 0.7,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(page =>
    seoLocales.map(locale => ({
      url: localizedUrl(locale, page.path),
      lastModified: new Date(page.lastModified),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: { languages: localeAlternates(page.path) },
    }))
  );
}
