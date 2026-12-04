import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Course from '../models/Course.js';

const initialCourses = [
  {
    slug: 'ai-tools',
    title: 'AI Tools & Software Training',
    category: 'Technology & AI',
    categoryId: 'tech',
    menuGroup: 'Technology & Computing',
    tag: 'Trending',
    theme: 'teal',
    icon: 'Bot',
    tagline: 'Master generative AI, prompt engineering, and workflow automation for modern careers.',
    description:
      'Learn to use modern AI tools for productivity, creativity, content creation, research, and everyday professional automation.',
    overview:
      'Designed for students, working professionals, and creators, this hands-on program demystifies artificial intelligence and turns it into an everyday superpower.',
    duration: '8 Weeks',
    level: 'Beginner to Intermediate',
    mode: 'Live Online & Classroom',
    certification: 'TSO Industry Certificate',
    batchType: 'Weekday & Weekend Batches',
    highlights: [
      'Craft high-precision prompts for writing, coding, research, and analysis',
      'Automate repetitive office and marketing workflows with Zapier & Make',
      'Create presentations, visuals, and short-form media using generative AI',
    ],
    tools: ['ChatGPT', 'Google Gemini', 'Claude', 'Midjourney', 'Canva Magic Studio', 'Zapier'],
    displayOrder: 1,
  },
  {
    slug: 'software-development',
    title: 'IT & Software Development',
    category: 'Technology & Computing',
    categoryId: 'tech',
    menuGroup: 'Technology & Computing',
    tag: 'Career Track',
    theme: 'navy',
    icon: 'Code2',
    tagline: 'Full stack engineering with Python, Java, JavaScript, React & modern databases.',
    description:
      'Explore programming, full-stack web development, APIs, and the core engineering technologies behind modern digital products.',
    overview:
      'Build real-world web applications from scratch with structured mentorship in Python, Java, JavaScript, React, Node.js, and MongoDB/SQL.',
    duration: '24 Weeks',
    level: 'Beginner to Job-Ready',
    mode: 'Live Online & Classroom',
    certification: 'TSO Full-Stack Certificate',
    batchType: 'Weekday & Weekend Batches',
    highlights: [
      'Build responsive frontend interfaces with React & Tailwind CSS',
      'Design REST APIs and backend services with Node.js & Express',
      'Work with MongoDB and SQL databases plus Git deployment workflows',
    ],
    tools: ['Python', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'Git & GitHub'],
    displayOrder: 2,
  },
  {
    slug: 'basic-computer',
    title: 'Basic Computer Education',
    category: 'Foundation Skills',
    categoryId: 'tech',
    menuGroup: 'Technology & Computing',
    tag: 'Beginner Friendly',
    theme: 'teal',
    icon: 'Monitor',
    tagline: 'Fundamental digital literacy, MS Office, internet productivity & office skills.',
    description:
      'Build confidence in computer fundamentals, Microsoft Office applications, email, internet tools, and essential workplace digital skills.',
    overview:
      'Ideal for beginners, students, and job seekers looking to build strong everyday computer fluency for office and academic work.',
    duration: '6 Weeks',
    level: 'Complete Beginner',
    mode: 'Live Online & Classroom',
    certification: 'TSO Foundation Certificate',
    batchType: 'Morning, Afternoon & Evening',
    highlights: [
      'Master MS Word, Excel formulas, and PowerPoint presentations',
      'Confidently use email, cloud storage, and online collaboration tools',
      'Typing speed, file management, and digital safety essentials',
    ],
    tools: ['MS Word', 'MS Excel', 'MS PowerPoint', 'Google Workspace', 'Windows 11'],
    displayOrder: 3,
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Digital & Creative',
    categoryId: 'creative',
    menuGroup: 'Digital & Creative Skills',
    tag: 'High Demand',
    theme: 'orange',
    icon: 'TrendingUp',
    tagline: 'SEO, SEM, social media growth, Meta & Google Ads, and analytics.',
    description:
      'Learn SEO, social media marketing, Google Ads, Meta Ads, content strategy, and measurable digital growth.',
    overview:
      'Hands-on performance marketing and organic growth training using real campaign budgets, analytics dashboards, and AI marketing tools.',
    duration: '12 Weeks',
    level: 'Beginner to Intermediate',
    mode: 'Live Online & Classroom',
    certification: 'TSO Digital Marketing Certificate',
    batchType: 'Weekday & Weekend Batches',
    highlights: [
      'Run profitable Google Search & Meta Ad campaigns',
      'Rank websites with technical & on-page SEO strategies',
      'Measure ROI with Google Analytics 4 and conversion tracking',
    ],
    tools: ['Google Ads', 'Meta Ads Manager', 'GA4', 'Search Console', 'Canva', 'SEMrush'],
    displayOrder: 4,
  },
  {
    slug: 'graphic-video-design',
    title: 'Graphic Design & Video Editing',
    category: 'Digital & Creative',
    categoryId: 'creative',
    menuGroup: 'Digital & Creative Skills',
    tag: 'Studio Track',
    theme: 'teal',
    icon: 'Palette',
    tagline: 'Master Adobe Photoshop, Illustrator, Figma UI & Premiere Pro video editing.',
    description:
      'Turn ideas into compelling visual stories through graphic design, UI layouts, branding, and professional video editing.',
    overview:
      'Create a portfolio-ready collection of brand identities, social creatives, UI prototypes, and edited reels/videos.',
    duration: '16 Weeks',
    level: 'Beginner to Portfolio-Ready',
    mode: 'Live Online & Classroom',
    certification: 'TSO Creative Studio Certificate',
    batchType: 'Weekday & Weekend Batches',
    highlights: [
      'Design brand logos, posters, and social media kits in Photoshop & Illustrator',
      'Craft modern web & app UI layouts in Figma',
      'Edit engaging reels, YouTube videos, and motion graphics',
    ],
    tools: ['Photoshop', 'Illustrator', 'Figma', 'Premiere Pro', 'After Effects'],
    displayOrder: 5,
  },
  {
    slug: 'english-language',
    title: 'English Language',
    category: 'Languages',
    categoryId: 'language',
    menuGroup: 'Languages',
    tag: 'Most Popular',
    theme: 'teal',
    icon: 'Globe2',
    tagline: 'Corporate spoken English, grammar fluency, interviews & presentation skills.',
    description:
      'Develop confident spoken and written English communication for interviews, workplace meetings, and global careers.',
    overview:
      'Interactive speaking practice, pronunciation coaching, business writing, and interview roleplays.',
    duration: '10 Weeks',
    level: 'Beginner to Advanced',
    mode: 'Live Online & Classroom',
    certification: 'TSO Communication Certificate',
    batchType: 'Weekday & Weekend Batches',
    highlights: [
      'Daily guided speaking & pronunciation drills',
      'Business emails, presentations, and interview confidence',
      'Practical grammar without rote memorization',
    ],
    tools: ['Speaking Labs', 'Interview Mock Sessions', 'Business Writing Templates'],
    displayOrder: 6,
  },
  {
    slug: 'french-language',
    title: 'French Language',
    category: 'Languages',
    categoryId: 'language',
    menuGroup: 'Languages',
    tag: 'DELF A1–B2',
    theme: 'orange',
    icon: 'Languages',
    tagline: 'DELF/DALF standard certification (A1–B2) with conversational fluency.',
    description:
      'Structured French language training aligned with DELF A1–B2 levels for study abroad, immigration, and global careers.',
    overview:
      'Build reading, writing, listening, and speaking fluency in French with exam-oriented DELF preparation.',
    duration: '12 Weeks / Level',
    level: 'A1 to B2 Levels',
    mode: 'Live Online & Classroom',
    certification: 'DELF Exam Prep & TSO Certificate',
    batchType: 'Weekday & Weekend Batches',
    highlights: [
      'Aligned with CEFR & DELF A1–B2 exam structure',
      'Live conversational French practice every session',
      'Audio comprehension & mock exam evaluations',
    ],
    tools: ['DELF Prep Guides', 'Audio Dialogues', 'Interactive Flashcards'],
    displayOrder: 7,
  },
  {
    slug: 'german-language',
    title: 'German Language',
    category: 'Languages',
    categoryId: 'language',
    menuGroup: 'Languages',
    tag: 'Goethe A1–B2',
    theme: 'navy',
    icon: 'BookOpen',
    tagline: 'Goethe-Institut framework preparation for study and careers in Germany.',
    description:
      'Comprehensive German training aligned with Goethe-Institut A1–B2 standards for higher education and engineering/tech careers in Germany.',
    overview:
      'Learn German grammar, everyday conversation, and Goethe exam strategies with structured speaking practice.',
    duration: '12 Weeks / Level',
    level: 'A1 to B2 Levels',
    mode: 'Live Online & Classroom',
    certification: 'Goethe Exam Prep & TSO Certificate',
    batchType: 'Weekday & Weekend Batches',
    highlights: [
      'Goethe-Institut A1–B2 exam-aligned curriculum',
      'Practical German speaking & listening drills',
      'University & career guidance for Germany',
    ],
    tools: ['Goethe Mock Tests', 'Grammar Workbooks', 'Audio Practice'],
    displayOrder: 8,
  },
];

async function seedCourses() {
  await connectDB();
  for (const item of initialCourses) {
    await Course.findOneAndUpdate(
      { slug: item.slug },
      { $setOnInsert: item },
      { upsert: true, new: true }
    );
  }
  const count = await Course.countDocuments();
  console.log(`Seeded courses complete. Total courses in DB: ${count}`);
  await mongoose.disconnect();
}

seedCourses().catch((err) => {
  console.error('Seed courses failed:', err);
  process.exit(1);
});
