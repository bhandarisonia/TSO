import Resource, { TYPE_TO_HUB_SLUG } from '../models/Resource.js';

function escapeXml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function getSitemapXml(req, res) {
  const siteUrl = (process.env.SITE_URL || 'http://localhost:5173').replace(/\/+$/, '');

  const staticPaths = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/courses', priority: '0.9', changefreq: 'weekly' },
    { path: '/courses/ai-tools', priority: '0.8', changefreq: 'monthly' },
    { path: '/courses/software-development', priority: '0.8', changefreq: 'monthly' },
    { path: '/courses/basic-computer', priority: '0.8', changefreq: 'monthly' },
    { path: '/courses/digital-marketing', priority: '0.8', changefreq: 'monthly' },
    { path: '/courses/graphic-video-design', priority: '0.8', changefreq: 'monthly' },
    { path: '/courses/english-language', priority: '0.8', changefreq: 'monthly' },
    { path: '/courses/french-language', priority: '0.8', changefreq: 'monthly' },
    { path: '/courses/german-language', priority: '0.8', changefreq: 'monthly' },
    { path: '/courses/language', priority: '0.8', changefreq: 'monthly' },
    { path: '/career-guidance', priority: '0.9', changefreq: 'weekly' },
    { path: '/about', priority: '0.7', changefreq: 'monthly' },
    { path: '/contact', priority: '0.8', changefreq: 'monthly' },
    { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
    { path: '/terms', priority: '0.3', changefreq: 'yearly' },
    { path: '/resources', priority: '0.9', changefreq: 'daily' },
    { path: '/resources/knowledge-hub', priority: '0.8', changefreq: 'daily' },
    { path: '/resources/learning-lab', priority: '0.8', changefreq: 'daily' },
    { path: '/resources/ai-discovery', priority: '0.8', changefreq: 'daily' },
    { path: '/resources/skill-guides', priority: '0.8', changefreq: 'weekly' },
    { path: '/resources/digital-pulse', priority: '0.8', changefreq: 'daily' },
    { path: '/resources/practice-zone', priority: '0.8', changefreq: 'weekly' },
  ];

  const publishedResources = await Resource.find({ status: 'published' })
    .select('slug resourceType updatedAt publishedAt')
    .sort({ publishedAt: -1 });

  const urls = [
    ...staticPaths.map(
      (item) => `  <url>
    <loc>${escapeXml(`${siteUrl}${item.path}`)}</loc>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
    ),
    ...publishedResources.map((doc) => {
      const hub = TYPE_TO_HUB_SLUG[doc.resourceType] || 'knowledge-hub';
      const lastmod = (doc.updatedAt || doc.publishedAt || new Date()).toISOString().split('T')[0];
      return `  <url>
    <loc>${escapeXml(`${siteUrl}/resources/${hub}/${doc.slug}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
    }),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  res.header('Content-Type', 'application/xml');
  res.send(xml);
}
