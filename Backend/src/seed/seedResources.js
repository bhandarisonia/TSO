import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Resource from '../models/Resource.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsRoot = path.resolve(__dirname, '../../uploads');
const imagesDir = path.join(uploadsRoot, 'images');
const filesDir = path.join(uploadsRoot, 'files');

fs.mkdirSync(imagesDir, { recursive: true });
fs.mkdirSync(filesDir, { recursive: true });

/**
 * Create a clean, valid single/multi-line PDF file locally so downloads work out of the box.
 */
function wrapPdfLine(text, maxChars = 84) {
  const words = String(text || '').split(/\s+/);
  const out = [];
  let current = '';
  for (const w of words) {
    if (!current) {
      current = w;
    } else if (current.length + 1 + w.length <= maxChars) {
      current += ` ${w}`;
    } else {
      out.push(current);
      current = w;
    }
  }
  if (current) out.push(current);
  return out.length ? out : [''];
}

function buildSimplePdfBuffer(title, lines) {
  const safe = (str) =>
    String(str)
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');

  const expanded = [];
  for (const raw of lines) {
    const str = String(raw || '');
    if (str.startsWith('## ')) {
      expanded.push({ type: 'heading', text: str.slice(3).trim() });
    } else if (!str.trim()) {
      expanded.push({ type: 'spacer', text: '' });
    } else {
      for (const wrapped of wrapPdfLine(str, 84)) {
        expanded.push({ type: 'body', text: wrapped });
      }
    }
  }

  const streamLines = [
    'BT',
    '/F2 18 Tf',
    '48 756 Td',
    `(${safe(title)}) Tj`,
    '/F1 10 Tf',
    '0 -20 Td',
    `(Talent Shaper's Orbit | Practical Skill Guide | talentshapersorbit.com) Tj`,
    '0 -18 Td',
    `(______________________________________________________________________________________) Tj`,
    '0 -16 Td',
  ];

  for (const item of expanded.slice(0, 42)) {
    if (item.type === 'spacer') {
      streamLines.push('0 -8 Td');
    } else if (item.type === 'heading') {
      streamLines.push('0 -6 Td');
      streamLines.push('/F2 12 Tf');
      streamLines.push(`(${safe(item.text)}) Tj`);
      streamLines.push('0 -15 Td');
    } else {
      streamLines.push('/F1 10 Tf');
      streamLines.push(`(${safe(item.text)}) Tj`);
      streamLines.push('0 -14 Td');
    }
  }
  streamLines.push('ET');

  const streamContent = streamLines.join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, 'utf8')} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }
  const xrefStart = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  return Buffer.from(pdf, 'utf8');
}

