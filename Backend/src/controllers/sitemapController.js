import Resource, { TYPE_TO_HUB_SLUG } from '../models/Resource.js';
import Course from '../models/Course.js';

const CANONICAL_SITE_URL = 'https://talentshapersorbit.com';

const FALLBACK_COURSE_SLUGS = [
  'ai-tools',
  'software-development',
  'basic-computer',
  'digital-marketing',
  'graphic-video-design',
  'english-language',
  'french-language',
  'german-language',
  'language',
];

function resolveSiteUrl() {
  const configured = (process.env.SITE_URL || '').trim().replace(/\/+$/, '');
  if (!configured || /talentshapersorbit\.in$/i.test(configured)) {
    return CANONICAL_SITE_URL;
  }
  return configured;
}

function escapeXml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatLastMod(dateValue) {
  if (!dateValue) return '';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().split('T')[0];
}

function renderUrlEntry({ loc, lastmod, changefreq, priority }) {
  const lines = [`  <url>`, `    <loc>${escapeXml(loc)}</loc>`];
  if (lastmod) {
    lines.push(`    <lastmod>${escapeXml(lastmod)}</lastmod>`);
  }
  if (changefreq) {
    lines.push(`    <changefreq>${escapeXml(changefreq)}</changefreq>`);
  }
  if (priority) {
    lines.push(`    <priority>${escapeXml(priority)}</priority>`);
  }
  lines.push(`  </url>`);
  return lines.join('\n');
}

export async function getSitemapXml(req, res) {
  const siteUrl = resolveSiteUrl();

  const staticPaths = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/about', priority: '0.8', changefreq: 'monthly' },
    { path: '/courses', priority: '0.9', changefreq: 'weekly' },
    { path: '/digital-marketing-course-greater-noida', priority: '0.9', changefreq: 'weekly' },
    { path: '/career-guidance', priority: '0.9', changefreq: 'weekly' },
    { path: '/careers', priority: '0.8', changefreq: 'weekly' },
    { path: '/contact', priority: '0.8', changefreq: 'monthly' },
    { path: '/resources', priority: '0.9', changefreq: 'daily' },
    { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
    { path: '/terms', priority: '0.3', changefreq: 'yearly' },
    { path: '/resources/knowledge-hub', priority: '0.8', changefreq: 'daily' },
    { path: '/resources/learning-lab', priority: '0.8', changefreq: 'daily' },
    { path: '/resources/ai-discovery', priority: '0.8', changefreq: 'daily' },
    { path: '/resources/skill-guides', priority: '0.8', changefreq: 'weekly' },
    { path: '/resources/digital-pulse', priority: '0.8', changefreq: 'daily' },
    { path: '/resources/practice-zone', priority: '0.8', changefreq: 'weekly' },
  ];

  const [allCourses, publishedResources] = await Promise.all([
    Course.find().select('slug isActive updatedAt createdAt displayOrder').sort({ displayOrder: 1, createdAt: 1 }).lean(),
    Resource.find({ status: 'published' }).select('slug resourceType updatedAt publishedAt').sort({ publishedAt: -1 }).lean(),
  ]);

  const inactiveCourseSlugs = new Set(
    allCourses.filter((doc) => doc.isActive === false && doc.slug).map((doc) => String(doc.slug).trim().toLowerCase())
  );

  const courseEntries = new Map();
  for (const slug of FALLBACK_COURSE_SLUGS) {
    if (!inactiveCourseSlugs.has(slug)) {
      courseEntries.set(slug, { path: `/courses/${slug}`, priority: '0.8', changefreq: 'monthly', lastmod: '' });
    }
  }
  for (const doc of allCourses) {
    const slug = String(doc.slug || '').trim().toLowerCase();
    if (!slug || doc.isActive === false) continue;
    courseEntries.set(slug, {
      path: `/courses/${slug}`,
      priority: '0.8',
      changefreq: 'monthly',
      lastmod: formatLastMod(doc.updatedAt || doc.createdAt),
    });
  }

  const seenLocs = new Set();
  const urlBlocks = [];

  const pushEntry = ({ path, lastmod, changefreq, priority }) => {
    const loc = `${siteUrl}${path}`;
    if (seenLocs.has(loc)) return;
    seenLocs.add(loc);
    urlBlocks.push(renderUrlEntry({ loc, lastmod, changefreq, priority }));
  };

  for (const item of staticPaths) {
    pushEntry(item);
  }

  for (const courseItem of courseEntries.values()) {
    pushEntry(courseItem);
  }

  for (const doc of publishedResources) {
    const slug = String(doc.slug || '').trim();
    if (!slug) continue;
    const hub = TYPE_TO_HUB_SLUG[doc.resourceType] || 'knowledge-hub';
    pushEntry({
      path: `/resources/${hub}/${slug}`,
      lastmod: formatLastMod(doc.updatedAt || doc.publishedAt),
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlBlocks.join('\n')}
</urlset>`;

  res.header('Content-Type', 'application/xml; charset=utf-8');
  res.send(xml);
}
