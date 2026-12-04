import {
  Newspaper,
  GraduationCap,
  Bot,
  BookOpen,
  Zap,
  FolderOpen,
} from 'lucide-react';

export const HUB_ICON_MAP = {
  Newspaper,
  GraduationCap,
  Bot,
  BookOpen,
  Zap,
  FolderOpen,
};

export const RESOURCE_HUBS = [
  {
    hubSlug: 'knowledge-hub',
    resourceType: 'article',
    title: 'Knowledge Hub',
    shortLabel: 'Article',
    description:
      'Articles, insights and useful knowledge across technology, AI, digital marketing and creativity.',
    href: '/resources/knowledge-hub',
    icon: 'Newspaper',
    categories: [
      'Artificial Intelligence',
      'Technology',
      'Development',
      'Digital Marketing',
      'Design & Creativity',
      'Computer Education',
      'Languages',
      'Career & Learning',
    ],
  },
  {
    hubSlug: 'learning-lab',
    resourceType: 'tutorial',
    title: 'Learning Lab',
    shortLabel: 'Tutorial',
    description:
      'Practical tutorials, demonstrations and step-by-step learning experiences.',
    href: '/resources/learning-lab',
    icon: 'GraduationCap',
    categories: [
      'AI Tools',
      'Website Development',
      'Computer Education',
      'Digital Marketing',
      'Graphic Design',
      'Video Editing',
      'Language Learning',
    ],
  },
  {
    hubSlug: 'ai-discovery',
    resourceType: 'ai-tool',
    title: 'AI Discovery',
    shortLabel: 'AI Tool',
    description:
      'Discover useful AI tools for writing, designing, coding, video creation and productivity.',
    href: '/resources/ai-discovery',
    icon: 'Bot',
    categories: [
      'AI Writing & Assistants',
      'AI Image & Design',
      'AI Video',
      'AI Coding',
      'AI Research',
      'AI Productivity',
    ],
  },
  {
    hubSlug: 'skill-guides',
    resourceType: 'guide',
    title: 'Skill Guides',
    shortLabel: 'Guide',
    description:
      'Downloadable learning guides, beginner roadmaps, cheat sheets and educational notes.',
    href: '/resources/skill-guides',
    icon: 'BookOpen',
    categories: [
      'Artificial Intelligence',
      'Digital Marketing',
      'Development',
      'Computer Education',
      'Languages',
      'Career & Learning',
    ],
  },
  {
    hubSlug: 'digital-pulse',
    resourceType: 'update',
    title: 'Digital Pulse',
    shortLabel: 'Update',
    description:
      'Explore emerging technologies, software updates and digital industry trends.',
    href: '/resources/digital-pulse',
    icon: 'Zap',
    categories: [
      'AI Developments',
      'New Software',
      'Digital Marketing Trends',
      'Website Development',
      'Creative Technology',
      'Emerging Tools',
    ],
  },
  {
    hubSlug: 'practice-zone',
    resourceType: 'practice',
    title: 'Practice Zone',
    shortLabel: 'Practice',
    description:
      'Exercises, worksheets, coding examples and practical learning materials.',
    href: '/resources/practice-zone',
    icon: 'FolderOpen',
    categories: [
      'Programming Exercises',
      'Excel Worksheets',
      'Computer Practice Sheets',
      'English Grammar Exercises',
      'Digital Marketing Checklists',
      'Graphic Design Practice Tasks',
    ],
  },
];

export const LEGACY_HUB_ALIASES = {
  blogs: 'knowledge-hub',
  tutorials: 'learning-lab',
  'ai-tools': 'ai-discovery',
  'learning-guides': 'skill-guides',
  'tech-updates': 'digital-pulse',
  'learning-materials': 'practice-zone',
};

export const TYPE_TO_HUB = Object.fromEntries(
  RESOURCE_HUBS.map((hub) => [hub.resourceType, hub])
);

export const TYPE_TO_HUB_SLUG = Object.fromEntries(
  RESOURCE_HUBS.map((hub) => [hub.resourceType, hub.hubSlug])
);

export function getHubConfig(slug) {
  const normalized = LEGACY_HUB_ALIASES[slug] || slug;
  return RESOURCE_HUBS.find((h) => h.hubSlug === normalized) || null;
}

export function getResourceDetailHref(resource) {
  if (!resource?.slug) return '/resources';
  const hub = TYPE_TO_HUB[resource.resourceType] || RESOURCE_HUBS[0];
  return `/resources/${hub.hubSlug}/${resource.slug}`;
}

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
      'An introduction to modern AI productivity workflows across writing, research, and coding.',
    content:
      '## Sample Preview Content\nThis sample preview is shown because no published resources were found in the database yet.',
    resourceType: 'article',
    category: 'Artificial Intelligence',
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
      'Step-by-step introduction to semantic HTML and responsive CSS Grid layouts.',
    resourceType: 'tutorial',
    category: 'Website Development',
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
      'Conversational AI assistant for drafting, summarization, coding help, and brainstorming.',
    resourceType: 'ai-tool',
    category: 'AI Writing & Assistants',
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
      'Starter reference covering structured prompting and everyday verification habits.',
    resourceType: 'guide',
    category: 'Artificial Intelligence',
    fileType: 'PDF',
    isSample: true,
    publishedAt: '2026-11-15T12:00:00Z',
  },
  {
    _id: 'sample-update-1',
    slug: 'structured-context-tool-use-ai-workflows',
    title: 'Why Structured Context Matters in Modern AI Workflows',
    description:
      'How clean source context and verification improve reliability across team workflows.',
    content: '## Sample Update\nSeed or publish Digital Pulse updates in MongoDB to display live entries.',
    resourceType: 'update',
    category: 'AI Developments',
    readingTime: '3 min read',
    isSample: true,
    publishedAt: '2026-11-22T09:00:00Z',
  },
  {
    _id: 'sample-practice-1',
    slug: 'excel-sales-revenue-practice-worksheet',
    title: 'Excel Sales & Revenue Practice Worksheet',
    description:
      'Practice revenue formulas and regional pivot summaries with a sample dataset.',
    resourceType: 'practice',
    category: 'Excel Worksheets',
    difficulty: 'Beginner',
    duration: '30 mins',
    isSample: true,
    publishedAt: '2026-11-08T11:00:00Z',
  },
];
