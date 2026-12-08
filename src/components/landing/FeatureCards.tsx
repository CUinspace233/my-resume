'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type { ResumeExperienceItem, ResumeProject, ResumeSocietyItem } from '@/types/resume';
import { NOAH_GROUP_URL } from './NoahGroupLink';

interface CardData {
  type: 'fulltime' | 'internship' | 'project' | 'activity';
  company: string;
  role: string;
  period: string;
  description: string;
  tech: string[];
  url?: string;
  repoUrl?: string;
  imageUrl?: string;
  imageBg?: string;
  imageLabel?: string;
  imageFill?: boolean;
  featured?: boolean;
  coverGlow?: string;
}

const ACCENT: Record<CardData['type'], string> = {
  fulltime: '#059669',
  internship: '#0a72ef',
  project: '#ff5b4f',
  activity: '#de1d8d',
};

function FeatureCard({ card, typeLabel }: { card: CardData; typeLabel: string }) {
  const accent = ACCENT[card.type];
  const href = card.url ?? card.repoUrl;
  const Tag = href ? 'a' : 'div';
  const linkProps = href ? { href, target: '_blank' as const, rel: 'noopener noreferrer' } : {};

  return (
    <Tag
      {...linkProps}
      className={`flex flex-col rounded-xl bg-white dark:bg-[#111] overflow-hidden transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 cursor-pointer ${
        card.featured ? 'sm:col-span-2 sm:flex-row' : ''
      }`}
      style={{ boxShadow: 'var(--card-shadow)', textDecoration: 'none' }}
    >
      {/* Cover image */}
      {(card.imageUrl || card.imageLabel) && (
        <div
          className={`relative overflow-hidden flex items-center justify-center ${
            card.featured ? 'w-full h-36 sm:w-72 md:w-80 sm:h-auto shrink-0' : 'w-full h-36'
          }`}
          style={{ background: card.imageBg ?? '#fff' }}
        >
          {card.coverGlow && (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{ background: card.coverGlow }}
            />
          )}
          {card.imageLabel && card.imageUrl ? (
            <div className="flex items-center gap-3 z-10">
              <div className="relative w-14 h-14 shrink-0">
                <Image src={card.imageUrl} alt={card.company} fill className="object-contain" />
              </div>
              <span
                className="font-[family-name:var(--font-geist-sans)] tracking-tight text-white"
                style={{ fontSize: '22px', letterSpacing: '-0.03em', fontWeight: 500 }}
              >
                {card.imageLabel}
              </span>
            </div>
          ) : card.imageUrl ? (
            <Image
              src={card.imageUrl}
              alt={card.company}
              fill
              className={card.imageFill ? 'object-cover' : 'object-contain p-6'}
            />
          ) : (
            <span
              className="font-[family-name:var(--font-geist-mono)] text-white"
              style={{ fontSize: '34px', fontWeight: 700, letterSpacing: '0.08em' }}
            >
              {card.imageLabel}
            </span>
          )}
          {/* Gradient fade into card body */}
          <div
            className={`absolute bottom-0 left-0 right-0 h-4 pointer-events-none bg-gradient-to-b from-transparent to-white dark:to-[#111] ${
              card.featured ? 'sm:hidden' : ''
            }`}
          />
          {card.featured && (
            <div className="hidden sm:block absolute top-0 bottom-0 right-0 w-4 pointer-events-none bg-gradient-to-r from-transparent to-white dark:to-[#111]" />
          )}
        </div>
      )}

      {/* Card body */}
      <div className="flex flex-col gap-4 p-5 flex-1">
        {/* Eyebrow */}
        <div className="flex items-center gap-2">
          <span
            className="font-[family-name:var(--font-geist-mono)] text-[10px] font-medium uppercase tracking-widest px-2 py-0.5 rounded-full"
            style={{
              color: accent,
              background: `${accent}14`,
            }}
          >
            {typeLabel}
          </span>
          <span
            className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-wider"
            style={{ color: '#808080' }}
          >
            {card.period}
          </span>
        </div>

        {/* Title */}
        <div>
          <h3
            className="font-[family-name:var(--font-geist-sans)] font-semibold text-[#171717] dark:text-[#ededed] leading-snug mb-1"
            style={{ fontSize: '18px', letterSpacing: '-0.03em' }}
          >
            {card.company}
          </h3>
          <p
            className="font-[family-name:var(--font-geist-sans)] text-sm font-medium"
            style={{ color: '#4d4d4d' }}
          >
            {card.role}
          </p>
        </div>

        {/* Description */}
        <p
          className="font-[family-name:var(--font-geist-sans)] text-sm leading-relaxed flex-1"
          style={{ color: '#4d4d4d' }}
        >
          {card.description}
        </p>

        {/* Tech pills */}
        <div className="flex flex-wrap gap-1.5">
          {card.tech.map(t => (
            <span
              key={t}
              className="font-[family-name:var(--font-geist-mono)] text-[10px] font-medium uppercase tracking-wider text-[#666] dark:text-[#888] px-2 py-0.5 rounded-full"
              style={{ boxShadow: '0px 0px 0px 1px rgb(235,235,235)' }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        {(card.url || card.repoUrl) && (
          <div className="flex gap-3 pt-1">
            {card.url && (
              <span
                className="font-[family-name:var(--font-geist-sans)] text-xs font-medium"
                style={{ color: '#0072f5' }}
              >
                Visit ↗
              </span>
            )}
            {card.repoUrl && (
              <span
                role="link"
                tabIndex={0}
                onClick={e => {
                  e.preventDefault();
                  e.stopPropagation();
                  window.open(card.repoUrl, '_blank', 'noopener,noreferrer');
                }}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    e.stopPropagation();
                    window.open(card.repoUrl, '_blank', 'noopener,noreferrer');
                  }
                }}
                className="font-[family-name:var(--font-geist-sans)] text-xs font-medium cursor-pointer hover:underline"
                style={{ color: '#0072f5' }}
              >
                GitHub ↗
              </span>
            )}
          </div>
        )}
      </div>
    </Tag>
  );
}

