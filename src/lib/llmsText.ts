import type { ResumeContent, ResumeProject } from '@/types/resume';
import { blogPosts } from '@/lib/blogPosts';
import { getBaseResume } from '@/lib/messages';
import { localizedUrl, pageSeoCopy, profileLinks, siteAuthor, siteUrl } from '@/lib/seo';

// Plain-text site summaries for AI answer engines, following https://llmstxt.org.

function blogLinks() {
  return blogPosts.flatMap(post => [
    `- [${post.copy.en.title}](${localizedUrl('en', `/${post.slug}`)}): ${post.copy.en.description}`,
    `- [${post.copy.zh.title}](${localizedUrl('zh', `/${post.slug}`)}) (中文): ${post.copy.zh.description}`,
  ]);
}

export function buildLlmsTxt() {
  return [
    `# ${siteAuthor}`,
    '',
    `> ${pageSeoCopy.home.en.description}`,
    '',
    `Key facts about ${siteAuthor}:`,
    '',
    '- Role: Full-Stack Engineer at Noah Holdings (诺亚控股), since June 2026, working on Noah Mind, an enterprise AI client-companion platform (Next.js, Python/LangGraph, Java/Spring Boot 3, MCP).',
    '- Education: Bachelor of Computer Science, UNSW Sydney (2024–2026, WES iGPA 4.0/4.0).',
    '- Previous roles: AI full-stack / algorithm engineer intern at Cool AI; full-stack developer intern at Graviti (diffus.me); Director of IT at UNSW AISoc.',
    '- Focus: full-stack web development (React, Next.js, Vue, TypeScript, Python, FastAPI, Docker) and AI agent engineering.',
    '- Languages of this site: English (default, no prefix) and Simplified Chinese (/zh).',
    '',
    '## Profile',
    '',
    `- [Home](${localizedUrl('en')}): overview, projects, tech stack and contact`,
    `- [Resume](${localizedUrl('en', '/resume')}): full work experience, education, projects, awards and skills`,
    `- [主页（中文）](${localizedUrl('zh')})`,
    `- [简历（中文）](${localizedUrl('zh', '/resume')})`,
    '',
    '## Writing',
    '',
    ...blogLinks(),
    '',
    '## Contact',
    '',
    `- [GitHub](${profileLinks.github})`,
    `- [LinkedIn](${profileLinks.linkedin})`,
    '',
    '## Optional',
    '',
    `- [Full resume as plain text](${siteUrl}/llms-full.txt)`,
    '',
  ].join('\n');
}

function projectLines(project: ResumeProject) {
  const link = project.projectUrl ?? project.repoUrl;
  return [
    `#### ${project.title}${project.period ? ` (${project.period})` : ''}`,
    ...(link ? [`Link: ${link}`] : []),
    ...(project.technologies.length ? [`Tech: ${project.technologies.join(', ')}`] : []),
    ...project.description.map(line => `- ${line}`),
    '',
  ];
}

function resumeMarkdown(resume: ResumeContent) {
  return [
    `## ${resume.education.title}`,
    '',
    `- ${resume.education.university} — ${resume.education.degree} (${resume.education.period})`,
    `- ${resume.education.relevantCourses}: ${resume.education.courses}`,
    '',
    `## ${resume.experience.title}`,
    '',
    ...resume.experience.items.flatMap(item => [
      `### ${item.position} — ${item.company} (${item.period})`,
      ...(item.achievements ?? []).map(line => `- ${line}`),
      '',
      ...(item.projects ?? []).flatMap(projectLines),
    ]),
    `## ${resume.projects.title}`,
    '',
    ...resume.projects.items.flatMap(projectLines),
    `## ${resume.societies.title}`,
    '',
    ...resume.societies.items.flatMap(item => [
      `### ${item.position} — ${item.organization} (${item.period})`,
      ...item.achievements.map(line => `- ${line}`),
      '',
    ]),
    `## ${resume.awards.title}`,
    '',
    ...resume.awards.items.map(item => `- ${item.award}: ${item.place} (${item.period})`),
    '',
    `## ${resume.skills.title}`,
    '',
    ...resume.skills.groups.map(group => `- ${group.label}: ${group.items.join(', ')}`),
    '',
  ];
}

export async function buildLlmsFullTxt() {
  const resume = await getBaseResume('en');

  return [
    `# ${siteAuthor} — Resume`,
    '',
    `> ${pageSeoCopy.resume.en.description}`,
    '',
    `Source: ${localizedUrl('en', '/resume')} (Chinese: ${localizedUrl('zh', '/resume')})`,
    `GitHub: ${profileLinks.github}`,
    `LinkedIn: ${profileLinks.linkedin}`,
    '',
    ...resumeMarkdown(resume),
    '## Writing',
    '',
    ...blogLinks(),
    '',
  ].join('\n');
}
