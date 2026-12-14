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
    tagline: 'Hands-on AI tools training in Greater Noida West and Noida for prompt engineering and workflow automation.',
    description:
      'Practical AI tools course covering ChatGPT, Gemini, Claude, content generation, and workflow automation for Greater Noida West & Noida learners.',
    overview:
      'Designed for students, working professionals, and creators across Greater Noida West and Noida, this hands-on AI tools training turns ChatGPT, Claude, Gemini, and automation platforms into an everyday career advantage.',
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
    tagline: 'Full-stack web development & web designing course with Python, Java, React, Node.js, and databases.',
    description:
      'Project-driven web development and web designing course in Greater Noida West & Noida covering HTML, CSS, JavaScript, React, Node.js, and APIs.',
    overview:
      'A structured IT & web development course in Greater Noida West and Noida that guides you from responsive web designing fundamentals to full-stack JavaScript, React, Node.js, Python, and cloud deployment.',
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
    tagline: 'Practical computer classes with MS Word, Excel formulas, PowerPoint, Tally Prime, and office skills.',
    description:
      'Beginner-friendly computer classes and basic computer course in Greater Noida West & Noida covering MS Office, Tally Prime, and workplace digital skills.',
    overview:
      'Ideal for students and job seekers joining our computer institute in Greater Noida West or attending from Noida, building real workplace speed in typing, MS Office, Tally Prime, and online tools.',
    duration: '12 Weeks',
    level: 'Complete Beginner',
    mode: 'Classroom & Guided Lab',
    certification: 'TSO Certified Computer Operator',
    batchType: 'Morning, Afternoon & Evening Batches',
    highlights: [
      'Master MS Word, Excel formulas, and PowerPoint presentations',
      'Handle Tally Prime basics, GST billing, email etiquette, and cyber safety',
      'Typing speed, file management, and digital safety essentials',
    ],
    tools: ['Windows 11', 'MS Word', 'MS Excel', 'MS PowerPoint', 'Tally Prime', 'Google Workspace'],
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
    tagline: 'Practical digital marketing course in SEO, Google Ads, Meta Ads, content growth, and GA4 analytics.',
    description:
      'Career-ready digital marketing course in Greater Noida West and Noida covering SEO, Google Ads, Meta Ads, social media growth, and analytics.',
    overview:
      'Delivered by a practical digital marketing institute serving Greater Noida West and Noida, training you to audit websites for SEO, run Google & Meta Ads, and track conversions in GA4.',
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
    tagline: 'Creative graphic design & video editing training in Greater Noida West & Noida with Photoshop, Illustrator, Figma & Premiere Pro.',
    description:
      'Portfolio-ready graphic design, Figma UI designing, and Premiere Pro video editing classes for Greater Noida West & Noida learners.',
    overview:
      'A studio-style creative program for students across Greater Noida West and Noida focused on visual hierarchy, brand identity, Figma UI design, Photoshop, Illustrator, and Premiere Pro video editing.',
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
    tagline: 'Interactive spoken English classes in Greater Noida West & Noida for interviews, fluency, and business communication.',
    description:
      'Join practical spoken English classes and our English speaking course in Greater Noida West & Noida for pronunciation, grammar, and interview fluency.',
    overview:
      'Designed to remove hesitation and build confident speaking fluency, our spoken English classes in Greater Noida West and Noida combine daily speaking labs, role-plays, and interview simulations.',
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
    tagline: 'Structured French classes in Greater Noida West & Noida (DELF/DALF A1–B2) for study abroad and global careers.',
    description:
      'DELF-aligned French classes and French language course in Greater Noida West & Noida (A1–B2) with live conversational practice.',
    overview:
      'Aligned with CEFR A1–B2, our French classes in Greater Noida West and Noida prepare learners for DELF certifications, university admissions, and bilingual careers.',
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
    tagline: 'Goethe-aligned German classes in Greater Noida West & Noida (A1–B2) for study in Germany and tech careers.',
    description:
      'Goethe-Zertifikat aligned German classes and German language course in Greater Noida West & Noida (A1–B2) with daily speaking drills.',
    overview:
      'Preparing students across Greater Noida West and Noida for German universities and skilled careers, our Goethe-Institut aligned German language course focuses on grammar and conversation.',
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
