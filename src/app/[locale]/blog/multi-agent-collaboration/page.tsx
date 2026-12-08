import type { Metadata } from 'next';
import MultiAgentArticle from '@/components/blog/MultiAgentArticle';
import { multiAgentCollaborationPost as blogSeo } from '@/lib/blogPosts';
import { createBlogJsonLd, createBlogMetadata, JsonLdScript } from '@/lib/seo';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return createBlogMetadata(blogSeo, locale);
}

export default async function MultiAgentBlogPage({ params }: PageProps) {
  const { locale } = await params;

  return (
    <>
      <JsonLdScript data={createBlogJsonLd(blogSeo, locale)} />
      <MultiAgentArticle
        locale={locale}
        publishedTime={blogSeo.publishedTime}
        modifiedTime={blogSeo.modifiedTime}
      />
    </>
  );
}
