import type { Metadata } from 'next';
import ResumePageClient from '@/components/ResumePageClient';
import { createPageJsonLd, createPageMetadata, JsonLdScript } from '@/lib/seo';

type ResumePageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ print?: string; pdf?: string }>;
};

export async function generateMetadata({ params }: ResumePageProps): Promise<Metadata> {
  const { locale } = await params;
  return createPageMetadata('resume', locale);
}

export default async function ResumePage({ params, searchParams }: ResumePageProps) {
  const { locale } = await params;
  const resolvedSearchParams = await searchParams;
  const isPrintMode = resolvedSearchParams.print === '1' || resolvedSearchParams.pdf === '1';

  return (
    <>
      {isPrintMode ? null : <JsonLdScript data={createPageJsonLd('resume', locale)} />}
      <ResumePageClient locale={locale} isPrintMode={isPrintMode} />
    </>
  );
}
