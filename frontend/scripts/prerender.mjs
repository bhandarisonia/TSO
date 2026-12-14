import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TSO_CONTACT } from '../src/data/contactInfo.js';
import { rawCoursesCatalog } from '../src/data/coursesCatalogData.js';
import { RESOURCE_HUBS } from '../src/data/resourceHubsData.js';
import {
  CANONICAL_ORIGIN,
  HOME_SEO,
  COURSES_PAGE_SEO,
  CAREER_GUIDANCE_SEO,
  RESOURCES_LANDING_SEO,
  CAREERS_PAGE_SEO,
  ABOUT_PAGE_SEO,
  CONTACT_PAGE_SEO,
  DIGITAL_MARKETING_LANDING_SEO,
  DIGITAL_MARKETING_LANDING_FAQS,
  DIGITAL_MARKETING_BLOG_LINKS,
  ABOUT_INSTITUTE_FAQS,
  CONTACT_FAQS,
  getCourseSeo,
  getCourseRelatedResources,
  getResourceHubSeo,
  buildOrganizationSchema,
  buildAboutPageSchema,
  buildContactPageSchema,
  buildCoursesCatalogSchema,
  buildCourseSchema,
  buildDigitalMarketingLandingSchema,
  buildBreadcrumbSchema,
} from '../src/data/seoData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJson(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function fullTitle(rawTitle) {
  const baseTitle = "Talent Shaper's Orbit";
  if (!rawTitle) return baseTitle;
  return rawTitle.includes(baseTitle) || /\bTSO\b/.test(rawTitle)
    ? rawTitle
    : `${rawTitle} | ${baseTitle}`;
}

function getPrerenderStyles() {
  return `<style id="tso-prerender-styles">
      .tso-ssg{min-height:100vh;font-family:'Plus Jakarta Sans',ui-sans-serif,system-ui,-apple-system,sans-serif;background:#F5F7FA;color:#263244}
      html.dark .tso-ssg{background:#0B1221;color:#E2E8F0}
      .tso-ssg-header{background:#FFFFFF;border-bottom:1px solid #E2E8F0}
      html.dark .tso-ssg-header{background:#101827;border-bottom-color:rgba(255,255,255,0.08)}
      .tso-ssg-nav{max-width:1200px;margin:0 auto;padding:14px 24px;display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between}
      .tso-ssg-brand{display:inline-flex;align-items:center;gap:10px;font-weight:800;font-size:17px;text-decoration:none;color:#101827}
      html.dark .tso-ssg-brand{color:#FFFFFF}
      .tso-ssg-links{display:flex;flex-wrap:wrap;align-items:center;gap:18px;font-size:14px;font-weight:600}
      .tso-ssg-links a{color:#475569;text-decoration:none}
      html.dark .tso-ssg-links a{color:#CBD5E1}
      .tso-ssg-links a.tso-ssg-cta{padding:9px 18px;border-radius:10px;background:linear-gradient(90deg,#14B8A6,#0D9488);color:#FFFFFF;font-weight:700}
      .tso-ssg-main{max-width:1200px;margin:0 auto;padding:36px 24px 56px;line-height:1.65}
      .tso-ssg h1{font-size:clamp(1.75rem,3.6vw,2.75rem);line-height:1.15;font-weight:800;margin:0 0 14px;letter-spacing:-0.02em;color:#101827}
      html.dark .tso-ssg h1{color:#FFFFFF}
      .tso-ssg h2{font-size:1.3rem;font-weight:800;margin:32px 0 14px;color:#101827}
      html.dark .tso-ssg h2{color:#FFFFFF}
      .tso-ssg h3{font-size:1.05rem;font-weight:700;margin:0 0 6px;color:#101827}
      html.dark .tso-ssg h3{color:#FFFFFF}
      .tso-ssg p{margin:0 0 12px;color:#475569}
      html.dark .tso-ssg p{color:#CBD5E1}
      .tso-ssg a{color:#0D9488;text-decoration:none;font-weight:600}
      html.dark .tso-ssg a{color:#14B8A6}
      .tso-ssg ul{list-style:none;padding:0;margin:16px 0 24px;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
      .tso-ssg li{background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px 18px}
      html.dark .tso-ssg li{background:#151F32;border-color:rgba(255,255,255,0.09)}
      .tso-ssg article,.tso-ssg section{background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px 18px;margin-bottom:14px}
      html.dark .tso-ssg article,html.dark .tso-ssg section{background:#151F32;border-color:rgba(255,255,255,0.09)}
      .tso-ssg-footer{border-top:1px solid #E2E8F0;padding:24px;max-width:1200px;margin:24px auto 0;font-size:14px}
      html.dark .tso-ssg-footer{border-top-color:rgba(255,255,255,0.08)}
    </style>`;
}

