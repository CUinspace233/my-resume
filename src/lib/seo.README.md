# SEO / GEO helpers

All URLs, metadata and structured data go through `src/lib/seo.ts`.

- The site uses next-intl `localePrefix: 'as-needed'`: English lives at `/`, `/resume`, `/blog/...`
  and `/en/...` redirects there. Never hand-build `${siteUrl}/${locale}/...` URLs; use
  `localizedUrl(locale, path)` / `localizedPath(locale, path)` and `localeAlternates(path)`.
- Home and resume: `createPageMetadata(page, locale)` + `createPageJsonLd(page, locale)`
  (copy lives in `pageSeoCopy`).
- Share images come from `/api/og?page=<home|resume|blog slug>&locale=<en|zh>`
  (`src/app/api/og/route.tsx`).
- `/llms.txt` and `/llms-full.txt` are generated from `pageSeoCopy`, `blogPosts` and the English resume.
- `robots.ts` allows AI search crawlers and blocks AI training crawlers.

## Adding a blog post

1. Add a `BlogSeoConfig` to `src/lib/blogPosts.ts` and append it to `blogPosts`.
   This alone adds it to the sitemap, `/llms.txt` and the OG image route.
2. Create the page:

```tsx
import type { Metadata } from 'next';
import MyArticle from '@/components/blog/MyArticle';
import { myPost as blogSeo } from '@/lib/blogPosts';
import { createBlogJsonLd, createBlogMetadata, JsonLdScript } from '@/lib/seo';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return createBlogMetadata(blogSeo, locale);
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;

  return (
    <>
      <JsonLdScript data={createBlogJsonLd(blogSeo, locale)} />
      <MyArticle locale={locale} publishedTime={blogSeo.publishedTime} />
    </>
  );
}
```

3. Render `<ArticleByline>` under the article's `<h1>` so author and date are visible.
