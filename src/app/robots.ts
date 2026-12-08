import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';

const privatePaths = ['/private/', '/en/private/', '/zh/private/', '/api/private/'];

// AI search / answer engines that fetch pages to cite them: allowed.
const aiSearchBots = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
];

// Crawlers that collect model-training data: blocked (search indexing is unaffected).
const aiTrainingBots = [
  'GPTBot',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'Bytespider',
  'meta-externalagent',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: privatePaths },
      { userAgent: aiSearchBots, allow: '/', disallow: privatePaths },
      { userAgent: aiTrainingBots, disallow: '/' },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