function buildSvgBanner(filename, { badge, title, accent = '#FF6B1A', secondary = '#14B8A6' }) {
  const esc = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#101827"/>
      <stop offset="100%" stop-color="#18243A"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1050" cy="110" r="220" fill="${accent}" opacity="0.16"/>
  <circle cx="150" cy="540" r="240" fill="${secondary}" opacity="0.14"/>
  <rect x="72" y="72" width="1056" height="486" rx="28" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
  <rect x="110" y="128" width="260" height="42" rx="21" fill="${secondary}" opacity="0.2"/>
  <text x="134" y="155" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="${secondary}">${esc(badge)}</text>
  <text x="110" y="255" font-family="Arial, sans-serif" font-size="46" font-weight="800" fill="#FFFFFF">${esc(title.slice(0, 36))}</text>
  ${title.length > 36 ? `<text x="110" y="318" font-family="Arial, sans-serif" font-size="46" font-weight="800" fill="#FFFFFF">${esc(title.slice(36, 74))}</text>` : ''}
  <rect x="110" y="455" width="90" height="6" rx="3" fill="${accent}"/>
  <text x="110" y="505" font-family="Arial, sans-serif" font-size="22" font-weight="600" fill="#94A3B8">Talent Shaper's Orbit — Knowledge Hub</text>
</svg>`;
  const filePath = path.join(imagesDir, filename);
  fs.writeFileSync(filePath, svg, 'utf8');
  return `/uploads/images/${filename}`;
}

function writePdfAsset(filename, title, lines) {
  const buf = buildSimplePdfBuffer(title, lines);
  const filePath = path.join(filesDir, filename);
  fs.writeFileSync(filePath, buf);
  const sizeKb = Math.max(1, Math.round(buf.length / 1024));
  return { fileUrl: `/uploads/files/${filename}`, fileType: 'PDF', fileSize: `${sizeKb} KB` };
}

function writeTextAsset(filename, content, fileType) {
  const buf = Buffer.from(content, 'utf8');
  const filePath = path.join(filesDir, filename);
  fs.writeFileSync(filePath, buf);
  const sizeKb = Math.max(1, Math.round(buf.length / 1024));
  return { fileUrl: `/uploads/files/${filename}`, fileType, fileSize: `${sizeKb} KB` };
}

function buildSeedData() {
  const imgAiWork = buildSvgBanner('ai-tools-work.svg', {
    badge: 'ARTIFICIAL INTELLIGENCE',
    title: 'How AI Tools Are Changing Modern Work',
    accent: '#FF6B1A',
    secondary: '#14B8A6',
  });
  const imgDigitalSkills = buildSvgBanner('digital-skills-2027.svg', {
    badge: 'CAREER & LEARNING',
    title: 'Essential Digital Skills for 2027',
    accent: '#14B8A6',
    secondary: '#FF6B1A',
  });
  const imgMarketing = buildSvgBanner('digital-marketing-guide.svg', {
    badge: 'DIGITAL MARKETING',
    title: 'Starting a Career in Digital Marketing',
    accent: '#FF6B1A',
    secondary: '#14B8A6',
  });
  const imgFullStack = buildSvgBanner('fullstack-roadmap.svg', {
    badge: 'DEVELOPMENT',
    title: 'Modern Full-Stack Web Architecture',
    accent: '#14B8A6',
    secondary: '#FF6B1A',
  });
  const imgDesign = buildSvgBanner('design-hierarchy.svg', {
    badge: 'DESIGN & CREATIVITY',
    title: 'Visual Hierarchy & Brand Storytelling',
    accent: '#FF6B1A',
    secondary: '#14B8A6',
  });
  const imgLang = buildSvgBanner('english-fluency.svg', {
    badge: 'LANGUAGES',
    title: 'Practical Techniques for Spoken Fluency',
    accent: '#14B8A6',
    secondary: '#FF6B1A',
  });

  const tutReact = buildSvgBanner('tut-react-landing.svg', {
    badge: 'LEARNING LAB • ARTICLE',
    title: 'Build a Responsive Landing Page in HTML & CSS',
    accent: '#14B8A6',
    secondary: '#FF6B1A',
  });
  const tutPrompt = buildSvgBanner('tut-prompt-workflow.svg', {
    badge: 'LEARNING LAB • VIDEO',
    title: 'Structured Prompting for Study & Office Tasks',
    accent: '#FF6B1A',
    secondary: '#14B8A6',
  });
  const tutSeo = buildSvgBanner('tut-seo-audit.svg', {
    badge: 'LEARNING LAB • ARTICLE',
    title: 'Step-by-Step Website SEO Checklist',
    accent: '#FF6B1A',
    secondary: '#14B8A6',
  });
  const tutExcel = buildSvgBanner('tut-excel-lookup.svg', {
    badge: 'LEARNING LAB • ARTICLE',
    title: 'Mastering XLOOKUP and Pivot Summaries in Excel',
    accent: '#14B8A6',
    secondary: '#FF6B1A',
  });

  const guideAiPdf = writePdfAsset('ai-tools-beginner-guide.pdf', 'AI Tools Beginner Guide', [
    '## 1. Understanding Modern AI Tools',
    '- Large Language Models (ChatGPT, Claude, Gemini): Generate text, summaries, plans, and code.',
    '- Image & Design AI (Midjourney, Canva Magic): Create visual concepts, posters, and thumbnails.',
    '- Research Assistants (Perplexity): Find cited answers faster with source verification.',
    '## 2. The 4-Part Prompt Framework (R-C-T-F)',
    '- Role: Tell AI who to act as (e.g., "Act as a senior digital marketing trainer").',
    '- Context: Share background, audience, and constraints.',
    '- Task: State the exact output you need (e.g., "Create a 5-day Instagram content plan").',
    '- Format: Specify structure (bullet list, table, 150 words, JSON, or email draft).',
    '## 3. Practical Everyday Workflows',
    '- Study Notes: Paste lecture notes and ask for 5 key takeaways + 5 quiz questions.',
    '- Office Emails: Draft polite client follow-ups, meeting recaps, and proposals in seconds.',
    '- Excel & Data: Describe the calculation you need and ask AI for the exact Excel formula.',
    '## 4. Verification & Data Privacy Rules',
    '- Always fact-check numbers, dates, legal claims, and code output before using them.',
    '- Never paste passwords, OTPs, bank details, or confidential client files into public AI chats.',
    '## 5. 14-Day Practice Challenge',
    '- Use AI for 3 real tasks daily: 1 writing task, 1 learning/research task, and 1 workflow.',
  ]);
  const guideMarketingPdf = writePdfAsset(
    'digital-marketing-fundamentals.pdf',
    'Digital Marketing Fundamentals',
    [
      '## 1. The 4-Stage Digital Growth Funnel',
      '- Awareness: Reach new audiences via SEO blog posts, Reels/Shorts, and display ads.',
      '- Consideration: Build trust with case studies, lead magnets, webinars, and email guides.',
      '- Conversion: Turn visitors into leads or buyers with clear landing pages and strong CTAs.',
      '- Retention: Keep customers engaged via WhatsApp updates, newsletters, and referral offers.',
      '## 2. Search Engine Optimization (SEO) Basics',
      '- Keyword Intent: Target what users actually search (informational vs high-intent buyer terms).',
      '- On-Page SEO: Optimize Title Tag, H1, meta description, image alt text, and internal links.',
      '- Technical SEO: Fast page load speed, mobile responsiveness, HTTPS, and clean URLs.',
      '## 3. Paid Media (Google Ads & Meta Ads)',
      '- Google Search Ads capture existing demand from people actively searching for a solution.',
      '- Meta (Instagram/Facebook) Ads create demand using interests, lookalikes, and video hooks.',
      '## 4. Core Metrics Every Marketer Tracks',
      '- CTR (Click-Through Rate): Clicks / Impressions x 100 (measures ad/headline appeal).',
      '- CPC (Cost Per Click) & CPL (Cost Per Lead): Tracks acquisition efficiency.',
      '- Conversion Rate & ROAS: Measures how effectively traffic turns into real revenue.',
    ]
  );
  const guideHtmlCssPdf = writePdfAsset('html-css-beginner-guide.pdf', 'HTML & CSS Beginner Guide', [
    '## 1. Semantic HTML5 Structure',
    '- Use <header>, <nav>, <main>, <section>, <article>, and <footer> instead of only <div>.',
    '- Keep one clear <h1> per page, followed by <h2> and <h3> in logical order.',
    '## 2. Accessibility & SEO Essentials',
    '- Always add meaningful alt="..." text on images and <label> tags on form inputs.',
    '- Use <button> for actions and <a href="..."> for navigation links.',
    '## 3. The CSS Box Model',
    '- Every element has: Content -> Padding -> Border -> Margin.',
    '- Use box-sizing: border-box so padding and borders stay inside the declared width.',
    '## 4. Modern Layout: Flexbox vs CSS Grid',
    '- Flexbox (display: flex): Best for 1-dimensional rows or columns (navbars, button groups).',
    '- CSS Grid (display: grid): Best for 2-dimensional card grids and responsive page layouts.',
    '## 5. Responsive Design Best Practices',
    '- Design mobile-first, then layer breakpoints (sm: 640px, md: 768px, lg: 1024px, xl: 1280px).',
    '- Use clamp() for fluid typography and relative units (rem, %, vw) instead of fixed pixels.',
  ]);
  const guideComputerPdf = writePdfAsset('computer-basics-guide.pdf', 'Computer Basics Guide', [
    '## 1. Smart File & Folder Organization',
    '- Keep separate folders for Documents, Projects, Invoices, and Downloads.',
    '- Use clear file names with dates (e.g., 2026-12-Resume-Updated.pdf) instead of "final2.pdf".',
    '## 2. Must-Know Windows Keyboard Shortcuts',
    '- Ctrl + C (Copy) | Ctrl + X (Cut) | Ctrl + V (Paste) | Ctrl + Z (Undo) | Ctrl + S (Save)',
    '- Alt + Tab (Switch apps) | Win + D (Show Desktop) | Win + Shift + S (Screenshot)',
    '## 3. Microsoft Word & Excel Essentials',
    '- Word: Use Heading Styles, 1-inch margins, consistent fonts, and Export as PDF for sharing.',
    '- Excel: Master =SUM(), =AVERAGE(), =COUNT(), =IF(), and basic data sorting/filtering.',
    '## 4. Internet, Email & Cloud Productivity',
    '- Write clear email subjects, use CC/BCC properly, and organize files in Google Drive/OneDrive.',
    '## 5. Digital Safety & Cyber Hygiene',
    '- Use strong unique passwords, enable 2-step verification, and never click unknown OTP links.',
  ]);
  const guideEnglishPdf = writePdfAsset('english-grammar-practice.pdf', 'English Grammar Practice', [
    '## 1. Core Tenses Quick Reference',
    '- Simple Present (Habits/Facts): "She manages client calls every morning."',
    '- Simple Past (Completed): "We launched the new campaign yesterday."',
    '- Present Perfect (Past linked to now): "I have completed the project report."',
    '## 2. Common Workplace Mistakes to Fix',
    '- Incorrect: "I am having two years experience." -> Correct: "I have two years of experience."',
    '- Incorrect: "Please revert back." -> Correct: "Please reply / get back to me."',
    '- Incorrect: "Each of the students are..." -> Correct: "Each of the students is..."',
    '## 3. Prepositions of Time & Place (in / on / at)',
    '- AT: exact times & specific points (at 10:30 AM, at the office, at the entrance).',
    '- ON: days, dates & surfaces (on Monday, on Dec 4, on the desk).',
    '- IN: months, years, cities & enclosed spaces (in December, in 2026, in Greater Noida).',
    '## 4. Daily 15-Minute Fluency Routine',
    '- Read 1 short article aloud (5 mins), speak on a topic for 2 mins, and review 5 new phrases.',
  ]);
  const guideInterviewPdf = writePdfAsset('interview-preparation-guide.pdf', 'Interview Preparation Guide', [
    '## 1. Answering "Tell Me About Yourself"',
    '- Present: Who you are now and your core skills/training.',
    '- Past: Key projects, internships, or achievements that prove your skills.',
    '- Future: Why you are excited about this specific company and role.',
    '## 2. Behavioral Questions (The STAR Method)',
    '- S (Situation): Briefly set the context.',
    '- T (Task): Explain your responsibility.',
    '- A (Action): Describe the exact steps YOU took.',
    '- R (Result): Share the measurable outcome or what you learned.',
    '## 3. Smart Questions to Ask the Interviewer',
    '- "What does success look like in the first 90 days for this role?"',
    '- "What tools and workflows does the team currently use?"',
    '## 4. Pre & Post-Interview Checklist',
    '- Test your camera/mic 15 mins early, keep your resume handy, and send a thank-you email.',
  ]);

  const practiceExcel = writeTextAsset(
    'excel-sales-practice-sheet.csv',
    [
      'Date,Region,Product,Units_Sold,Unit_Price_INR,Sales_Rep',
      '2026-10-01,North,Web Design Kit,12,2500,Aarav',
      '2026-10-02,West,AI Workshop Seat,18,1800,Diya',
      '2026-10-03,South,SEO Audit Pack,9,3200,Kabir',
      '2026-10-04,East,Excel Mastery Lab,22,1200,Meera',
      '2026-10-05,North,UI Figma Kit,14,2100,Aarav',
      '2026-10-06,West,Spoken English Lab,16,1500,Rohan',
    ].join('\n'),
    'CSV'
  );
  const practiceJs = writeTextAsset(
    'javascript-array-exercises.md',
    [
      '# JavaScript Array & Function Practice Sheet',
      '',
      '## Exercise 1: Filter Active Learners',
      'Given an array of student objects `{ name, score, active }`, return names of active students scoring >= 75.',
      '',
      '## Exercise 2: Group Courses by Category',
      'Use `Array.prototype.reduce` to group a list of courses into `{ [category]: count }`.',
      '',
      '## Exercise 3: Debounce Search Input',
      'Write a `debounce(fn, delay)` helper function for a live search bar.',
    ].join('\n'),
    'MD'
  );
  const practiceMarketing = writePdfAsset(
    'digital-marketing-launch-checklist.pdf',
    'Digital Marketing Campaign Checklist',
    [
      '[ ] Define target audience persona and core value proposition',
      '[ ] Verify landing page headline, form fields, and mobile layout',
      '[ ] Configure Google Analytics 4 events and UTM parameters',
      '[ ] Check page title, meta description, and Open Graph preview',
      '[ ] Prepare 3 ad creative variations for A/B testing',
    ]
  );
  const practiceGrammar = writePdfAsset(
    'english-grammar-worksheets.pdf',
    'English Grammar & Sentence Correction Worksheet',
    [
      'Part A: Correct the verb tense in the following 10 sentences.',
      '1. She have completed the project yesterday. -> She completed the project yesterday.',
      '2. Each of the students are present today. -> Each of the students is present today.',
      '3. I am looking forward to meet you. -> I am looking forward to meeting you.',
      'Part B: Rewrite informal phrases into polite workplace English.',
    ]
  );
  const practiceComputer = writePdfAsset(
    'computer-office-practice-sheet.pdf',
    'Computer & MS Word Practice Sheet',
    [
      'Task 1: Create a folder structure (Documents/TSO/Assignments/2026)',
      'Task 2: Format a 1-page formal cover letter in MS Word with 1-inch margins',
      'Task 3: Insert a 4-column table and apply clean header shading',
      'Task 4: Export the finished document as a PDF and attach to a draft email',
    ]
  );
  const practiceDesign = writePdfAsset(
    'graphic-design-brief-task.pdf',
    'Graphic Design Poster & Typography Practice Task',
    [
      'Client Brief: Design a 1080x1350 event announcement poster for a tech workshop.',
      'Constraints: Use max 2 font families and 1 primary accent color (#FF6B1A).',
      'Deliverables: Title hierarchy, date/venue block, and high-contrast CTA badge.',
    ]
  );

  return [
    // ── KNOWLEDGE HUB (ARTICLES) ──
    {
      title: 'How AI Tools Are Changing the Way We Work',
      slug: 'ai-tools-changing-work',
      description:
        'Learn how modern AI tools support writing, research, coding, design, and everyday workplace workflows—and where human judgment matters most.',
      content: `## The Shift From Manual Execution to Directed Workflows
Across offices, studios, and classrooms, generative AI tools have moved from experimental curiosities to daily productivity companions. Instead of starting every document, spreadsheet formula, or code scaffold from a blank page, professionals now iterate rapidly with AI assistants.

## Where AI Creates Immediate Value
### Writing and Structured Communication
Drafting meeting summaries, formatting proposals, and adapting technical explanations for non-technical readers become substantially faster when you supply clear context and review the output carefully.

### Research and Synthesis
Modern search-enabled assistants help learners map unfamiliar concepts, compare frameworks, and surface documentation faster—provided every factual claim is verified against primary sources.

### Coding and Troubleshooting
Software developers use AI coding assistants to generate boilerplate tests, understand unfamiliar error traces, and explore refactoring options while keeping architectural control.

## Building Healthy AI Habits
- Always verify statistics, dates, and external citations before publishing.
- Avoid pasting private customer records, credentials, or proprietary source keys into public tools.
- Treat AI output as a first draft that benefits from your domain judgment and clarity.`,
      resourceType: 'article',
      category: 'Artificial Intelligence',
      featuredImage: imgAiWork,
      thumbnail: imgAiWork,
      author: 'TSO Academic Team',
      tags: [
        'AI Tools Training in Greater Noida West',
        'AI Tools Course in Noida',
        'Productivity',
      ],
      focusKeyword: 'AI Tools Training in Greater Noida West',
      secondaryKeyword: 'AI Tools Course in Noida',
      readingTime: '5 min read',
      isFeatured: true,
      status: 'published',
      seoTitle: 'How AI Tools Are Changing Work | AI Tools Training in Greater Noida West',
      seoDescription:
        'Explore practical AI workflows for writing, research, and coding. Guided by Talent Shaper’s Orbit for AI Tools Training in Greater Noida West and our AI Tools Course in Noida.',
      publishedAt: new Date('2026-11-18T10:00:00Z'),
    },
    {
      title: 'Essential Digital Skills to Learn in 2027',
      slug: 'digital-skills-2027',
      description:
        'A grounded breakdown of core IT, office computing, web, marketing, and communication skills for Greater Noida West & Noida students.',
      content: `## Why Core Digital Fluency Compounds Over Time
Software tools change every year, yet foundational digital literacy—knowing how information is structured, communicated, and automated—continues to pay dividends across industries. For learners across Tech Zone 4, Greater Noida West, and Noida, combining practical computer fluency with modern AI and communication skills opens strong career paths.

## Five High-Utility Skill Pillars
### 1. Structured Prompting & AI Tool Fluency
Knowing how to frame problems clearly, evaluate outputs critically, and integrate AI into spreadsheets, docs, and research saves hours weekly.

### 2. Data Literacy & Spreadsheets
Comfort with organizing tables, writing lookup formulas, visualizing trends, and reading dashboards remains essential in operations, marketing, and finance.

### 3. Web & Software Foundations
Even non-engineers benefit from understanding how HTML, CSS, APIs, and databases power modern websites and SaaS applications.

### 4. Digital Marketing & Analytics
Understanding search intent, content strategy, and conversion tracking equips both creators and business teams to reach audiences effectively.

### 5. Clear Written & Spoken Communication
Remote and cross-functional teams depend on concise writing, confident presentations, and multilingual adaptability.

## Start Building Practical Skills Near Noida & Tech Zone 4
Whether you are searching for a [Computer Institute in Greater Noida West](/courses/basic-computer) or a complete [Training Institute in Greater Noida West](/courses), mentored project practice helps turn theory into workplace confidence.`,
      resourceType: 'article',
      category: 'Career & Learning',
      featuredImage: imgDigitalSkills,
      thumbnail: imgDigitalSkills,
      author: 'TSO Career Desk',
      tags: [
        'Training Institute in Greater Noida West',
        'Computer Institute in Greater Noida West',
        'Digital Skills',
      ],
      focusKeyword: 'Training Institute in Greater Noida West',
      secondaryKeyword: 'Computer Institute in Greater Noida West',
      readingTime: '4 min read',
      isFeatured: true,
      status: 'published',
      seoTitle: 'Essential Digital Skills for 2027 | Training Institute in Greater Noida West',
      seoDescription:
        'Build practical computer, AI, coding, marketing & spoken skills at Talent Shaper’s Orbit, a leading Training Institute in Greater Noida West and Computer Institute near Noida.',
      publishedAt: new Date('2026-11-12T09:30:00Z'),
    },
    {
      title: "Beginner's Guide to Starting a Career in Digital Marketing",
      slug: 'digital-marketing-career',
      description:
        'Discover core SEO, content, paid media, and GA4 analytics skills—and how to start with a Digital Marketing Course in Greater Noida West & Noida.',
      content: `## Understanding the Digital Marketing Ecosystem
Digital marketing connects businesses with the people actively searching for solutions or discovering ideas online. Beginners do not need to master every channel at once; starting with one organic channel and one analytics tool builds strong momentum.

## Core Channels to Learn First
### Search Engine Optimization (SEO)
Learn how search engines crawl pages, evaluate keyword relevance, and reward helpful, well-structured content.

### Social & Content Marketing
Practice creating consistent educational posts, short videos, and landing-page copy tailored to a clear audience persona.

### Paid Advertising & Analytics
Understand campaign objectives, audience segmentation, A/B testing, and how Google Analytics 4 tracks conversions.

## How to Build a Beginner Portfolio & Career Opportunities in Greater Noida West & Noida
Strong beginners can prepare for roles such as SEO Executive, Social Media Coordinator, Performance Marketing Analyst, Content Marketer, or freelance campaign specialist.
- Audit a local business website in Greater Noida West or Noida and document concrete SEO improvements.
- Create a 30-day content calendar for a sample brand or startup.
- Document your reasoning and metrics alongside guided live practice at our [Best Coaching Institute for Digital Marketing in Greater Noida](/digital-marketing-course-greater-noida) or view the [Digital Marketing Course overview](/courses/digital-marketing).`,
      resourceType: 'article',
      category: 'Digital Marketing',
      featuredImage: imgMarketing,
      thumbnail: imgMarketing,
      author: 'TSO Marketing Faculty',
      tags: [
        'Best Coaching Institute for Digital Marketing in Greater Noida',
        'Digital Marketing Course in Greater Noida',
        'Digital Marketing Institute in Noida',
        'SEO',
      ],
      focusKeyword: 'Best Coaching Institute for Digital Marketing in Greater Noida',
      secondaryKeyword: 'Digital Marketing Course in Greater Noida',
      readingTime: '6 min read',
      isFeatured: false,
      status: 'published',
      seoTitle: 'Career Opportunities After Digital Marketing | TSO Greater Noida',
      seoDescription:
        'Explore career roles after learning Digital Marketing (SEO, Google Ads, Meta Ads & GA4) and build a practical portfolio at TSO, a Digital Marketing Institute in Greater Noida.',
      publishedAt: new Date('2026-11-05T11:00:00Z'),
    },
    {
      title: 'How to Choose the Best Digital Marketing Institute in Greater Noida',
      slug: 'choose-best-digital-marketing-institute-greater-noida',
      description:
        'A practical checklist for comparing digital marketing coaching institutes in Greater Noida & Greater Noida West—covering syllabus depth, tool practice, demo classes, and honest placement policy.',
      content: `## Evaluating Digital Marketing Coaching Beyond Marketing Claims
Students comparing options for a digital marketing institute in Greater Noida often encounter similar promises. Knowing which concrete questions to ask saves time and money before enrolling.

## 5 Criteria That Actually Matter
### 1. Live Demo Classes Before Paying Fees
Always attend a live demo session to verify how clearly mentors explain concepts like SEO audits, Google Ads bidding, and Google Analytics 4. At Talent Shaper’s Orbit in Amrapali, Tech Zone 4, Greater Noida West, you can join 2-day free live demo classes first.

### 2. Full-Stack Curriculum Coverage
Check whether the syllabus integrates technical SEO, Meta Ads, WordPress landing pages, GA4 tracking, email funnels, and AI marketing tools rather than skipping analytics.

### 3. Hands-On Portfolio Deliverables
Confirm you will build real outputs—website audit roadmaps, content calendars, and campaign structures—you can show employers.

### 4. Transparent Career Support Policy
Prefer institutes honest about interview preparation and portfolio feedback rather than unrealistic job guarantees.

### 5. Flexible Offline & Online Timings
Explore our [Best Coaching Institute for Digital Marketing in Greater Noida](/digital-marketing-course-greater-noida) program page or visit our Amrapali, Tech Zone 4 campus to check upcoming batches.`,
      resourceType: 'article',
      category: 'Digital Marketing',
      featuredImage: imgMarketing,
      thumbnail: imgMarketing,
      author: 'TSO Marketing Faculty',
      tags: [
        'Best Coaching Institute for Digital Marketing in Greater Noida',
        'Digital Marketing Institute in Greater Noida',
        'Greater Noida West',
      ],
      focusKeyword: 'Best Coaching Institute for Digital Marketing in Greater Noida',
      secondaryKeyword: 'Digital Marketing Institute in Greater Noida',
      readingTime: '5 min read',
      isFeatured: false,
      status: 'published',
      seoTitle: 'How to Choose the Best Digital Marketing Institute in Greater Noida | TSO',
      seoDescription:
        'Compare Digital Marketing Coaching in Greater Noida with a transparent 5-point checklist covering syllabus depth, live demos, GA4/SEO tools, and Tech Zone 4 classroom support.',
      publishedAt: new Date('2026-12-01T10:00:00Z'),
    },
    {
      title: 'Digital Marketing Course Fees in Greater Noida: What Affects Cost',
      slug: 'digital-marketing-course-fees-greater-noida',
      description:
        'Understand what shapes digital marketing coaching fees in Greater Noida—batch size, mentor interaction, tool coverage, classroom labs, and course duration.',
      content: `## Why Digital Marketing Fees Vary Across Institutes
When researching digital marketing course fees in Greater Noida and Greater Noida West, learners see wide variations depending on program format and mentorship depth.

## Key Factors Behind Training Costs
### 1. Live Mentorship vs. Pre-Recorded Videos
Interactive small-batch classes—where instructors review your SEO audits, Meta Ads setup, and GA4 dashboards live—offer far stronger support than passive video libraries.

### 2. Breadth of Platforms Covered
Comprehensive 12-week tracks covering WordPress, Technical & Local SEO, Google Ads, Meta Ads, Social Media, Email Marketing, and AI workflows require structured lab time and mentor reviews.

### 3. Offline Classroom Access + Recorded Backups
Classroom labs at centers like Amrapali, Tech Zone 4, Greater Noida West combine face-to-face guidance with downloadable checklists and revision notes.

## Check Current Batch Fees at TSO
Instead of hidden add-ons, you can attend 2 days of free demo sessions and ask directly for current batch fee details on our [Digital Marketing Course in Greater Noida](/digital-marketing-course-greater-noida) page or [Contact Us](/contact).`,
      resourceType: 'article',
      category: 'Digital Marketing',
      featuredImage: tutSeo,
      thumbnail: tutSeo,
      author: 'TSO Marketing Faculty',
      tags: [
        'Digital Marketing Course in Greater Noida',
        'Digital Marketing Coaching in Greater Noida',
        'Course Fees',
      ],
      focusKeyword: 'Digital Marketing Course in Greater Noida',
      secondaryKeyword: 'Digital Marketing Coaching in Greater Noida',
      readingTime: '4 min read',
      isFeatured: false,
      status: 'published',
      seoTitle: 'Digital Marketing Course Fees in Greater Noida | TSO Guide',
      seoDescription:
        'Learn what determines Digital Marketing course fees in Greater Noida, how live classroom vs. online tracks compare, and how to book a 2-day free demo at TSO.',
      publishedAt: new Date('2026-12-01T10:05:00Z'),
    },
    {
      title: 'SEO vs Google Ads: Which Should Beginners Learn?',
      slug: 'seo-vs-google-ads-for-beginners',
      description:
        'Compare Search Engine Optimization (SEO) and Google Ads side-by-side so beginners know where to start and how both channels work together.',
      content: `## Two Sides of Search Marketing
Both SEO and Google Ads appear on Google Search results, yet they require distinct skills and timelines.

## Search Engine Optimization (SEO)
SEO focuses on earning unpaid organic traffic through helpful content, site structure, technical crawlability, and local visibility like Google Business Profile. Results compound over time without paying per click.

## Google Ads (Search & Display)
Google Ads delivers immediate search visibility through keyword bidding, quality score optimization, ad copy testing, and landing page conversion tracking. It is ideal when a business wants quick campaign data or seasonal offers.

## Which Should You Learn First?
Start with SEO fundamentals—keyword intent, landing page hierarchy, and analytics—because strong landing pages also reduce Google Ads cost per click. Master both together in our [Digital Marketing Classes in Greater Noida](/digital-marketing-course-greater-noida).`,
      resourceType: 'article',
      category: 'Digital Marketing',
      featuredImage: tutSeo,
      thumbnail: tutSeo,
      author: 'TSO Growth Lab',
      tags: [
        'Digital Marketing Classes in Greater Noida',
        'SEO',
        'Google Ads',
      ],
      focusKeyword: 'Digital Marketing Classes in Greater Noida',
      secondaryKeyword: 'Digital Marketing Institute in Greater Noida',
      readingTime: '4 min read',
      isFeatured: false,
      status: 'published',
      seoTitle: 'SEO vs Google Ads for Beginners | TSO Greater Noida',
      seoDescription:
        'Understand SEO vs. Google Ads for beginners—organic compounding traffic vs. paid search intent—taught practically at TSO Digital Marketing Institute in Greater Noida.',
      publishedAt: new Date('2026-12-01T10:10:00Z'),
    },
    {
      title: 'Why Students Should Learn AI-Powered Digital Marketing',
      slug: 'ai-powered-digital-marketing-students',
      description:
        'How learning ChatGPT, Gemini, Claude, and Canva Magic Studio alongside SEO, Ads, and GA4 gives digital marketing students a practical productivity edge.',
      content: `## How AI Is Changing Marketing Workflows
Modern marketing teams rarely choose between traditional digital marketing and AI tools—they combine both. Knowing SEO intent, ad metrics, and audience psychology guides AI tools to produce useful results.

## Practical Ways Marketers Use AI Safely
### Faster Audience & Keyword Brainstorming
Structure clear prompts to organize topic clusters, FAQ angles, and content calendars for local and national campaigns.

### Ad Copy Variations & Creative Testing
Draft multiple Google Search headlines or Meta Ads hooks rapidly while reviewing claims manually for accuracy and brand tone.

### Analytics & Audit Summaries
Turn raw survey feedback or campaign checklist notes into concise action summaries without replacing human strategy.

## Learn Both Core Marketing and AI Tools at TSO
Build hands-on expertise in SEO, Google Ads, Meta Ads, GA4, and AI marketing workflows at our [Best Coaching Institute for Digital Marketing in Greater Noida](/digital-marketing-course-greater-noida) or explore dedicated [AI Tools Training](/courses/ai-tools).`,
      resourceType: 'article',
      category: 'Digital Marketing',
      featuredImage: imgAiWork,
      thumbnail: imgAiWork,
      author: 'TSO Marketing & AI Desk',
      tags: [
        'Best Coaching Institute for Digital Marketing in Greater Noida',
        'AI Marketing Tools',
        'Digital Marketing Training Institute in Greater Noida West',
      ],
      focusKeyword: 'Best Coaching Institute for Digital Marketing in Greater Noida',
      secondaryKeyword: 'Digital Marketing Training Institute in Greater Noida West',
      readingTime: '4 min read',
      isFeatured: false,
      status: 'published',
      seoTitle: 'Why Learn AI-Powered Digital Marketing | TSO Greater Noida',
      seoDescription:
        'Discover why digital marketing learners benefit from pairing SEO, Meta Ads, and GA4 with practical AI tools like ChatGPT and Canva Magic Studio at TSO Greater Noida.',
      publishedAt: new Date('2026-12-01T10:15:00Z'),
    },
    {
      title: 'Understanding Modern Full-Stack Web Architecture',
      slug: 'modern-full-stack-web-architecture',
      description:
        'How React frontends, Node.js and Express REST APIs, and MongoDB databases work together—taught step by step in our Web Development Course.',
      content: `## The Three Layers of a MERN Web Application
When users open a modern web app, three coordinated layers deliver the experience: the client interface, the application server, and the persistent database.

## Frontend Layer (React)
React breaks interfaces into reusable components, manages local UI state, and communicates with backend endpoints over HTTP using JSON payloads.

## API & Business Logic Layer (Node.js + Express)
Express routes validate incoming parameters, enforce authentication middleware (such as JWT tokens), and coordinate database queries cleanly.

## Database Layer (MongoDB + Mongoose)
MongoDB stores flexible JSON-like documents while Mongoose schemas provide predictable field validation, indexing, and relationship structure.

## Learn Full-Stack Engineering With Mentors
Looking for a hands-on [Web Development Course in Greater Noida West](/courses/software-development) or Web Designing Course in Noida? Build real-world HTML, CSS, React, Node.js, and database projects at Talent Shaper's Orbit.`,
      resourceType: 'article',
      category: 'Development',
      featuredImage: imgFullStack,
      thumbnail: imgFullStack,
      author: 'TSO Engineering Mentors',
      tags: [
        'Web Development Course in Greater Noida West',
        'Web Designing Course in Noida',
        'React',
      ],
      focusKeyword: 'Web Development Course in Greater Noida West',
      secondaryKeyword: 'Web Designing Course in Noida',
      readingTime: '6 min read',
      isFeatured: false,
      status: 'published',
      seoTitle: 'Modern Full-Stack Web Architecture | Web Development Course in Greater Noida West',
      seoDescription:
        'Understand React, Node.js, Express, and MongoDB architecture—part of our practical Web Development Course in Greater Noida West & Web Designing Course in Noida.',
      publishedAt: new Date('2026-10-28T08:00:00Z'),
    },
    {
      title: 'Visual Hierarchy Principles Every Designer Should Practice',
      slug: 'visual-hierarchy-principles-designers',
      description:
        'How contrast, spacing, typography scale, and alignment guide a viewer’s eye across posters, Figma UI interfaces, and video thumbnails.',
      content: `## Why Visual Hierarchy Matters
Good design is rarely about adding more decoration. It is about making the most important message effortless to notice within the first two seconds.

## Practical Techniques You Can Apply Today
### Scale and Weight Contrast
Pair a bold, clean heading with comfortably sized body copy so readers immediately know where to start.

### Intentional Whitespace
Generous padding and clear grouping communicate professionalism and keep layouts scannable on both desktop and mobile screens.

### Accent Color Restraint
Use one primary accent color sparingly for buttons, active states, and key callouts rather than coloring every element. Explore portfolio training in our [Graphic Design & Video Editing Course in Greater Noida West](/courses/graphic-video-design).`,
      resourceType: 'article',
      category: 'Design & Creativity',
      featuredImage: imgDesign,
      thumbnail: imgDesign,
      author: 'TSO Creative Studio',
      tags: [
        'Graphic Design & Video Editing Course in Greater Noida West',
        'Figma UI',
        'Typography',
      ],
      focusKeyword: 'Graphic Design & Video Editing Course in Greater Noida West',
      secondaryKeyword: 'Graphic Design & Video Editing Institute in Noida',
      readingTime: '4 min read',
      isFeatured: false,
      status: 'published',
      seoTitle: 'Visual Hierarchy Principles | Graphic Design Course in Greater Noida West',
      seoDescription:
        'Master contrast, spacing, and typography scale with practical guidance from TSO’s Graphic Design & Video Editing Course in Greater Noida West and Noida.',
      publishedAt: new Date('2026-10-20T09:00:00Z'),
    },
    {
      title: 'Practical Techniques to Build Spoken English Confidence',
      slug: 'practical-techniques-spoken-english-confidence',
      description:
        'Actionable speaking habits—shadowing, structured thinking, and daily summaries—from our Spoken English Classes in Greater Noida West & Noida.',
      content: `## Moving From Passive Understanding to Active Speaking
Many learners understand English articles and videos comfortably yet pause when speaking. Fluency improves when speaking becomes a short daily habit rather than an occasional test.

## Three Reliable Daily Exercises
### 1. Two-Minute Topic Summaries
Read a short news paragraph or watch a brief clip, then summarize the key idea aloud in your own words for two minutes.

### 2. Shadowing Natural Rhythm
Listen to a clear speaker for one sentence, pause, and repeat aloud matching rhythm and word stress.

### 3. Answer Frameworks for Interviews
Use Situation, Task, Action, and Result (STAR) so your answers stay structured even under pressure.

## Guided Speaking Practice in Greater Noida West & Noida
Want daily small-group conversation practice and interview role-plays? Join our [Spoken English Classes in Greater Noida West](/courses/english-language) or attend live online from Noida.`,
      resourceType: 'article',
      category: 'Languages',
      featuredImage: imgLang,
      thumbnail: imgLang,
      author: 'TSO Language Faculty',
      tags: [
        'Spoken English Classes in Greater Noida West',
        'English Speaking Course in Noida',
        'Interview Fluency',
      ],
      focusKeyword: 'Spoken English Classes in Greater Noida West',
      secondaryKeyword: 'English Speaking Course in Noida',
      readingTime: '5 min read',
      isFeatured: false,
      status: 'published',
      seoTitle: 'Build Spoken Fluency | Spoken English Classes in Greater Noida West',
      seoDescription:
        'Practical speaking exercises and interview confidence tips from our Spoken English Classes in Greater Noida West & English Speaking Course in Noida.',
      publishedAt: new Date('2026-10-14T10:00:00Z'),
    },
    {
      title: 'How to Choose the Best Coaching Institute in India for IT, AI & Spoken English',
      slug: 'choose-best-coaching-institute-in-india',
      description:
        'A practical student checklist for comparing skill & IT coaching institutes across India—covering live demos, mentor feedback, syllabus clarity, and hybrid batch flexibility.',
      content: `## What Separates a Useful Coaching Institute From Hype
Students searching for the best coaching institute in India for practical careers—such as full-stack web development, generative AI tools, digital marketing, MS Office, and spoken communication—often run into flashy advertisements with little clarity on how classes actually run.

## Five Grounded Checks Before You Enroll Anywhere
### 1. Ask for Live Demo Classes Before Paying Fees
Before committing to any program, attend live sessions to observe how concepts are explained, whether students can ask questions freely, and how comfortable the teaching pace feels. At Talent Shaper’s Orbit, learners across India and Tech Zone 4, Greater Noida West can attend 2 days of free live demo classes before enrolling.

### 2. Inspect Weekly Curriculum & Practical Projects
Look for concrete module breakdowns and real exercises rather than vague job promises. Whether you choose a [Web Development Course](/courses/software-development) or [AI Tools Training](/courses/ai-tools), verify that every topic ends with hands-on assignments.

### 3. Check Batch Size and Interactive Mentor Feedback
Passive recorded videos alone make it easy to lose momentum. Small-batch interactive coaching—both live online across India and offline classroom labs in Greater Noida West & Noida—gives you regular doubt clearing and feedback on projects and interviews.

### 4. Verify Study Materials & Revision Access
Ensure the coaching institute provides structured notes, downloadable PDF guides, practice worksheets, and session backups so you can revise consistently alongside college or work.

### 5. Evaluate Both Tech Fluency & Communication Skills
Technical expertise grows faster when paired with strong communication. Explore practical [Spoken English Classes](/courses/english-language) alongside computing, design, and marketing tracks, or view all [Career Courses](/courses) and book [2-Day Free Demo Classes](/contact).`,
      resourceType: 'article',
      category: 'Career & Learning',
      featuredImage: imgDigitalSkills,
      thumbnail: imgDigitalSkills,
      author: 'TSO Career Desk',
      tags: [
        'Best Coaching Institute in India',
        'Online Coaching Institute in India',
        'Training Institute in Greater Noida West',
        'Career Guidance',
      ],
      focusKeyword: 'Best Coaching Institute in India',
      secondaryKeyword: 'Training Institute in Greater Noida West',
      readingTime: '5 min read',
      isFeatured: false,
      status: 'published',
      seoTitle: 'How to Choose the Best Coaching Institute in India | TSO Guide',
      seoDescription:
        'A transparent 5-point checklist for students evaluating IT, AI tools, digital marketing & spoken English coaching institutes across India—with live online and Greater Noida West classroom batches.',
      publishedAt: new Date('2026-11-20T10:00:00Z'),
    },

    // ── LEARNING LAB (TUTORIALS) ──
    {
      title: 'Build a Clean Responsive Hero & Feature Grid in HTML & CSS',
      slug: 'responsive-hero-grid-html-css',
      description:
        'A beginner-friendly walkthrough using semantic HTML5, CSS Flexbox, and CSS Grid to build a responsive web layout without external frameworks.',
      content:
        'Follow the step-by-step instructions below to create a responsive two-column hero banner and a three-card grid layout. Build full responsive websites in our [Web Development Course in Greater Noida West](/courses/software-development).',
      resourceType: 'tutorial',
      category: 'Website Development',
      thumbnail: tutReact,
      featuredImage: tutReact,
      author: 'TSO Web Lab',
      tags: ['Web Designing Course in Noida', 'Web Development Course in Greater Noida West', 'HTML5', 'CSS Grid'],
      focusKeyword: 'Web Development Course in Greater Noida West',
      secondaryKeyword: 'Web Designing Course in Noida',
      difficulty: 'Beginner',
      duration: '25 mins',
      tutorialFormat: 'Article',
      steps: [
        {
          title: 'Set up the semantic HTML structure',
          description:
            'Use a <header>, <main>, and <section> landmarks with clear heading hierarchy so assistive technologies and search crawlers understand the page.',
          codeSnippet: `<section class="hero">\n  <div class="hero-content">\n    <h1>Build Modern Interfaces</h1>\n    <p>Learn clean HTML and CSS layout fundamentals.</p>\n  </div>\n</section>`,
        },
        {
          title: 'Create a responsive CSS Grid container',
          description:
            'Use repeat(auto-fit, minmax(260px, 1fr)) so feature cards wrap automatically from desktop to mobile without brittle breakpoints.',
          codeSnippet: `.feature-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 1.5rem;\n}`,
        },
        {
          title: 'Verify spacing on mobile viewports',
          description:
            'Check 375px and 768px widths in browser DevTools to ensure zero horizontal overflow and comfortable button tap targets.',
        },
      ],
      isFeatured: true,
      status: 'published',
      publishedAt: new Date('2026-11-16T09:00:00Z'),
    },
    {
      title: 'Structured Prompting Workflow for Study & Office Documentation',
      slug: 'structured-prompting-study-office-docs',
      description:
        'Learn a repeatable 4-part prompt structure to summarize notes, draft clearer emails, and organize study plans faster.',
      content:
        'This guided demonstration walks through turning vague one-line prompts into accurate, structured outputs you can use immediately, taught in our [AI Tools Training in Greater Noida West](/courses/ai-tools).',
      resourceType: 'tutorial',
      category: 'AI Tools',
      thumbnail: tutPrompt,
      featuredImage: tutPrompt,
      author: 'TSO AI Lab',
      tags: ['AI Tools Training in Greater Noida West', 'AI Tools Course in Noida', 'Prompt Engineering'],
      focusKeyword: 'AI Tools Training in Greater Noida West',
      secondaryKeyword: 'AI Tools Course in Noida',
      difficulty: 'Beginner',
      duration: '15 mins',
      tutorialFormat: 'Video',
      steps: [
        {
          title: 'Define the Role and Audience',
          description:
            'Specify who the assistant should act as and who will read the result (e.g., beginner student, hiring manager, project team).',
        },
        {
          title: 'Supply Source Notes and Constraints',
          description:
            'Provide bullet notes or exact context, and state length limits, tone, and what must not be invented.',
          codeSnippet: `Role: Clear technical trainer\nAudience: First-year web development student\nTask: Summarize the CSS Box Model in 5 bullet points with one practical example.`,
        },
        {
          title: 'Iterate and Fact-Check',
          description:
            'Ask follow-up refinement questions and verify all technical terms against official documentation.',
        },
      ],
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-10T10:00:00Z'),
    },
    {
      title: 'Step-by-Step On-Page SEO Audit for New Websites',
      slug: 'step-by-step-on-page-seo-audit',
      description:
        'Walk through checking title tags, meta descriptions, heading hierarchy, image alt text, and internal links on any web page.',
      content:
        'A practical tutorial covering the essential on-page SEO checks you should perform before launching any blog post or service page. Learn live SEO execution in our [Digital Marketing Coaching in Greater Noida](/digital-marketing-course-greater-noida).',
      resourceType: 'tutorial',
      category: 'Digital Marketing',
      thumbnail: tutSeo,
      featuredImage: tutSeo,
      author: 'TSO Growth Lab',
      tags: ['Digital Marketing Course in Greater Noida West', 'Digital Marketing Institute in Noida', 'SEO'],
      focusKeyword: 'Digital Marketing Course in Greater Noida West',
      secondaryKeyword: 'Digital Marketing Institute in Noida',
      difficulty: 'Beginner',
      duration: '20 mins',
      tutorialFormat: 'Article',
      steps: [
        {
          title: 'Inspect Title Tag and Meta Description',
          description:
            'Ensure each page has one unique, descriptive title (under ~60 characters) and a clear summary meta description.',
        },
        {
          title: 'Verify Single H1 and Logical H2/H3 Nesting',
          description:
            'Confirm there is one primary H1 matching the page topic and subheadings follow logical order without skipping levels.',
        },
        {
          title: 'Audit Image Alt Text and Canonical URL',
          description:
            'Check that meaningful images have descriptive alt attributes and each page specifies its canonical link.',
        },
      ],
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-02T10:00:00Z'),
    },
    {
      title: 'Mastering XLOOKUP and Pivot Summaries in Excel',
      slug: 'mastering-xlookup-pivot-summaries-excel',
      description:
        'Learn how to combine datasets with lookup formulas and summarize monthly figures cleanly using Pivot Tables.',
      content:
        'Essential spreadsheet skills for students, office coordinators, and analysts working with real tabular records. Master MS Excel and office computing at our [Computer Institute in Greater Noida West](/courses/basic-computer).',
      resourceType: 'tutorial',
      category: 'Computer Education',
      thumbnail: tutExcel,
      featuredImage: tutExcel,
      author: 'TSO Office Skills Lab',
      tags: ['Computer Classes in Greater Noida West', 'Computer Institute in Greater Noida West', 'Basic Computer Course in Noida', 'Excel'],
      focusKeyword: 'Computer Classes in Greater Noida West',
      secondaryKeyword: 'Basic Computer Course in Noida',
      difficulty: 'Intermediate',
      duration: '30 mins',
      tutorialFormat: 'Article',
      steps: [
        {
          title: 'Clean Column Headers and Data Types',
          description:
            'Ensure every column has a unique header, no merged cells inside the table, and consistent date/number formatting.',
        },
        {
          title: 'Write an XLOOKUP Formula',
          description:
            'Look up matching product prices or employee departments safely with a custom fallback if a key is missing.',
          codeSnippet: `=XLOOKUP(A2, Products!A:A, Products!C:C, "Not Found")`,
        },
        {
          title: 'Insert a Pivot Table Summary',
          description:
            'Group records by Region and Month to compare total revenue in seconds without altering raw source rows.',
        },
      ],
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-10-25T10:00:00Z'),
    },

    // ── AI DISCOVERY (AI TOOLS) ──
    {
      title: 'ChatGPT',
      slug: 'chatgpt',
      description:
        'Conversational AI assistant for drafting, brainstorming, problem-solving, coding assistance, and multimodal analysis.',
      content:
        'Developed by OpenAI, ChatGPT supports natural language reasoning, document analysis, and structured coding workflows across web and mobile.',
      resourceType: 'ai-tool',
      category: 'AI Writing & Assistants',
      externalUrl: 'https://chatgpt.com',
      pricingType: 'Free & Paid tiers (verify on official site)',
      features: [
        'Conversational writing, summarization, and structured formatting',
        'Code generation and debugging across major languages',
        'Document, image, and data file analysis',
      ],
      useCases: [
        'Drafting study outlines and interview practice prompts',
        'Summarizing long reports into action items',
        'Exploring coding concepts and examples',
      ],
      tags: ['Assistant', 'Writing', 'Productivity'],
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-14T08:00:00Z'),
    },
    {
      title: 'Claude',
      slug: 'claude',
      description:
        'AI assistant by Anthropic known for long-context document comprehension, nuanced writing, and coding support.',
      content:
        'Claude helps writers, analysts, and developers reason through lengthy documents, refine code, and collaborate clearly.',
      resourceType: 'ai-tool',
      category: 'AI Writing & Assistants',
      externalUrl: 'https://claude.ai',
      pricingType: 'Free & Paid tiers (verify on official site)',
      features: [
        'Large context window for reviewing lengthy PDFs and specifications',
        'Clear, natural prose editing and structural feedback',
        'Code explanation, refactoring, and interactive previews',
      ],
      useCases: [
        'Reviewing detailed study notes and research drafts',
        'Refactoring React or Node.js modules',
        'Preparing structured lesson plans',
      ],
      tags: ['Writing', 'Coding', 'Analysis'],
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-14T08:05:00Z'),
    },
    {
      title: 'Canva Magic Studio',
      slug: 'canva-magic-studio',
      description:
        'Design platform with integrated AI tools for presentations, social media graphics, background removal, and visual layout.',
      content:
        'Canva combines accessible drag-and-drop templates with AI-assisted image editing and layout tools for non-designers and creators.',
      resourceType: 'ai-tool',
      category: 'AI Image & Design',
      externalUrl: 'https://www.canva.com',
      pricingType: 'Free & Pro plans (verify on official site)',
      features: [
        'Template-driven posters, slide decks, and social graphics',
        'AI-assisted background removal and image adjustments',
        'Team brand kits and export across print and web formats',
      ],
      useCases: [
        'Creating classroom presentations and resumes',
        'Designing social campaign visuals quickly',
        'Resizing assets across multiple platforms',
      ],
      tags: ['Design', 'Presentations', 'Visuals'],
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-11T08:00:00Z'),
    },
    {
      title: 'Runway',
      slug: 'runway',
      description:
        'Creative video generation and AI-assisted editing suite for motion creators, storyboards, and post-production workflows.',
      content:
        'Runway provides web-based AI video synthesis and editing tools used for rapid visual prototyping and creative storytelling.',
      resourceType: 'ai-tool',
      category: 'AI Video',
      externalUrl: 'https://runwayml.com',
      pricingType: 'Free trial & Paid plans (verify on official site)',
      features: [
        'Text-to-video and image-to-video generation workflows',
        'AI-assisted background masking and rotoscoping',
        'Browser-based timeline and creative experimentation',
      ],
      useCases: [
        'Prototyping visual concepts and storyboards',
        'Creating short B-roll clips for creative edits',
        'Speeding up background cleanup in video clips',
      ],
      tags: ['Video', 'Creative', 'Motion'],
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-08T08:00:00Z'),
    },
    {
      title: 'GitHub Copilot',
      slug: 'github-copilot',
      description:
        'AI developer companion integrated into code editors to assist with autocomplete, explanations, and test authoring.',
      content:
        'GitHub Copilot works inside editors like VS Code to help software developers write repetitive code faster and understand unfamiliar codebases.',
      resourceType: 'ai-tool',
      category: 'AI Coding',
      externalUrl: 'https://github.com/features/copilot',
      pricingType: 'Free & Paid plans (verify on official site)',
      features: [
        'Context-aware inline code suggestions inside IDEs',
        'In-editor chat for explaining functions and errors',
        'Assistance with unit tests and documentation comments',
      ],
      useCases: [
        'Learning syntax and patterns faster during coding practice',
        'Scaffolding unit tests and API handlers',
        'Explaining legacy code snippets',
      ],
      tags: ['Coding', 'IDE', 'Developer Tools'],
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-06T08:00:00Z'),
    },
    {
      title: 'Perplexity',
      slug: 'perplexity',
      description:
        'Citation-backed AI search engine built to answer research questions with clickable web sources.',
      content:
        'Perplexity combines conversational search with inline source citations so learners and researchers can verify answers quickly.',
      resourceType: 'ai-tool',
      category: 'AI Research',
      externalUrl: 'https://www.perplexity.ai',
      pricingType: 'Free & Pro plans (verify on official site)',
      features: [
        'Live web search synthesis with source citations',
        'Follow-up research threads for deeper exploration',
        'Focused search modes for technical and academic discovery',
      ],
      useCases: [
        'Fact-checking industry statistics and official documentation',
        'Comparing software frameworks and tools',
        'Gathering starting sources for study topics',
      ],
      tags: ['Research', 'Search', 'Citations'],
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-04T08:00:00Z'),
    },
    {
      title: 'Notion AI',
      slug: 'notion-ai',
      description:
        'Workspace intelligence built inside Notion for organizing notes, project docs, wikis, and action items.',
      content:
        'Notion AI operates directly inside your notes and databases to summarize meetings, extract tasks, and organize study knowledge.',
      resourceType: 'ai-tool',
      category: 'AI Productivity',
      externalUrl: 'https://www.notion.so/product/ai',
      pricingType: 'Paid add-on / plan tiers (verify on official site)',
      features: [
        'Summarizing long workspace notes and project docs',
        'Extracting action items from meeting transcripts',
        'Q&A across connected workspace pages',
      ],
      useCases: [
        'Maintaining structured course notes and personal wikis',
        'Turning rough brainstorming notes into clean summaries',
        'Organizing team documentation',
      ],
      tags: ['Productivity', 'Notes', 'Workspace'],
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-01T08:00:00Z'),
    },

    // ── SKILL GUIDES (GUIDES) ──
    {
      title: 'AI Tools Beginner Guide',
      slug: 'ai-tools-beginner-guide',
      description:
        'A concise printable handbook covering prompt frameworks, everyday productivity workflows, and safe AI verification habits.',
      content:
        'Download this beginner handbook to keep TSO’s core prompt templates and safety checklists handy while practicing with modern AI tools in our [AI Tools Training in Greater Noida West](/courses/ai-tools) track.',
      resourceType: 'guide',
      category: 'Artificial Intelligence',
      author: 'TSO AI Lab',
      featuredImage: imgAiWork,
      thumbnail: imgAiWork,
      ...guideAiPdf,
      tags: ['AI Tools Training in Greater Noida West', 'AI Tools Course in Noida', 'Handbook'],
      focusKeyword: 'AI Tools Training in Greater Noida West',
      secondaryKeyword: 'AI Tools Course in Noida',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-15T12:00:00Z'),
    },
    {
      title: 'Digital Marketing Fundamentals',
      slug: 'digital-marketing-fundamentals',
      description:
        'Essential concepts of digital marketing funnels, SEO basics, content planning, paid media metrics, and analytics.',
      content:
        'Ideal for beginners preparing for marketing interviews or planning their first brand campaign alongside our [Digital Marketing Course in Greater Noida](/digital-marketing-course-greater-noida).',
      resourceType: 'guide',
      category: 'Digital Marketing',
      author: 'TSO Marketing Faculty',
      featuredImage: imgMarketing,
      thumbnail: imgMarketing,
      ...guideMarketingPdf,
      tags: ['Digital Marketing Course in Greater Noida West', 'Digital Marketing Institute in Noida', 'SEO'],
      focusKeyword: 'Digital Marketing Course in Greater Noida West',
      secondaryKeyword: 'Digital Marketing Institute in Noida',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-10T12:00:00Z'),
    },
    {
      title: 'HTML & CSS Beginner Guide',
      slug: 'html-css-beginner-guide',
      description:
        'Quick reference sheet for semantic HTML5 tags, accessibility basics, the CSS Box Model, Flexbox, and Grid.',
      content:
        'Keep this guide open beside your code editor while building your first responsive websites with our [Web Development Course in Greater Noida West](/courses/software-development).',
      resourceType: 'guide',
      category: 'Development',
      author: 'TSO Web Lab',
      featuredImage: tutReact,
      thumbnail: tutReact,
      ...guideHtmlCssPdf,
      tags: ['Web Designing Course in Noida', 'Web Development Course in Greater Noida West', 'HTML', 'CSS'],
      focusKeyword: 'Web Development Course in Greater Noida West',
      secondaryKeyword: 'Web Designing Course in Noida',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-07T12:00:00Z'),
    },
    {
      title: 'Computer Basics Guide',
      slug: 'computer-basics-guide',
      description:
        'Practical reference covering file management, Windows shortcuts, MS Word, Excel formulas, and cyber hygiene.',
      content:
        'Designed for students and office learners building confident daily computer fluency through our [Computer Classes in Greater Noida West](/courses/basic-computer).',
      resourceType: 'guide',
      category: 'Computer Education',
      author: 'TSO Office Skills Lab',
      featuredImage: tutExcel,
      thumbnail: tutExcel,
      ...guideComputerPdf,
      tags: ['Computer Institute in Greater Noida West', 'Computer Classes in Greater Noida West', 'Basic Computer Course in Noida'],
      focusKeyword: 'Computer Institute in Greater Noida West',
      secondaryKeyword: 'Basic Computer Course in Noida',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-03T12:00:00Z'),
    },
    {
      title: 'English Grammar Practice',
      slug: 'english-grammar-practice',
      description:
        'Focused review of everyday tenses, subject-verb agreement, common prepositions, and polite workplace phrases.',
      content:
        'Use this compact guide alongside daily speaking practice in our [Spoken English Classes in Greater Noida West](/courses/english-language) to eliminate common workplace grammar slips.',
      resourceType: 'guide',
      category: 'Languages',
      author: 'TSO Language Faculty',
      featuredImage: imgLang,
      thumbnail: imgLang,
      ...guideEnglishPdf,
      tags: ['Spoken English Classes in Greater Noida West', 'English Speaking Course in Noida', 'Grammar'],
      focusKeyword: 'Spoken English Classes in Greater Noida West',
      secondaryKeyword: 'English Speaking Course in Noida',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-10-29T12:00:00Z'),
    },
    {
      title: 'Interview Preparation Guide',
      slug: 'interview-preparation-guide',
      description:
        'How to structure your introduction, answer behavioral questions with STAR, and prepare smart questions for employers.',
      content:
        'A structured pre-interview checklist for fresh graduates and career switchers from Talent Shaper’s Orbit, a [Training Institute in Greater Noida West](/courses) and Noida.',
      resourceType: 'guide',
      category: 'Career & Learning',
      author: 'TSO Career Desk',
      featuredImage: imgDigitalSkills,
      thumbnail: imgDigitalSkills,
      ...guideInterviewPdf,
      tags: ['Spoken English Classes in Greater Noida West', 'Training Institute in Greater Noida West', 'Interviews'],
      focusKeyword: 'Training Institute in Greater Noida West',
      secondaryKeyword: 'Spoken English Classes in Greater Noida West',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-10-24T12:00:00Z'),
    },

    // ── DIGITAL PULSE (UPDATES) ──
    {
      title: 'Why Structured Context & Tool Use Are Defining Modern AI Workflows',
      slug: 'structured-context-tool-use-ai-workflows',
      description:
        'Industry workflows are shifting from single chat prompts toward grounded context, file retrieval, and human-reviewed automations.',
      content: `## Beyond One-Line Prompts
Teams adopting AI effectively are focusing less on clever phrasing and more on supplying clean, structured context—brand guidelines, verified documents, and clear acceptance criteria.

## What This Means for Learners
Understanding how to organize knowledge bases, verify sources, and connect tools safely is becoming more valuable than memorizing prompt tricks. Explore structured practice in [AI Tools Training in Greater Noida West](/courses/ai-tools).`,
      resourceType: 'update',
      category: 'AI Developments',
      author: 'TSO Tech Pulse',
      tags: ['AI Tools Training in Greater Noida West', 'AI Tools Course in Noida', 'Workflows'],
      focusKeyword: 'AI Tools Training in Greater Noida West',
      secondaryKeyword: 'AI Tools Course in Noida',
      readingTime: '3 min read',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-22T09:00:00Z'),
    },
    {
      title: 'Modern CSS & Utility-First Styling: Faster Responsive Layouts',
      slug: 'modern-css-utility-first-responsive-layouts',
      description:
        'Container queries, CSS Grid, and utility-first workflows like Tailwind CSS v4 are simplifying maintainable responsive UIs.',
      content: `## Simpler Styling Pipelines
Modern CSS features—native nesting, CSS variables, Grid, and container queries—alongside Vite-integrated Tailwind CSS v4 reduce configuration overhead for frontend developers.

## Practical Takeaway
Learning core CSS layout rules first makes every modern styling framework significantly easier to master. See how this fits our [Web Development Course in Greater Noida West](/courses/software-development).`,
      resourceType: 'update',
      category: 'Website Development',
      author: 'TSO Web Desk',
      tags: ['Web Designing Course in Noida', 'Web Development Course in Greater Noida West', 'Tailwind'],
      focusKeyword: 'Web Development Course in Greater Noida West',
      secondaryKeyword: 'Web Designing Course in Noida',
      readingTime: '3 min read',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-17T09:00:00Z'),
    },
    {
      title: 'First-Party Analytics & Helpful Content in Digital Marketing',
      slug: 'first-party-analytics-helpful-content-marketing',
      description:
        'Search and social platforms increasingly reward authentic educational content paired with accurate first-party event tracking.',
      content: `## Quality Over Volume
Publishing thin, repetitive posts yields diminishing returns across search engines and social feeds alike. Clear tutorials, real case breakdowns, and transparent insights earn lasting engagement.

## Measurement Discipline
Setting up clean UTM tags and meaningful conversion events helps small teams allocate budgets with confidence—practiced hands-on in our [Digital Marketing Classes in Greater Noida](/digital-marketing-course-greater-noida).`,
      resourceType: 'update',
      category: 'Digital Marketing Trends',
      author: 'TSO Marketing Desk',
      tags: ['Digital Marketing Course in Greater Noida West', 'Digital Marketing Institute in Noida', 'SEO'],
      focusKeyword: 'Digital Marketing Course in Greater Noida West',
      secondaryKeyword: 'Digital Marketing Institute in Noida',
      readingTime: '3 min read',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-09T09:00:00Z'),
    },

    // ── PRACTICE ZONE (PRACTICE) ──
    {
      title: 'JavaScript Array & Debounce Coding Exercises',
      slug: 'javascript-array-debounce-exercises',
      description:
        'Three practical JavaScript challenges covering array filtering, grouping with reduce, and building a search debounce helper.',
      content:
        'Download the exercise markdown sheet and solve each challenge in your code editor or browser console without peeking at solutions first. Practice more JavaScript projects in our [Web Development Course in Greater Noida West](/courses/software-development).',
      resourceType: 'practice',
      category: 'Programming Exercises',
      author: 'TSO Engineering Mentors',
      difficulty: 'Intermediate',
      duration: '45 mins',
      ...practiceJs,
      steps: [
        {
          title: 'Challenge 1: Filter & Map Active Students',
          description: 'Filter an array of student objects by active status and minimum score, then return sorted names.',
        },
        {
          title: 'Challenge 2: Aggregate Counts with Reduce',
          description: 'Group course items by category into a summary dictionary.',
        },
        {
          title: 'Challenge 3: Implement a Debounce Helper',
          description: 'Prevent search handlers from firing on every keystroke using setTimeout and clearTimeout.',
        },
      ],
      tags: ['Web Development Course in Greater Noida West', 'Web Designing Course in Noida', 'JavaScript'],
      focusKeyword: 'Web Development Course in Greater Noida West',
      secondaryKeyword: 'Web Designing Course in Noida',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-13T11:00:00Z'),
    },
    {
      title: 'Excel Sales & Revenue Practice Worksheet (CSV)',
      slug: 'excel-sales-revenue-practice-worksheet',
      description:
        'Practice calculating revenue totals, regional summaries, and Pivot Table charts using this ready-to-open dataset.',
      content:
        'Open the CSV worksheet in Microsoft Excel or Google Sheets and follow the guided tasks to build your monthly summary report with our [Computer Classes in Greater Noida West](/courses/basic-computer).',
      resourceType: 'practice',
      category: 'Excel Worksheets',
      author: 'TSO Office Skills Lab',
      difficulty: 'Beginner',
      duration: '30 mins',
      ...practiceExcel,
      steps: [
        {
          title: 'Add a Total Revenue Column',
          description: 'Calculate Units_Sold * Unit_Price_INR for each row using a relative formula.',
        },
        {
          title: 'Summarize Revenue by Region',
          description: 'Use SUMIF or a Pivot Table to compare North, South, East, and West performance.',
        },
        {
          title: 'Build a Bar Chart',
          description: 'Create a clean bar chart showing top-performing sales representatives.',
        },
      ],
      tags: ['Computer Classes in Greater Noida West', 'Basic Computer Course in Noida', 'Excel'],
      focusKeyword: 'Computer Classes in Greater Noida West',
      secondaryKeyword: 'Basic Computer Course in Noida',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-08T11:00:00Z'),
    },
    {
      title: 'Digital Marketing Campaign Launch Checklist',
      slug: 'digital-marketing-campaign-launch-checklist',
      description:
        'A printable pre-launch verification sheet covering audience clarity, tracking UTMs, SEO tags, and creative testing.',
      content:
        'Use this practical checklist before launching any landing page, email campaign, or paid advertisement, taught inside our [Digital Marketing Institute in Greater Noida](/digital-marketing-course-greater-noida).',
      resourceType: 'practice',
      category: 'Digital Marketing Checklists',
      author: 'TSO Marketing Faculty',
      difficulty: 'Beginner',
      duration: '20 mins',
      ...practiceMarketing,
      tags: ['Digital Marketing Course in Greater Noida West', 'Digital Marketing Institute in Noida', 'Checklist'],
      focusKeyword: 'Digital Marketing Course in Greater Noida West',
      secondaryKeyword: 'Digital Marketing Institute in Noida',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-11-01T11:00:00Z'),
    },
    {
      title: 'English Grammar & Workplace Phrasing Worksheet',
      slug: 'english-grammar-workplace-worksheet',
      description:
        'Hands-on sentence correction and professional email rewriting exercises to sharpen everyday business English.',
      content:
        'Complete Part A (tense and agreement fixes) and Part B (polite email rewrites) on paper or in a document, then practice aloud with our [Spoken English Classes in Greater Noida West](/courses/english-language).',
      resourceType: 'practice',
      category: 'English Grammar Exercises',
      author: 'TSO Language Faculty',
      difficulty: 'Beginner',
      duration: '25 mins',
      ...practiceGrammar,
      tags: ['Spoken English Classes in Greater Noida West', 'English Speaking Course in Noida', 'Grammar'],
      focusKeyword: 'Spoken English Classes in Greater Noida West',
      secondaryKeyword: 'English Speaking Course in Noida',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-10-26T11:00:00Z'),
    },
    {
      title: 'Computer & MS Office Formatting Practice Sheet',
      slug: 'computer-ms-office-formatting-practice-sheet',
      description:
        'Guided lab sheet covering folder organization, MS Word document formatting, table styling, and PDF export.',
      content:
        'Download this practice sheet and complete all four office productivity tasks sequentially at our [Computer Institute in Greater Noida West](/courses/basic-computer).',
      resourceType: 'practice',
      category: 'Computer Practice Sheets',
      author: 'TSO Office Skills Lab',
      difficulty: 'Beginner',
      duration: '30 mins',
      ...practiceComputer,
      tags: ['Computer Institute in Greater Noida West', 'Computer Classes in Greater Noida West', 'MS Word'],
      focusKeyword: 'Computer Institute in Greater Noida West',
      secondaryKeyword: 'Computer Classes in Greater Noida West',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-10-22T11:00:00Z'),
    },
    {
      title: 'Social Poster Typography & Grid Design Task',
      slug: 'social-poster-typography-grid-design-task',
      description:
        'A realistic creative brief for practicing typography pairing, grid alignment, and color restraint in Figma or Photoshop.',
      content:
        'Follow the client brief in the downloadable PDF to design a 1080x1350 event poster using clear visual hierarchy—part of our [Graphic Design & Video Editing Course in Greater Noida West](/courses/graphic-video-design).',
      resourceType: 'practice',
      category: 'Graphic Design Practice Tasks',
      author: 'TSO Creative Studio',
      difficulty: 'Beginner',
      duration: '45 mins',
      ...practiceDesign,
      tags: ['Graphic Design & Video Editing Course in Greater Noida West', 'Figma', 'Typography'],
      focusKeyword: 'Graphic Design & Video Editing Course in Greater Noida West',
      secondaryKeyword: 'Graphic Design & Video Editing Institute in Noida',
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-10-19T11:00:00Z'),
    },
  ];
}

async function seed() {
  await connectDB();

  const items = buildSeedData();
  let createdCount = 0;
  let updatedCount = 0;

  for (const item of items) {
    const existing = await Resource.findOne({ slug: item.slug });
    if (existing) {
      Object.assign(existing, item);
      await existing.save();
      updatedCount += 1;
    } else {
      await Resource.create(item);
      createdCount += 1;
    }
  }

  console.log(`Seed complete: ${createdCount} created, ${updatedCount} updated.`);
  await mongoose.disconnect();
}

seed().catch(async (err) => {
  console.error('Seed error:', err);
  await mongoose.disconnect();
  process.exit(1);
});
