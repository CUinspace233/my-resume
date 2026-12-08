import SiteNav from '@/components/landing/SiteNav';
import Hero from '@/components/landing/Hero';
import TechStackGrid from '@/components/landing/TechStackGrid';
import FeatureCards from '@/components/landing/FeatureCards';
import BlogSpotlight from '@/components/landing/BlogSpotlight';
import MetricTiles from '@/components/landing/MetricTiles';
import ContributionsChart from '@/components/landing/ContributionsChart';
import AboutBand from '@/components/landing/AboutBand';
import type { Metadata } from 'next';
import { createPageJsonLd, createPageMetadata, JsonLdScript } from '@/lib/seo';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return createPageMetadata('home', locale);
}

export default async function Home({ params }: PageProps) {
  const { locale } = await params;

  return (
    <div className="landing-page-shell min-h-screen bg-white dark:bg-[#0a0a0a] font-[family-name:var(--font-geist-sans)]">
      <JsonLdScript data={createPageJsonLd('home', locale)} />
      <SiteNav />

      <Hero />

      <TechStackGrid />

      <FeatureCards />

      <BlogSpotlight />

      <MetricTiles />

      <ContributionsChart />

      <AboutBand />

      {/* Footer */}
      <footer
        className="px-6 py-8 max-w-[1200px] mx-auto flex items-center justify-between flex-wrap gap-4"
        style={{ borderTop: '1px solid #ebebeb' }}
      >
        <span
          className="font-[family-name:var(--font-geist-sans)] text-xs"
          style={{ color: '#808080' }}
        >
          Henrick Lin · UNSW Computer Science
        </span>
        <div className="flex gap-4">
          <a
            href="https://github.com/CUinspace233"
            target="_blank"
            rel="noopener noreferrer"
            className="font-[family-name:var(--font-geist-sans)] text-xs hover:underline"
            style={{ color: '#808080' }}
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/henrick-lin-8a2043325/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-[family-name:var(--font-geist-sans)] text-xs hover:underline"
            style={{ color: '#808080' }}
          >
            LinkedIn ↗
          </a>
          <a
            href="mailto:gmforzh@gmail.com"
            className="font-[family-name:var(--font-geist-sans)] text-xs hover:underline"
            style={{ color: '#808080' }}
          >
            gmforzh@gmail.com
          </a>
        </div>
      </footer>
    </div>
  );
}
