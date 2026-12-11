import {
  Newspaper,
  GraduationCap,
  Bot,
  BookOpen,
  Zap,
  FolderOpen,
} from 'lucide-react';
import {
  RESOURCE_HUBS,
  LEGACY_HUB_ALIASES,
  TYPE_TO_HUB,
  TYPE_TO_HUB_SLUG,
  getHubConfig,
  getResourceDetailHref,
} from './resourceHubsData.js';

export const HUB_ICON_MAP = {
  Newspaper,
  GraduationCap,
  Bot,
  BookOpen,
  Zap,
  FolderOpen,
};

export {
  RESOURCE_HUBS,
  LEGACY_HUB_ALIASES,
  TYPE_TO_HUB,
  TYPE_TO_HUB_SLUG,
  getHubConfig,
  getResourceDetailHref,
};

export function formatResourceDate(dateValue) {
  if (!dateValue) return '';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function headingSlug(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}

export function extractHeadings(markdown = '') {
  const lines = String(markdown || '').split('\n');
  const headings = [];
  let inCode = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith('```')) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;

    if (line.startsWith('## ')) {
      const text = line.slice(3).trim();
      headings.push({ id: headingSlug(text), text, level: 2 });
    } else if (line.startsWith('### ')) {
      const text = line.slice(4).trim();
      headings.push({ id: headingSlug(text), text, level: 3 });
    }
  }
  return headings;
}

/**
 * Clearly marked sample previews used ONLY when MongoDB has zero published items.
 */
export const SAMPLE_FALLBACK_RESOURCES = [
  {
    _id: 'sample-article-1',
    slug: 'ai-tools-changing-work',
    title: 'How AI Tools Are Changing the Way We Work',
    description:
      'An introduction to modern AI productivity workflows across writing, research, and coding from TSO (AI Tools Training in Greater Noida West & Noida).',
    content:
      '## Sample Preview Content\nExplore practical generative AI workflows for writing, research, and automation. Visit our [AI Tools Training in Greater Noida West](/courses/ai-tools) program for hands-on mentor guidance.',
    resourceType: 'article',
    category: 'Artificial Intelligence',
    focusKeyword: 'AI Tools Training in Greater Noida West',
    secondaryKeyword: 'AI Tools Course in Noida',
    tags: ['AI Tools Training in Greater Noida West', 'AI Tools Course in Noida'],
    author: 'TSO Editorial Team',
    readingTime: '5 min read',
    isFeatured: true,
    isSample: true,
    publishedAt: '2026-11-18T10:00:00Z',
  },
  {
    _id: 'sample-tutorial-1',
    slug: 'responsive-hero-grid-html-css',
    title: 'Build a Clean Responsive Hero & Feature Grid in HTML & CSS',
    description:
      'Step-by-step introduction to semantic HTML and responsive CSS Grid layouts for Web Development & Web Designing learners in Greater Noida West & Noida.',
    resourceType: 'tutorial',
    category: 'Website Development',
    focusKeyword: 'Web Development Course in Greater Noida West',
    secondaryKeyword: 'Web Designing Course in Noida',
    difficulty: 'Beginner',
    duration: '25 mins',
    tutorialFormat: 'Article',
    steps: [
      {
        title: 'Create semantic sections',
        description: 'Structure your hero and feature cards with <section> and <article> tags.',
      },
    ],
    isFeatured: true,
    isSample: true,
    publishedAt: '2026-11-16T09:00:00Z',
  },
  {
    _id: 'sample-tool-1',
    slug: 'chatgpt',
    title: 'ChatGPT',
    description:
      'Conversational AI assistant for drafting, summarization, coding help, and brainstorming covered in AI Tools Training in Greater Noida West & Noida.',
    resourceType: 'ai-tool',
    category: 'AI Writing & Assistants',
    focusKeyword: 'AI Tools Training in Greater Noida West',
    secondaryKeyword: 'AI Tools Course in Noida',
    externalUrl: 'https://chatgpt.com',
    features: ['Conversational drafting and summarization', 'Code explanation support'],
    useCases: ['Study notes', 'Writing workflows'],
    isSample: true,
    publishedAt: '2026-11-14T08:00:00Z',
  },
  {
    _id: 'sample-guide-1',
    slug: 'ai-tools-beginner-guide',
    title: 'AI Tools Beginner Guide',
    description:
      'Starter reference covering structured prompting and verification habits by Talent Shaper’s Orbit (Greater Noida West & Noida).',
    resourceType: 'guide',
    category: 'Artificial Intelligence',
    focusKeyword: 'AI Tools Training in Greater Noida West',
    secondaryKeyword: 'AI Tools Course in Noida',
    fileType: 'PDF',
    isSample: true,
    publishedAt: '2026-11-15T12:00:00Z',
  },
  {
    _id: 'sample-update-1',
    slug: 'structured-context-tool-use-ai-workflows',
    title: 'Why Structured Context Matters in Modern AI Workflows',
    description:
      'How clean source context and verification improve reliability across workflows shared by TSO Training Institute in Greater Noida West & Noida.',
    content: '## Sample Update\nExplore how structured context powers modern workflows alongside [IT & AI Training in Greater Noida West](/courses/ai-tools).',
    resourceType: 'update',
    category: 'AI Developments',
    focusKeyword: 'AI Tools Training in Greater Noida West',
    secondaryKeyword: 'AI Tools Course in Noida',
    readingTime: '3 min read',
    isSample: true,
    publishedAt: '2026-11-22T09:00:00Z',
  },
  {
    _id: 'sample-practice-1',
    slug: 'excel-sales-revenue-practice-worksheet',
    title: 'Excel Sales & Revenue Practice Worksheet',
    description:
      'Practice revenue formulas and pivot summaries with this worksheet from our Computer Institute in Greater Noida West & Basic Computer Course in Noida.',
    resourceType: 'practice',
    category: 'Excel Worksheets',
    focusKeyword: 'Computer Classes in Greater Noida West',
    secondaryKeyword: 'Basic Computer Course in Noida',
    difficulty: 'Beginner',
    duration: '30 mins',
    isSample: true,
    publishedAt: '2026-11-08T11:00:00Z',
  },
];