function renderSiteHeader() {
  return `
    <header class="tso-ssg-header">
      <nav aria-label="Primary navigation" class="tso-ssg-nav">
        <a href="/" class="tso-ssg-brand">
          <img src="/tso-logo.jpg" alt="Talent Shaper's Orbit" style="height:34px;width:auto;border-radius:8px;object-fit:cover;" />
          <span>Talent Shaper's Orbit</span>
        </a>
        <div class="tso-ssg-links">
          <a href="/">Home</a>
          <a href="/courses">Courses</a>
          <a href="/about">About Us</a>
          <a href="/career-guidance">Career Guidance</a>
          <a href="/resources">Resources</a>
          <a href="/contact" class="tso-ssg-cta">Get Started</a>
        </div>
      </nav>
    </header>
  `;
}

function renderSiteFooter() {
  return `
    <footer class="tso-ssg-footer">
      <p><strong>${esc(TSO_CONTACT.brandName || "Talent Shaper's Orbit")}</strong> — ${esc(TSO_CONTACT.address)}</p>
      <p>Phone: <a href="${esc(TSO_CONTACT.telHref)}">${esc(TSO_CONTACT.phoneDisplay)}</a> | Email: <a href="mailto:${esc(TSO_CONTACT.email)}">${esc(TSO_CONTACT.email)}</a></p>
      <p style="margin-top:8px;">
        <a href="/careers">Careers</a> · <a href="/privacy-policy">Privacy Policy</a> · <a href="/terms">Terms &amp; Conditions</a>
      </p>
    </footer>
  `;
}

function replaceMetaContent(html, attrName, attrVal, newContent) {
  const escapedAttr = attrVal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(
    `<meta\\s+${attrName}=(?:"${escapedAttr}"|'${escapedAttr}')\\s+content=(?:"[^"]*"|'[^']*')\\s*\\/?>`,
    'i'
  );
  return html.replace(
    pattern,
    `<meta ${attrName}="${attrVal}" content="${esc(newContent)}" />`
  );
}

