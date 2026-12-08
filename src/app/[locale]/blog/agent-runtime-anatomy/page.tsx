import type { Metadata } from 'next';
import AgentRuntimeArticle from '@/components/blog/AgentRuntimeArticle';
import { agentRuntimeAnatomyPost as blogSeo } from '@/lib/blogPosts';
import { createBlogJsonLd, createBlogMetadata, JsonLdScript } from '@/lib/seo';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return createBlogMetadata(blogSeo, locale);
}

export default async function AgentRuntimeBlogPage({ params }: PageProps) {
  const { locale } = await params;

  return (
    <>
      <JsonLdScript data={createBlogJsonLd(blogSeo, locale)} />
      <AgentRuntimeArticle
        locale={locale}
        publishedTime={blogSeo.publishedTime}
        modifiedTime={blogSeo.modifiedTime}
      />
    </>
  );
}
