import type { BlogSeoConfig } from '@/lib/seo';

export const agentRuntimeAnatomyPost: BlogSeoConfig = {
  slug: 'blog/agent-runtime-anatomy',
  publishedTime: '2026-05-22T00:00:00.000Z',
  category: 'Technology',
  keywords: [
    'Claude Code',
    'AI Agent',
    'Agent Runtime',
    'Tool Calling',
    'Context Management',
    'Looped Reasoning',
    '源码阅读',
    '工具调用',
    '上下文管理',
  ],
  tags: ['Claude Code', 'AI Agent', 'Tool Calling', 'Context Management'],
  copy: {
    en: {
      title: 'Agents are not chatbots. They are runtimes that keep reconnecting the loop.',
      description:
        'A Claude Code source-reading note on how agent runtimes turn model output into tool execution, context updates, and continued reasoning.',
    },
    zh: {
      title: 'Agent 不是聊天机器人，而是一台会反复接线的运行时机器',
      description:
        '一篇 Claude Code 源码阅读笔记，拆解 Agent 运行时如何把模型输出变成工具执行、上下文更新和持续推理。',
    },
  },
};

export const multiAgentCollaborationPost: BlogSeoConfig = {
  slug: 'blog/multi-agent-collaboration',
  publishedTime: '2026-05-22T00:00:00.000Z',
  category: 'Technology',
  keywords: [
    'Claude Code',
    'Multi Agent',
    'Agent Swarm',
    'AI Agent',
    'Coordinator',
    'SendMessage',
    'Task Management',
    '源码阅读',
    '多智能体',
    '协作机制',
  ],
  tags: ['Claude Code', 'Multi Agent', 'Agent Swarm', 'Coordinator'],
  copy: {
    en: {
      title: 'Claude Code multi-agent turns collaboration into protocol.',
      description:
        'A detailed source-reading note on Claude Code multi-agent coordination: teams, task lists, mailboxes, agent lifecycles, permissions, and recoverable handoff.',
    },
    zh: {
      title: 'Claude Code 里的 Multi Agent：把协作做成协议',
      description:
        '一篇更深入的 Claude Code 源码阅读笔记，拆解 Multi Agent 如何通过 team、task list、mailbox、生命周期、权限和恢复机制协作。',
    },
  },
};

/** Every published post. Sitemap, OG images and llms.txt read from this list. */
export const blogPosts: BlogSeoConfig[] = [agentRuntimeAnatomyPost, multiAgentCollaborationPost];

export function findBlogPost(slug: string) {
  return blogPosts.find(post => post.slug === slug);
}