function buildHtmlDocument(template, { title, description, keywords, canonicalPath, structuredData, bodyHtml }) {
  const resolvedTitle = fullTitle(title);
  const resolvedDesc = description || HOME_SEO.description;
  const resolvedKeywords = keywords || HOME_SEO.keywords;
  const canonicalUrl = `${CANONICAL_ORIGIN}${canonicalPath === '/' ? '/' : canonicalPath}`;
  const ogImage = `${CANONICAL_ORIGIN}/tso-logo.jpg`;

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(resolvedTitle)}</title>`);
  html = replaceMetaContent(html, 'name', 'description', resolvedDesc);
  html = replaceMetaContent(html, 'name', 'keywords', resolvedKeywords);
  html = replaceMetaContent(html, 'property', 'og:title', resolvedTitle);
  html = replaceMetaContent(html, 'property', 'og:description', resolvedDesc);

  const extraHeadTags = [
    getPrerenderStyles(),
    `<link rel="canonical" href="${esc(canonicalUrl)}" />`,
    `<meta property="og:url" content="${esc(canonicalUrl)}" />`,
    `<meta property="og:image" content="${esc(ogImage)}" />`,
    `<meta name="twitter:title" content="${esc(resolvedTitle)}" />`,
    `<meta name="twitter:description" content="${esc(resolvedDesc)}" />`,
    `<meta name="twitter:image" content="${esc(ogImage)}" />`,
    structuredData
      ? `<script id="tso-dynamic-structured-data" type="application/ld+json">${safeJson(structuredData)}</script>`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  html = html.replace('</head>', `    ${extraHeadTags}\n  </head>`);
  html = html.replace(
    /<div\s+id=["']root["']\s*>\s*<\/div>/i,
    `<div id="root"><div class="tso-ssg">${renderSiteHeader()}<main class="tso-ssg-main">${bodyHtml}</main>${renderSiteFooter()}</div></div>`
  );

  return html;
}

function renderHomeBody() {
  const catalogCourses = rawCoursesCatalog.filter((c) => c.slug !== 'language');
  return `
    <h1>Training Institute in Greater Noida West</h1>
    <p>${esc(HOME_SEO.description)}</p>
    <p>Visit our center at ${esc(TSO_CONTACT.address)} near Noida Extension &amp; Noida, or join live interactive online coaching classes from anywhere in India with a 2-day free demo.</p>
    <h2>IT, Computer &amp; Language Courses in Greater Noida West &amp; Noida</h2>
    <ul>
      ${catalogCourses
        .map(
          (c) =>
            `<li><h3><a href="${esc(c.href)}">${esc(c.title)}</a> (${esc(c.duration)})</h3><p>${esc(c.description)}</p></li>`
        )
        .join('\n      ')}
    </ul>
    <h2>Spoken English, French &amp; German Classes in Greater Noida West</h2>
    <ul>
      <li><a href="/courses/english-language">Spoken English Classes in Greater Noida West</a> (English Speaking Course in Noida)</li>
      <li><a href="/courses/french-language">French Classes in Greater Noida West</a> (French Language Course in Noida — DELF A1–B2)</li>
      <li><a href="/courses/german-language">German Classes in Greater Noida West</a> (German Language Course in Noida — Goethe A1–B2)</li>
    </ul>
    <h2>Free Blogs, Tutorials &amp; Study Guides</h2>
    <p>Looking for our dedicated Greater Noida Digital Marketing guide? Visit <a href="/digital-marketing-course-greater-noida">Best Coaching Institute for Digital Marketing in Greater Noida</a>, explore guides at our <a href="/resources">TSO Knowledge Hub</a>, or book your <a href="/contact">2-day free demo class</a>.</p>
  `;
}

function renderAboutBody() {
  return `
    <h1>Computer Institute in Greater Noida West</h1>
    <p>${esc(ABOUT_PAGE_SEO.description)}</p>
    <h2>Courses at Our Training Institute in Greater Noida West</h2>
    <ul>
      ${rawCoursesCatalog
        .filter((c) => c.slug !== 'language')
        .map((c) => `<li><a href="${esc(c.href)}">${esc(c.title)}</a> — ${esc(c.duration)}</li>`)
        .join('\n      ')}
    </ul>
    <h2>Frequently Asked Questions About Talent Shaper's Orbit</h2>
    ${ABOUT_INSTITUTE_FAQS.map(
      (f) => `<div><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`
    ).join('\n    ')}
  `;
}

function renderCoursesCatalogBody() {
  const catalogCourses = rawCoursesCatalog.filter((c) => c.slug !== 'language');
  return `
    <h1>IT &amp; Skill Courses in Greater Noida West</h1>
    <p>${esc(COURSES_PAGE_SEO.description)} Explore our dedicated <a href="/digital-marketing-course-greater-noida">Digital Marketing Coaching in Greater Noida</a> landing page.</p>
    ${catalogCourses
      .map(
        (c) => `
        <article>
          <h2><a href="${esc(c.href)}">${esc(c.title)}</a></h2>
          <p>${esc(c.description)}</p>
          <p><strong>Duration:</strong> ${esc(c.duration)} | <strong>Level:</strong> ${esc(c.level)} | <strong>Mode:</strong> ${esc(c.mode)}</p>
        </article>`
      )
      .join('\n    ')}
  `;
}

function renderCourseDetailBody(course) {
  const seo = getCourseSeo(course.slug, course);
  const related = getCourseRelatedResources(course.slug);
  return `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/courses">Courses</a> &gt; <span>${esc(course.title)}</span></nav>
    <h1>${esc(seo.focusKeyword)}</h1>
    <p><strong>${esc(course.title)}</strong> — ${esc(course.tagline)}</p>
    <p>Duration: ${esc(course.duration)} | Level: ${esc(course.level)} | Mode: ${esc(course.mode)} | Schedule: ${esc(course.batchType)} | Certification: ${esc(course.certification)}</p>

    <h2>${esc(seo.focusKeyword)} — Overview</h2>
    <p>${esc(course.overview)} Serving students searching for ${esc(seo.secondaryKeyword)} and Tech Zone 4, Greater Noida West classes with a 2-day free live demo.</p>

    <h3>What Will You Learn in This Course?</h3>
    <ul>
      ${(course.highlights || []).map((item) => `<li>${esc(item)}</li>`).join('\n      ')}
    </ul>

    <h3>Which Tools &amp; Skills Are Covered?</h3>
    <p>${esc((course.tools || []).join(', '))}</p>

    <h2>What Is the Curriculum for ${esc(seo.secondaryKeyword || course.title)}?</h2>
    ${(course.curriculum || [])
      .map(
        (mod) => `
        <section>
          <h3>${esc(mod.module)}: ${esc(mod.title)} (${esc(mod.duration)})</h3>
          <ul>
            ${(mod.topics || []).map((t) => `<li>${esc(t)}</li>`).join('\n            ')}
          </ul>
          ${mod.project ? `<p>Hands-on Project: ${esc(mod.project)}</p>` : ''}
        </section>`
      )
      .join('\n    ')}

    <h2>Who Should Join This Course?</h2>
    <ul>
      ${(course.whoIsThisFor || []).map((w) => `<li>${esc(w)}</li>`).join('\n      ')}
    </ul>

    <h2>What Career Roles Can You Prepare For?</h2>
    <ul>
      ${(course.careerOutcomes || []).map((role) => `<li>${esc(role)}</li>`).join('\n      ')}
    </ul>

    <h2>Who Teaches ${esc(course.title)} &amp; How Are Classes Delivered?</h2>
    <p>Sessions are taught by ${esc(course.facultyTeam || 'TSO Academic Faculty')} at ${esc(TSO_CONTACT.address)} and live online, including a 2-day free live demo class.</p>
    <h3>Helpful Blogs, Tutorials &amp; Practice Guides for ${esc(course.title)}</h3>
    <ul>
      ${related.map((r) => `<li><a href="${esc(r.href)}">${esc(r.title)}</a> (${esc(r.typeLabel)})</li>`).join('\n      ')}
    </ul>

    <h2>Frequently Asked Questions About ${esc(course.title)}</h2>
    ${(course.faqs || [])
      .map((f) => `<div><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`)
      .join('\n    ')}
  `;
}

function renderContactBody() {
  return `
    <h1>Contact Our Training Institute in Greater Noida West</h1>
    <p>${esc(CONTACT_PAGE_SEO.description)}</p>
    <p>Address: ${esc(TSO_CONTACT.address)} | Phone / WhatsApp: ${esc(TSO_CONTACT.phoneDisplay)} | Email: ${esc(TSO_CONTACT.email)}</p>
    <h2>Common Admissions Questions</h2>
    ${CONTACT_FAQS.map((f) => `<div><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`).join('\n    ')}
  `;
}

function renderCareerGuidanceBody() {
  return `
    <h1>Career Guidance in Greater Noida West</h1>
    <p>${esc(CAREER_GUIDANCE_SEO.description)}</p>
    <h2>Explore Career-Oriented Training Tracks</h2>
    <ul>
      ${rawCoursesCatalog
        .filter((c) => c.slug !== 'language')
        .map((c) => `<li><a href="${esc(c.href)}">${esc(c.title)}</a> — ${esc(c.description)}</li>`)
        .join('\n      ')}
    </ul>
  `;
}

function renderCareersBody() {
  return `
    <h1>Trainer &amp; Mentor Careers in Greater Noida West</h1>
    <p>${esc(CAREERS_PAGE_SEO.description)}</p>
    <p>Apply to teach AI tools, web development, digital marketing, basic computers, graphic design, spoken English, French, or German at ${esc(TSO_CONTACT.address)}.</p>
  `;
}

function renderResourcesLandingBody() {
  return `
    <h1>Learning Resources for Students</h1>
    <p>${esc(RESOURCES_LANDING_SEO.description)}</p>
    <h2>Explore Resource Categories</h2>
    <ul>
      ${RESOURCE_HUBS.map(
        (hub) =>
          `<li><h3><a href="${esc(hub.href)}">${esc(hub.title)}</a></h3><p>${esc(hub.description)}</p></li>`
      ).join('\n      ')}
    </ul>
  `;
}

function renderDigitalMarketingLandingBody() {
  return `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/courses">Courses</a> &gt; <span>Digital Marketing Course in Greater Noida</span></nav>
    <h1>Best Coaching Institute for Digital Marketing in Greater Noida</h1>
    <p>${esc(DIGITAL_MARKETING_LANDING_SEO.description)}</p>
    <h2>Digital Marketing Coaching in Greater Noida &amp; Greater Noida West</h2>
    <p>Located at ${esc(TSO_CONTACT.address)}, Talent Shaper's Orbit (TSO) is a practical Digital Marketing Institute in Greater Noida &amp; Greater Noida West offering small-batch mentorship, 2-day free live demo classes, and portfolio projects.</p>
    <h2>Why Choose TSO for Digital Marketing Training?</h2>
    <ul>
      <li><h3>Small-Batch Practical Mentorship</h3><p>Learn directly with TSO Digital Marketing faculty in interactive tool labs.</p></li>
      <li><h3>2-Day Free Live Demo Before Admission</h3><p>Evaluate teaching quality and syllabus clarity before enrolling.</p></li>
      <li><h3>Portfolio Assignments &amp; Tool Practice</h3><p>Build SEO audits, content calendars, WordPress pages, and campaign simulations.</p></li>
      <li><h3>Study Guides &amp; Honest Career Prep</h3><p>Downloadable checklists, interview prep, and transparent guidance with zero fake job guarantees.</p></li>
    </ul>
    <h2>Digital Marketing Course Syllabus in Greater Noida</h2>
    <ul>
      <li><h3>Search Engine Optimization (SEO)</h3><p>Keyword research, on-page &amp; technical SEO, Search Console, and Local SEO (Google Business Profile) for Greater Noida businesses.</p></li>
      <li><h3>Google Ads and Meta Ads</h3><p>Google Search &amp; Display setup, Meta Ads Manager audience targeting, pixel basics, and campaign optimization.</p></li>
      <li><h3>Social Media Marketing</h3><p>Instagram, LinkedIn, and YouTube growth calendars, reels hooks, and brand positioning.</p></li>
      <li><h3>Content Marketing and Email Marketing</h3><p>Landing page copywriting, lead magnets, Mailchimp lists, and nurturing sequences.</p></li>
      <li><h3>Google Analytics and WordPress</h3><p>WordPress landing page setup, GA4 conversion tracking, and UTM analytics reporting.</p></li>
      <li><h3>AI Tools for Digital Marketing</h3><p>Practical workflows with ChatGPT, Gemini, Claude, and Canva Magic Studio for research and creative testing.</p></li>
    </ul>
    <h2>Course Duration, Fees &amp; Online / Offline Classes</h2>
    <p>The 12-week program runs across weekday and weekend batches both offline at ${esc(TSO_CONTACT.address)} and live online. Call <a href="${esc(TSO_CONTACT.telHref)}">${esc(TSO_CONTACT.phoneDisplay)}</a> or email <a href="mailto:${esc(TSO_CONTACT.email)}">${esc(TSO_CONTACT.email)}</a> for current fee details and demo batch dates.</p>
    <h2>Digital Marketing Guides &amp; Career Articles</h2>
    <ul>
      ${DIGITAL_MARKETING_BLOG_LINKS.map((g) => `<li><a href="${esc(g.href)}">${esc(g.title)}</a> (${esc(g.typeLabel)})</li>`).join('\n      ')}
    </ul>
    <h2>Frequently Asked Questions</h2>
    ${DIGITAL_MARKETING_LANDING_FAQS.map((f) => `<div><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`).join('\n    ')}
    <p><a href="/contact">Request 2-Day Free Demo &amp; Syllabus</a> | <a href="/courses">Explore All Courses</a></p>
  `;
}

function renderResourceHubBody(hub) {
  return `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/resources">Resources</a> &gt; <span>${esc(hub.title)}</span></nav>
    <h1>${esc(hub.title)}</h1>
    <p>${esc(hub.description)} Curated by Talent Shaper's Orbit (${esc(TSO_CONTACT.address)}).</p>
    <h2>Categories in ${esc(hub.title)}</h2>
    <ul>
      ${(hub.categories || []).map((c) => `<li>${esc(c)}</li>`).join('\n      ')}
    </ul>
    <p><a href="/courses">Explore Courses</a> · <a href="/career-guidance">Career Guidance</a></p>
  `;
}

function writeRouteHtml(template, routePath, pageData) {
  const html = buildHtmlDocument(template, { ...pageData, canonicalPath: routePath });
  if (routePath === '/') {
    fs.writeFileSync(templatePath, html, 'utf8');
    return;
  }
  const cleanRel = routePath.replace(/^\/+/, '');
  const outPath = path.join(distDir, '_prerender', `${cleanRel}.html`);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
}

function main() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Built dist/index.html not found at ${templatePath}. Run vite build first.`);
  }

  const template = fs.readFileSync(templatePath, 'utf8');
  const catalogCourses = rawCoursesCatalog.filter((c) => c.slug !== 'language');

  const routes = [
    {
      path: '/',
      title: HOME_SEO.title,
      description: HOME_SEO.description,
      keywords: HOME_SEO.keywords,
      structuredData: buildOrganizationSchema(CANONICAL_ORIGIN),
      bodyHtml: renderHomeBody(),
    },
    {
      path: '/about',
      title: ABOUT_PAGE_SEO.title,
      description: ABOUT_PAGE_SEO.description,
      keywords: ABOUT_PAGE_SEO.keywords,
      structuredData: buildAboutPageSchema(CANONICAL_ORIGIN),
      bodyHtml: renderAboutBody(),
    },
    {
      path: '/courses',
      title: COURSES_PAGE_SEO.title,
      description: COURSES_PAGE_SEO.description,
      keywords: COURSES_PAGE_SEO.keywords,
      structuredData: buildCoursesCatalogSchema(CANONICAL_ORIGIN, catalogCourses),
      bodyHtml: renderCoursesCatalogBody(),
    },
    {
      path: '/career-guidance',
      title: CAREER_GUIDANCE_SEO.title,
      description: CAREER_GUIDANCE_SEO.description,
      keywords: CAREER_GUIDANCE_SEO.keywords,
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: CAREER_GUIDANCE_SEO.title,
            description: CAREER_GUIDANCE_SEO.description,
            url: `${CANONICAL_ORIGIN}/career-guidance`,
          },
          buildBreadcrumbSchema(
            [
              { name: 'Home', path: '/' },
              { name: 'Career Guidance', path: '/career-guidance' },
            ],
            CANONICAL_ORIGIN
          ),
        ],
      },
      bodyHtml: renderCareerGuidanceBody(),
    },
    {
      path: '/careers',
      title: CAREERS_PAGE_SEO.title,
      description: CAREERS_PAGE_SEO.description,
      keywords: CAREERS_PAGE_SEO.keywords,
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: CAREERS_PAGE_SEO.title,
            description: CAREERS_PAGE_SEO.description,
            url: `${CANONICAL_ORIGIN}/careers`,
          },
          buildBreadcrumbSchema(
            [
              { name: 'Home', path: '/' },
              { name: 'Careers', path: '/careers' },
            ],
            CANONICAL_ORIGIN
          ),
        ],
      },
      bodyHtml: renderCareersBody(),
    },
    {
      path: '/contact',
      title: CONTACT_PAGE_SEO.title,
      description: CONTACT_PAGE_SEO.description,
      keywords: CONTACT_PAGE_SEO.keywords,
      structuredData: buildContactPageSchema(CANONICAL_ORIGIN),
      bodyHtml: renderContactBody(),
    },
    {
      path: '/resources',
      title: RESOURCES_LANDING_SEO.title,
      description: RESOURCES_LANDING_SEO.description,
      keywords: RESOURCES_LANDING_SEO.keywords,
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: RESOURCES_LANDING_SEO.title,
            description: RESOURCES_LANDING_SEO.description,
            url: `${CANONICAL_ORIGIN}/resources`,
          },
          buildBreadcrumbSchema(
            [
              { name: 'Home', path: '/' },
              { name: 'Resources', path: '/resources' },
            ],
            CANONICAL_ORIGIN
          ),
        ],
      },
      bodyHtml: renderResourcesLandingBody(),
    },
    {
      path: '/privacy-policy',
      title: "Privacy Policy | Talent Shaper's Orbit",
      description:
        'Talent Shaper’s Orbit collects enquiry information solely to share course syllabi, batch timings, demo access, and academic guidance.',
      keywords: "Privacy Policy, Talent Shaper's Orbit, Computer Institute Greater Noida West",
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbSchema(
            [
              { name: 'Home', path: '/' },
              { name: 'Privacy Policy', path: '/privacy-policy' },
            ],
            CANONICAL_ORIGIN
          ),
        ],
      },
      bodyHtml:
        "<h1>How TSO Handles Your Information</h1><p>Talent Shaper's Orbit collects enquiry information solely to share course syllabi, batch timings, demo access, and academic guidance.</p>",
    },
    {
      path: '/terms',
      title: "Terms & Conditions | Talent Shaper's Orbit",
      description:
        'Guidelines covering course information, free Knowledge Hub materials, 2-day demo access, and transparent career guidance expectations.',
      keywords: "Terms & Conditions, Talent Shaper's Orbit, Computer Institute Greater Noida West",
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbSchema(
            [
              { name: 'Home', path: '/' },
              { name: 'Terms & Conditions', path: '/terms' },
            ],
            CANONICAL_ORIGIN
          ),
        ],
      },
      bodyHtml:
        "<h1>Website &amp; Program Terms</h1><p>Prospective learners may attend two live demo classes—online or in Tech Zone 4, Greater Noida West classroom labs—before enrolling.</p>",
    },
    {
      path: '/digital-marketing-course-greater-noida',
      title: DIGITAL_MARKETING_LANDING_SEO.title,
      description: DIGITAL_MARKETING_LANDING_SEO.description,
      keywords: DIGITAL_MARKETING_LANDING_SEO.keywords,
      structuredData: buildDigitalMarketingLandingSchema(CANONICAL_ORIGIN),
      bodyHtml: renderDigitalMarketingLandingBody(),
    },
  ];

  for (const course of rawCoursesCatalog) {
    const seo = getCourseSeo(course.slug, course);
    routes.push({
      path: `/courses/${course.slug}`,
      title: seo.title,
      description: seo.description,
      keywords: seo.keywords,
      structuredData: buildCourseSchema({ ...course, image: '' }, seo, CANONICAL_ORIGIN),
      bodyHtml: renderCourseDetailBody(course),
    });
  }

  for (const hub of RESOURCE_HUBS) {
    const hubSeo = getResourceHubSeo(hub);
    routes.push({
      path: hub.href,
      title: hubSeo.title,
      description: hubSeo.description,
      keywords: hubSeo.keywords,
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: hubSeo.title,
            description: hubSeo.description,
            url: `${CANONICAL_ORIGIN}${hub.href}`,
          },
          buildBreadcrumbSchema(
            [
              { name: 'Home', path: '/' },
              { name: 'Resources', path: '/resources' },
              { name: hub.title, path: hub.href },
            ],
            CANONICAL_ORIGIN
          ),
        ],
      },
      bodyHtml: renderResourceHubBody(hub),
    });
  }

  for (const route of routes) {
    writeRouteHtml(template, route.path, route);
  }

  console.log(`[prerender] Generated ${routes.length} static SEO/AEO/GEO HTML routes in dist/`);
}

main();