export default function FeatureCards() {
  const t = useTranslations('landing.features');
  const exp = useTranslations('resume.experience');
  const proj = useTranslations('resume.projects');
  const soc = useTranslations('resume.societies');

  const expData = exp.raw('items') as ResumeExperienceItem[];
  const projData = proj.raw('items') as ResumeProject[];
  const socData = soc.raw('items') as ResumeSocietyItem[];

  const typeLabels: Record<CardData['type'], string> = {
    fulltime: t('typeLabel.fulltime'),
    internship: t('typeLabel.internship'),
    project: t('typeLabel.project'),
    activity: t('typeLabel.activity'),
  };
  const noahHoldings = t.raw('noahHoldings') as {
    company: string;
    role: string;
    period: string;
    description: string;
    technologies: string[];
  };
  const codexProfileManager = t.raw('codexProfileManager') as {
    title: string;
    period: string;
    description: string;
    technologies: string[];
  };
  const mockMateDescription = t('mockMateDescription');
  const webFontSwitcher = t.raw('webFontSwitcher') as {
    title: string;
    period: string;
    description: string;
    technologies: string[];
  };

  const coolAi = expData.find(item => item.id === 'cool-ai') ?? expData[0];
  const graviti = expData.find(item => item.id === 'graviti') ?? expData[1];

  const cards: CardData[] = [
    // Noah Holdings full-time (featured full-width card)
    {
      type: 'fulltime',
      company: noahHoldings.company,
      role: noahHoldings.role,
      period: noahHoldings.period,
      description: noahHoldings.description,
      tech: noahHoldings.technologies,
      url: NOAH_GROUP_URL,
      imageUrl: '/noah-mind-mark.svg',
      imageBg: '#141416',
      imageLabel: 'Noah Mind',
      featured: true,
      coverGlow: 'radial-gradient(circle at 50% 0%, rgba(255, 105, 0, 0.16), transparent 72%)',
    },
    // Cool AI internship
    {
      type: 'internship',
      company: coolAi?.company ?? 'Cool AI',
      role: coolAi?.position ?? '',
      period: coolAi?.period ?? '',
      description: coolAi?.achievements?.[0] ?? '',
      tech: ['Python', 'FastAPI', 'Docker', 'Multimodal AI'],
      imageUrl: '/cool-ai-logo.png',
      imageBg: '#1f1f1f',
    },
    // Graviti internship
    {
      type: 'internship',
      company: graviti?.company ?? 'Graviti',
      role: graviti?.position ?? '',
      period: graviti?.period ?? '',
      description: graviti?.projects?.[0]?.description?.[0] ?? '',
      tech: graviti?.projects?.[0]?.technologies?.slice(0, 5) ?? [],
      url: graviti?.projects?.[0]?.projectUrl,
      imageUrl: '/graviti-logo.png',
      imageBg: '#fff',
    },
    // MockMate project
    {
      type: 'project',
      company: projData[0]?.title ?? 'MockMate',
      role: '',
      period: projData[0]?.period ?? '',
      description: mockMateDescription,
      tech: projData[0]?.technologies?.slice(0, 6) ?? [],
      repoUrl: projData[0]?.repoUrl,
      url: projData[0]?.projectUrl,
      imageUrl: projData[0]?.imageUrl ?? '/mockmate-logo.png',
    },
    // Codex Profile Manager project
    {
      type: 'project',
      company: codexProfileManager.title,
      role: '',
      period: codexProfileManager.period,
      description: codexProfileManager.description,
      tech: codexProfileManager.technologies,
      repoUrl: 'https://github.com/CUinspace233/codex-profile-manager',
      imageUrl: '/codex-profile-manager-logo.svg',
      imageBg: '#fff',
    },
    // Web Font Switcher project
    {
      type: 'project',
      company: webFontSwitcher.title,
      role: '',
      period: webFontSwitcher.period,
      description: webFontSwitcher.description,
      tech: webFontSwitcher.technologies,
      repoUrl: 'https://github.com/CUinspace233/web-font-switcher',
      imageUrl: '/web-font-switcher-icon.png',
      imageBg: '#f7f7f2',
    },
    // AISoc Discord bot
    {
      type: 'activity',
      company: socData[0]?.organization ?? 'UNSW AISoc',
      role: socData[0]?.position ?? '',
      period: socData[0]?.period ?? '',
      description: socData[0]?.achievements?.[0] ?? '',
      tech: ['Next.js 15', 'FastAPI', 'PostgreSQL', 'Discord Bot'],
      repoUrl: socData[0]?.repoUrl,
      url: socData[0]?.societyWebsiteUrl,
      imageUrl: '/aisoc-logo.png',
      imageBg: '#000',
      imageLabel: 'AISOC',
    },
  ];

  return (
    <section id="projects" className="px-6 py-16 max-w-[1200px] mx-auto">
      <h2
        className="font-[family-name:var(--font-geist-mono)] text-[11px] font-medium uppercase tracking-widest mb-8"
        style={{ color: '#808080' }}
      >
        {t('label')}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((card, i) => (
          <FeatureCard key={i} card={card} typeLabel={typeLabels[card.type]} />
        ))}
      </div>
    </section>
  );
}
