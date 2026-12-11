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
