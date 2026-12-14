import CareerRole from '../models/CareerRole.js';

export const DEFAULT_CAREER_ROLES = [
  {
    slug: 'ai-tools-automation-mentor',
    dept: 'tech',
    icon: 'Bot',
    title: 'AI Tools & Automation Mentor',
    type: 'Part-Time / Full-Time',
    location: 'Online & Tech Zone 4, Greater Noida West',
    experience: '1–3 Years Experience',
    skills: ['ChatGPT & Claude', 'Prompt Workflows', 'Gemini', 'No-Code Automation'],
    summary:
      'Help students and working professionals apply practical generative AI tools, structured prompting, research workflows, and productivity automations.',
    isActive: true,
    displayOrder: 1,
  },
  {
    slug: 'fullstack-web-coding-mentor',
    dept: 'tech',
    icon: 'Code2',
    title: 'Full-Stack Web & Coding Mentor',
    type: 'Full-Time / Part-Time',
    location: 'Online & Tech Zone 4, Greater Noida West',
    experience: '1–4 Years Experience',
    skills: ['HTML, CSS & JavaScript', 'React JS', 'Node.js / Python', 'GitHub Projects'],
    summary:
      'Mentor aspiring developers through coding fundamentals, responsive frontend UI, backend APIs, and deployed real-world student portfolios.',
    isActive: true,
    displayOrder: 2,
  },
  {
    slug: 'basic-computer-ms-office-trainer',
    dept: 'tech',
    icon: 'Monitor',
    title: 'Basic Computer & MS Office Trainer',
    type: 'Part-Time / Full-Time',
    location: 'Greater Noida West Classroom & Online',
    experience: '1+ Year Experience',
    skills: ['MS Excel & Formulas', 'MS Word & PowerPoint', 'Tally Prime Basics', 'Office Skills'],
    summary:
      'Teach patient, step-by-step computer fundamentals, spreadsheet formulas, MIS reporting, and workplace digital literacy to beginners.',
    isActive: true,
    displayOrder: 3,
  },
  {
    slug: 'digital-marketing-trainer',
    dept: 'creative',
    icon: 'TrendingUp',
    title: 'Digital Marketing Trainer',
    type: 'Part-Time / Batch Basis',
    location: 'Online & Greater Noida West',
    experience: '1–3 Years Experience',
    skills: ['SEO & Search Console', 'Google Ads', 'Meta Ads', 'GA4 & Content Growth'],
    summary:
      'Guide learners with hands-on website audits, live ad campaign planning, social growth strategy, and analytics interpretation.',
    isActive: true,
    displayOrder: 4,
  },
  {
    slug: 'graphic-design-video-editing-mentor',
    dept: 'creative',
    icon: 'Palette',
    title: 'Graphic Design & Video Editing Mentor',
    type: 'Part-Time / Studio Mentor',
    location: 'Online & Classroom Studio',
    experience: '1–3 Years Experience',
    skills: ['Photoshop & Illustrator', 'Figma UI Design', 'Premiere Pro', 'Reels & Motion'],
    summary:
      'Coach creative learners on layout hierarchy, social brand creatives, interactive UI mockups, color grading, and showreel building.',
    isActive: true,
    displayOrder: 5,
  },
  {
    slug: 'spoken-english-communication-trainer',
    dept: 'lang-ops',
    icon: 'Globe2',
    title: 'Spoken English & Communication Trainer',
    type: 'Part-Time / Full-Time',
    location: 'Online & Greater Noida West',
    experience: '1–4 Years Experience',
    skills: ['Spoken English', 'Business Communication', 'Grammar & Fluency', 'Interview Prep'],
    summary:
      'Lead daily interactive speaking drills, pronunciation practice, corporate communication sessions, and interview confidence workshops.',
    isActive: true,
    displayOrder: 6,
  },
  {
    slug: 'french-language-trainer',
    dept: 'lang-ops',
    icon: 'Languages',
    title: 'French Language Trainer',
    type: 'Part-Time / Flexible Slots',
    location: 'Online & Greater Noida West',
    experience: 'DELF B1/B2+ Certified',
    skills: ['French A1–B2', 'DELF / DALF Prep', 'Conversational Drills', 'Grammar Mastery'],
    summary:
      'Teach structured CEFR French modules (A1 to B2) with interactive listening, speaking practice, and DELF certification readiness.',
    isActive: true,
    displayOrder: 7,
  },
  {
    slug: 'german-language-trainer',
    dept: 'lang-ops',
    icon: 'BookOpen',
    title: 'German Language Trainer',
    type: 'Part-Time / Flexible Slots',
    location: 'Online & Greater Noida West',
    experience: 'Goethe B1/B2+ Certified',
    skills: ['German A1–B2', 'Goethe-Institut Prep', 'Pronunciation & Speaking', 'Study Abroad Track'],
    summary:
      'Coach learners on Goethe-Institut German curriculum from A1 to B2 with practical conversation practice and exam preparation.',
    isActive: true,
    displayOrder: 8,
  },
  {
    slug: 'academic-counsellor-student-coordinator',
    dept: 'lang-ops',
    icon: 'Users',
    title: 'Academic Counsellor & Student Coordinator',
    type: 'Full-Time',
    location: 'Tech Zone 4, Greater Noida West',
    experience: '1–3 Years Experience',
    skills: ['Student Counselling', 'Demo Scheduling', 'Batch Coordination', 'MS Office / CRM'],
    summary:
      'Support prospective learners with honest course roadmaps, coordinate 2-day free demo sessions, and ensure smooth student onboarding.',
    isActive: true,
    displayOrder: 9,
  },
  {
    slug: 'telecalling-executive-education-admissions',
    dept: 'lang-ops',
    icon: 'Phone',
    title: 'Telecalling Executive (Education & Admissions)',
    type: 'Full-Time',
    location: 'Tech Zone 4, Greater Noida West',
    experience: '6 Months – 2 Years (EdTech/Institute)',
    skills: ['Educational Background', 'Admissions Calling', 'Demo Follow-Ups', 'Fluent Communication'],
    summary:
      'Connect with prospective students and parents over calls, explain TSO courses and 2-day free demo sessions, and manage admissions follow-ups. Must have an educational background and strong calling skills.',
    isActive: true,
    displayOrder: 10,
  },
];

export async function ensureDefaultCareerRoles() {
  const existingCount = await CareerRole.countDocuments();
  if (existingCount === 0) {
    await CareerRole.insertMany(DEFAULT_CAREER_ROLES);
    console.log(`Seeded ${DEFAULT_CAREER_ROLES.length} default career roles.`);
  }
}
