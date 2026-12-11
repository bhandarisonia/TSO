import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Briefcase,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Code2,
  Globe2,
  GraduationCap,
  Languages,
  Laptop,
  Link2,
  Mail,
  MapPin,
  MessageSquare,
  Monitor,
  Palette,
  Phone,
  Search,
  Send,
  Sparkles,
  TrendingUp,
  User,
  Users,
  X,
} from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import {
  CAREERS_PAGE_SEO,
  CANONICAL_ORIGIN,
  buildBreadcrumbSchema,
} from '../data/seoData';
import { TSO_CONTACT, getWhatsAppHref } from '../data/contactInfo';
import { WhatsAppIcon } from '../components/common/FloatingContactButtons';
import { careersApi } from '../services/api';

const roleIconMap = {
  Bot,
  Code2,
  Monitor,
  TrendingUp,
  Palette,
  Globe2,
  Languages,
  BookOpen,
  Users,
  Phone,
  Briefcase,
};

const deptMeta = {
  tech: {
    label: 'Technology & AI',
    bar: 'from-[#14B8A6] to-[#0D9488]',
    iconBg: 'bg-gradient-to-br from-[#14B8A6] to-[#0D9488] shadow-teal-500/25',
    badge: 'bg-[#14B8A6]/12 text-[#0D9488] dark:text-[#14B8A6] border-[#14B8A6]/25',
  },
  creative: {
    label: 'Creative & Growth',
    bar: 'from-[#F97316] to-[#EA580C]',
    iconBg: 'bg-gradient-to-br from-[#F97316] to-[#EA580C] shadow-orange-500/25',
    badge: 'bg-[#F97316]/12 text-[#EA580C] dark:text-[#F97316] border-[#F97316]/25',
  },
  'lang-ops': {
    label: 'Languages & Campus',
    bar: 'from-[#101827] to-[#0D9488] dark:from-[#009EE3] dark:to-[#14B8A6]',
    iconBg: 'bg-gradient-to-br from-[#101827] to-[#1E293B] dark:from-[#009EE3] dark:to-[#0284C7] shadow-sky-500/20',
    badge: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25',
  },
};

const departmentTabs = [
  { id: 'all', label: 'All Open Roles', mobileLabel: 'All' },
  { id: 'tech', label: 'Technology & AI', mobileLabel: 'Tech & AI' },
  { id: 'creative', label: 'Creative & Growth', mobileLabel: 'Creative' },
  { id: 'lang-ops', label: 'Languages & Campus', mobileLabel: 'Lang & Campus' },
];

const FALLBACK_ROLES = [
  {
    _id: 'fallback-ai',
    dept: 'tech',
    icon: 'Bot',
    title: 'AI Tools & Automation Mentor',
    type: 'Part-Time / Full-Time',
    location: 'Online & Tech Zone 4, Greater Noida West',
    experience: '1–3 Years Experience',
    skills: ['ChatGPT & Claude', 'Prompt Workflows', 'Gemini', 'No-Code Automation'],
    summary:
      'Help students and working professionals apply practical generative AI tools, structured prompting, research workflows, and productivity automations.',
  },
  {
    _id: 'fallback-dev',
    dept: 'tech',
    icon: 'Code2',
    title: 'Full-Stack Web & Coding Mentor',
    type: 'Full-Time / Part-Time',
    location: 'Online & Tech Zone 4, Greater Noida West',
    experience: '1–4 Years Experience',
    skills: ['HTML, CSS & JavaScript', 'React JS', 'Node.js / Python', 'GitHub Projects'],
    summary:
      'Mentor aspiring developers through coding fundamentals, responsive frontend UI, backend APIs, and deployed real-world student portfolios.',
  },
  {
    _id: 'fallback-basic',
    dept: 'tech',
    icon: 'Monitor',
    title: 'Basic Computer & MS Office Trainer',
    type: 'Part-Time / Full-Time',
    location: 'Greater Noida West Classroom & Online',
    experience: '1+ Year Experience',
    skills: ['MS Excel & Formulas', 'MS Word & PowerPoint', 'Tally Prime Basics', 'Office Skills'],
    summary:
      'Teach patient, step-by-step computer fundamentals, spreadsheet formulas, MIS reporting, and workplace digital literacy to beginners.',
  },
  {
    _id: 'fallback-marketing',
    dept: 'creative',
    icon: 'TrendingUp',
    title: 'Digital Marketing Trainer',
    type: 'Part-Time / Batch Basis',
    location: 'Online & Greater Noida West',
    experience: '1–3 Years Experience',
    skills: ['SEO & Search Console', 'Google Ads', 'Meta Ads', 'GA4 & Content Growth'],
    summary:
      'Guide learners with hands-on website audits, live ad campaign planning, social growth strategy, and analytics interpretation.',
  },
  {
    _id: 'fallback-design',
    dept: 'creative',
    icon: 'Palette',
    title: 'Graphic Design & Video Editing Mentor',
    type: 'Part-Time / Studio Mentor',
    location: 'Online & Classroom Studio',
    experience: '1–3 Years Experience',
    skills: ['Photoshop & Illustrator', 'Figma UI Design', 'Premiere Pro', 'Reels & Motion'],
    summary:
      'Coach creative learners on layout hierarchy, social brand creatives, interactive UI mockups, color grading, and showreel building.',
  },
  {
    _id: 'fallback-english',
    dept: 'lang-ops',
    icon: 'Globe2',
    title: 'Spoken English & Communication Trainer',
    type: 'Part-Time / Full-Time',
    location: 'Online & Greater Noida West',
    experience: '1–4 Years Experience',
    skills: ['Spoken English', 'Business Communication', 'Grammar & Fluency', 'Interview Prep'],
    summary:
      'Lead daily interactive speaking drills, pronunciation practice, corporate communication sessions, and interview confidence workshops.',
  },
  {
    _id: 'fallback-french',
    dept: 'lang-ops',
    icon: 'Languages',
    title: 'French Language Trainer',
    type: 'Part-Time / Flexible Slots',
    location: 'Online & Greater Noida West',
    experience: 'DELF B1/B2+ Certified',
    skills: ['French A1–B2', 'DELF / DALF Prep', 'Conversational Drills', 'Grammar Mastery'],
    summary:
      'Teach structured CEFR French modules (A1 to B2) with interactive listening, speaking practice, and DELF certification readiness.',
  },
  {
    _id: 'fallback-german',
    dept: 'lang-ops',
    icon: 'BookOpen',
    title: 'German Language Trainer',
    type: 'Part-Time / Flexible Slots',
    location: 'Online & Greater Noida West',
    experience: 'Goethe B1/B2+ Certified',
    skills: ['German A1–B2', 'Goethe-Institut Prep', 'Pronunciation & Speaking', 'Study Abroad Track'],
    summary:
      'Coach learners on Goethe-Institut German curriculum from A1 to B2 with practical conversation practice and exam preparation.',
  },
  {
    _id: 'fallback-counsellor',
    dept: 'lang-ops',
    icon: 'Users',
    title: 'Academic Counsellor & Student Coordinator',
    type: 'Full-Time',
    location: 'Tech Zone 4, Greater Noida West',
    experience: '1–3 Years Experience',
    skills: ['Student Counselling', 'Demo Scheduling', 'Batch Coordination', 'MS Office / CRM'],
    summary:
      'Support prospective learners with honest course roadmaps, coordinate 2-day free demo sessions, and ensure smooth student onboarding.',
  },
  {
    _id: 'fallback-telecaller',
    dept: 'lang-ops',
    icon: 'Phone',
    title: 'Telecalling Executive (Education & Admissions)',
    type: 'Full-Time',
    location: 'Tech Zone 4, Greater Noida West',
    experience: '6 Months – 2 Years (EdTech/Institute)',
    skills: ['Educational Background', 'Admissions Calling', 'Demo Follow-Ups', 'Fluent Communication'],
    summary:
      'Connect with prospective students and parents over calls, explain TSO courses and 2-day free demo sessions, and manage admissions follow-ups. Must have an educational background and strong calling skills.',
  },
];

const workAdvantages = [
  {
    icon: BookOpen,
    title: 'Teach Practice, Not Just Slides',
    description:
      'Lead live interactive software sessions, guided worksheets, and real portfolio projects that build lasting skill confidence.',
    bar: 'from-[#14B8A6] to-[#0D9488]',
    iconBg: 'bg-[#14B8A6]/12 text-[#0D9488] dark:text-[#14B8A6]',
  },
  {
    icon: Laptop,
    title: 'Hybrid Flexibility: Online & Labs',
    description:
      'Conduct live online classes from home or mentor small batches in person at our Tech Zone 4, Greater Noida West campus.',
    bar: 'from-[#F97316] to-[#EA580C]',
    iconBg: 'bg-[#F97316]/12 text-[#EA580C] dark:text-[#F97316]',
  },
  {
    icon: Clock,
    title: 'Morning, Afternoon & Evening Slots',
    description:
      'Choose full-time, part-time, or weekend schedules across Mon–Sat batches that work comfortably around your commitments.',
    bar: 'from-[#14B8A6] to-[#0D9488]',
    iconBg: 'bg-[#14B8A6]/12 text-[#0D9488] dark:text-[#14B8A6]',
  },
  {
    icon: Award,
    title: 'High-Impact Small Batches',
    description:
      'Work closely with students from 2-day free demo classes through doubt-clearing, portfolio reviews, and career readiness.',
    bar: 'from-[#F97316] to-[#EA580C]',
    iconBg: 'bg-[#F97316]/12 text-[#EA580C] dark:text-[#F97316]',
  },
];

const hiringSteps = [
  {
    step: '01',
    title: 'Apply in Under 60 Seconds',
    description:
      'Pick an open position below and submit your contact details, educational qualification, experience, and skills.',
    accent: 'from-[#F97316] to-[#EA580C]',
  },
  {
    step: '02',
    title: 'Intro Call & 15-Min Practical Demo',
    description:
      'Have a friendly chat with our academic team and walk through a short live topic demo or communication scenario.',
    accent: 'from-[#14B8A6] to-[#0D9488]',
  },
  {
    step: '03',
    title: 'Onboard & Lead Your Batch',
    description:
      'Get structured curriculum guides, practice exercises, and start mentoring online or Greater Noida West students.',
    accent: 'from-[#009EE3] to-[#14B8A6]',
  },
];

const experienceOptions = [
  'Fresher (0–6 Months)',
  '6 Months – 2 Years Experience',
  '2–5 Years Experience',
  '5+ Years Experience',
];

const inputClass =
  'w-full rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all';

export default function CareersPage() {
  const careersSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: CAREERS_PAGE_SEO.title,
          description: CAREERS_PAGE_SEO.description,
          url: `${CANONICAL_ORIGIN}/careers`,
          isPartOf: { '@id': `${CANONICAL_ORIGIN}/#website` },
        },
        buildBreadcrumbSchema(
          [
            { name: 'Home', path: '/' },
            { name: 'Careers', path: '/careers' },
          ],
          CANONICAL_ORIGIN
        ),
      ],
    }),
    []
  );

  useSeo({
    ...CAREERS_PAGE_SEO,
    structuredData: careersSchema,
  });

  const [roles, setRoles] = useState(FALLBACK_ROLES);
  const [loadingRoles, setLoadingRoles] = useState(true);
  const [activeDept, setActiveDept] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    roleId: '',
    roleTitle: FALLBACK_ROLES[0].title,
    workMode: 'Flexible (Online + Classroom)',
    qualification: '',
    experience: experienceOptions[1],
    portfolioUrl: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    careersApi
      .getRoles()
      .then((res) => {
        if (!active) return;
        if (Array.isArray(res?.items)) {
          setRoles(res.items);
          if (res.items.length > 0) {
            setForm((prev) => ({
              ...prev,
              roleId: res.items[0]._id || '',
              roleTitle: res.items[0].title || prev.roleTitle,
            }));
          }
        }
      })
      .catch(() => {
        // Fallback roles remain available if API is temporarily unreachable
      })
      .finally(() => {
        if (active) setLoadingRoles(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const deptCounts = useMemo(() => {
    const counts = { all: roles.length, tech: 0, creative: 0, 'lang-ops': 0 };
    roles.forEach((r) => {
      if (counts[r.dept] !== undefined) counts[r.dept] += 1;
    });
    return counts;
  }, [roles]);

  const filteredRoles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return roles.filter((r) => {
      if (activeDept !== 'all' && r.dept !== activeDept) return false;
      if (!q) return true;
      return (
        r.title?.toLowerCase().includes(q) ||
        r.summary?.toLowerCase().includes(q) ||
        r.location?.toLowerCase().includes(q) ||
        r.experience?.toLowerCase().includes(q) ||
        (Array.isArray(r.skills) && r.skills.some((s) => s.toLowerCase().includes(q)))
      );
    });
  }, [roles, activeDept, searchQuery]);

  const handleSelectRoleToApply = (role) => {
    const isRealId = role._id && !String(role._id).startsWith('fallback-');
    setForm((prev) => ({
      ...prev,
      roleId: isRealId ? role._id : '',
      roleTitle: role.title,
    }));
    setSubmitted(false);
    setError('');
    const el = document.getElementById('career-apply');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRoleSelectChange = (e) => {
    const selectedTitle = e.target.value;
    const matched = roles.find((r) => r.title === selectedTitle);
    const isRealId = matched?._id && !String(matched._id).startsWith('fallback-');
    setError('');
    setForm((prev) => ({
      ...prev,
      roleId: isRealId ? matched._id : '',
      roleTitle: selectedTitle,
    }));
  };

  const handleChange = (e) => {
    setError('');
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await careersApi.apply({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        roleId: form.roleId || undefined,
        roleTitle: form.roleTitle,
        workMode: form.workMode,
        qualification: form.qualification.trim(),
        experience: form.experience,
        portfolioUrl: form.portfolioUrl.trim(),
        message: form.message.trim(),
      });
      setSubmitted(true);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          'Unable to submit application right now. Please try emailing or messaging on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F5F7FA] dark:bg-[#0B1221] min-h-screen transition-colors duration-300">
      {/* ── Attractive Hero Banner ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EEFDFB] via-[#F8FAFC] to-[#FFF4E8] dark:from-[#070D1A] dark:via-[#0B1221] dark:to-[#131C2E] py-12 sm:py-16 lg:py-20 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-300">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="hidden sm:block absolute inset-0 opacity-25 dark:opacity-15"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(20,184,166,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,184,166,0.22) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
              maskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, black 35%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 80% 75% at 50% 45%, black 35%, transparent 100%)',
            }}
          />
          <div
            className="absolute -top-24 -right-16 w-[420px] h-[420px] rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #F97316 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-24 -left-20 w-[380px] h-[380px] rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #14B8A6 0%, transparent 70%)' }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-orange-200 dark:border-[#F97316]/35 bg-orange-50/90 dark:bg-[#F97316]/10 text-[11px] font-bold tracking-[0.14em] uppercase text-[#EA580C] dark:text-[#F97316]">
              <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
              <span>Now Hiring Mentors, Trainers &amp; Admissions Team</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight leading-[1.08] text-[#101827] dark:text-white">
              Trainer &amp; Mentor Careers in{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#EA580C]">
                Greater Noida West.
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-[#263244]/85 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Join our IT &amp; computer training institute serving Greater Noida West and Noida students across AI tools, web development, digital marketing, design, spoken English, French, German, and admissions support.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#open-roles"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:opacity-95 text-white font-bold text-xs sm:text-sm shadow-lg shadow-orange-500/25 transition-all"
              >
                <span>Explore {roles.length} Open Roles</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="#career-apply"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 text-[#101827] dark:text-white hover:border-[#14B8A6] font-bold text-xs sm:text-sm shadow-xs transition-colors"
              >
                <span>Quick Application Form</span>
              </a>
              <a
                href="/courses"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-[#0D9488] dark:text-[#14B8A6] hover:underline font-bold text-xs sm:text-sm transition-colors"
              >
                <span>See Our Courses</span>
              </a>
            </div>
          </div>

          {/* 4 Visual Highlight Pills */}
          <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              {
                icon: Briefcase,
                label: 'Open Positions',
                value: `${roles.length} Active Roles`,
                color: 'text-[#F97316]',
              },
              {
                icon: MapPin,
                label: 'Campus Location',
                value: 'Tech Zone 4, Greater Noida',
                color: 'text-[#14B8A6]',
              },
              {
                icon: Laptop,
                label: 'Teaching Format',
                value: 'Online + Classroom Labs',
                color: 'text-[#009EE3]',
              },
              {
                icon: CalendarCheck2,
                label: 'Batch Options',
                value: 'Full-Time & Part-Time',
                color: 'text-[#14B8A6]',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl bg-white/90 dark:bg-[#151F32]/90 backdrop-blur-sm border border-slate-200/80 dark:border-white/10 p-3.5 sm:p-4 flex items-center gap-3 shadow-xs"
                >
                  <div className={`w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#0B1221] flex items-center justify-center flex-shrink-0 ${item.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {item.label}
                    </p>
                    <p className="text-xs sm:text-sm font-extrabold text-[#101827] dark:text-white truncate">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Culture & Teaching Perks ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-1.5">
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
            Why Work With TSO
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#101827] dark:text-white">
            A Practical Culture Built for Educators &amp; Counsellors
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Grow alongside learners across interactive workshops, recorded practice tracks, and supportive small cohorts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {workAdvantages.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 hover:border-[#14B8A6]/50 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300"
              >
                <div className={`h-1 w-full bg-gradient-to-r ${item.bar}`} />
                <div className="p-5 space-y-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.iconBg}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#101827] dark:text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Dynamic Open Positions ── */}
      <section
        id="open-roles"
        className="scroll-mt-24 bg-white dark:bg-[#101827] border-y border-slate-200/80 dark:border-slate-800 py-10 lg:py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5 text-center sm:text-left">
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#F97316]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Live Openings</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#101827] dark:text-white">
                Explore Current Roles at TSO
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl">
                Roles are managed live from our Admin Panel — filter by department or search by skill to find your fit.
              </p>
            </div>

            <div className="relative flex items-center w-full lg:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search role, language, calling..."
                aria-label="Search open roles"
                className={`${inputClass} pl-10 pr-8 py-2.5 text-xs sm:text-sm`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear role search"
                  className="absolute right-3 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Department Filter Strip */}
          <div className="flex flex-nowrap sm:flex-wrap items-center justify-between sm:justify-start gap-1 sm:gap-2 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200/80 dark:border-slate-800 w-full sm:w-fit overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {departmentTabs.map((tab) => {
              const active = activeDept === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveDept(tab.id)}
                  className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#101827] dark:bg-[#14B8A6] text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-[#101827] dark:hover:text-white'
                  }`}
                >
                  <span className="sm:hidden">{tab.mobileLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span
                    className={`hidden sm:inline-flex items-center justify-center px-1.5 py-0.5 rounded-full text-[10px] ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {deptCounts[tab.id] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          {loadingRoles && roles.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-64 rounded-2xl bg-slate-100 dark:bg-[#151F32] animate-pulse border border-slate-200/70 dark:border-slate-800"
                />
              ))}
            </div>
          ) : filteredRoles.length === 0 ? (
            <div className="rounded-2xl bg-[#F8FAFC] dark:bg-[#151F32] border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
              <p className="text-base font-extrabold text-[#101827] dark:text-white">
                No matching roles found
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Reset filters or still submit your application below — we always welcome skilled educators.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveDept('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-[#14B8A6] text-white text-xs font-bold cursor-pointer"
              >
                Show All Open Roles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredRoles.map((role) => {
                const Icon = roleIconMap[role.icon] || Briefcase;
                const meta = deptMeta[role.dept] || deptMeta.tech;
                return (
                  <article
                    key={role._id || role.slug || role.title}
                    className="group flex flex-col rounded-2xl bg-[#F8FAFC] dark:bg-[#151F32] border border-slate-200/90 dark:border-slate-800 hover:border-[#14B8A6]/60 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
                  >
                    <div className={`h-1.5 w-full bg-gradient-to-r ${meta.bar}`} />

                    <div className="p-5 sm:p-6 flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-3 mb-3.5">
                        <div className={`w-11 h-11 rounded-xl ${meta.iconBg} text-white flex items-center justify-center shadow-md flex-shrink-0`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${meta.badge}`}>
                            {role.type}
                          </span>
                          {role.experience && (
                            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                              {role.experience}
                            </span>
                          )}
                        </div>
                      </div>

                      <h3 className="text-base sm:text-lg font-extrabold text-[#101827] dark:text-white leading-snug group-hover:text-[#F97316] transition-colors">
                        {role.title}
                      </h3>

                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-[#14B8A6] flex-shrink-0" />
                        <span>{role.location}</span>
                      </p>

                      <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                        {role.summary}
                      </p>

                      {Array.isArray(role.skills) && role.skills.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {role.skills.slice(0, 4).map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-0.5 rounded-md bg-white dark:bg-[#0B1221] border border-slate-200/80 dark:border-slate-700 text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => handleSelectRoleToApply(role)}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#101827] dark:bg-gradient-to-r dark:from-[#14B8A6] dark:to-[#0D9488] hover:opacity-95 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                        >
                          <span>Apply for This Role</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#F97316] dark:text-white group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── Hiring Journey Timeline ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="text-center max-w-xl mx-auto mb-8 space-y-1.5">
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
            Simple 3-Step Hiring Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#101827] dark:text-white">
            From Application to Your First Batch
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {hiringSteps.map((step) => (
            <div
              key={step.step}
              className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 p-5 sm:p-6 space-y-3 shadow-xs"
            >
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.accent} text-white text-xs font-black flex items-center justify-center shadow-md`}
              >
                {step.step}
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#101827] dark:text-white">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Career Application Form + Direct Hiring Desk ── */}
      <section id="career-apply" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Application Form */}
          <div className="lg:col-span-7 bg-white dark:bg-[#151F32] rounded-3xl border border-slate-200/90 dark:border-slate-700/80 shadow-[0_24px_55px_-15px_rgba(16,24,39,0.14)] dark:shadow-[0_24px_55px_-15px_rgba(0,0,0,0.6)] overflow-hidden">
            <div className="h-1.5 w-full bg-gradient-to-r from-[#F97316] via-[#14B8A6] to-[#009EE3]" />

            <div className="p-5 sm:p-8">
              <div className="mb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#14B8A6]">
                  Official Application Form
                </span>
                <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#101827] dark:text-white">
                  Apply to Join Talent Shaper&apos;s Orbit
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Your application is sent directly to our hiring panel in Admin for fast review.
                </p>
              </div>

              {submitted ? (
                <div className="rounded-2xl bg-teal-50/90 dark:bg-[#14B8A6]/10 border border-teal-200 dark:border-[#14B8A6]/30 p-7 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#14B8A6]/20 text-[#14B8A6] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#101827] dark:text-white">
                    Application Submitted Successfully!
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    Thank you, <span className="font-bold">{form.name}</span>. Your application for{' '}
                    <span className="font-bold text-[#F97316]">{form.roleTitle}</span> is saved with our hiring team and we will contact you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm((prev) => ({
                        ...prev,
                        name: '',
                        phone: '',
                        email: '',
                        qualification: '',
                        portfolioUrl: '',
                        message: '',
                      }));
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#101827] dark:bg-[#14B8A6] text-white text-xs font-bold cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="relative flex items-center">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        type="text"
                        name="name"
                        required
                        aria-label="Full Name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Full Name *"
                        className={`${inputClass} pl-10 pr-3.5 py-3`}
                      />
                    </div>

                    <div className="relative flex items-center">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        aria-label="Mobile or WhatsApp Number"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Mobile Number / WhatsApp *"
                        className={`${inputClass} pl-10 pr-3.5 py-3`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="relative flex items-center">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        type="email"
                        name="email"
                        aria-label="Email Address"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        className={`${inputClass} pl-10 pr-3.5 py-3`}
                      />
                    </div>

                    <div className="relative flex items-center">
                      <Briefcase className="w-4 h-4 text-[#F97316] absolute left-3.5 pointer-events-none" />
                      <select
                        name="roleTitle"
                        aria-label="Role Applying For"
                        value={form.roleTitle}
                        onChange={handleRoleSelectChange}
                        className={`${inputClass} pl-10 pr-3.5 py-3 font-medium dark:[color-scheme:dark]`}
                      >
                        {roles.map((r) => (
                          <option
                            key={r._id || r.title}
                            value={r.title}
                            className="bg-white text-[#101827] dark:bg-[#151F32] dark:text-white"
                          >
                            {r.title}
                          </option>
                        ))}
                        <option
                          value="Other Teaching / Operations Role"
                          className="bg-white text-[#101827] dark:bg-[#151F32] dark:text-white"
                        >
                          Other Teaching / Operations Role
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="relative flex items-center">
                      <GraduationCap className="w-4 h-4 text-[#14B8A6] absolute left-3.5 pointer-events-none" />
                      <input
                        type="text"
                        name="qualification"
                        aria-label="Educational Background"
                        value={form.qualification}
                        onChange={handleChange}
                        placeholder="Highest Education / Certification (e.g. Graduate, DELF B2)"
                        className={`${inputClass} pl-10 pr-3.5 py-3`}
                      />
                    </div>

                    <div className="relative flex items-center">
                      <Clock className="w-4 h-4 text-[#F97316] absolute left-3.5 pointer-events-none" />
                      <select
                        name="experience"
                        aria-label="Experience Level"
                        value={form.experience}
                        onChange={handleChange}
                        className={`${inputClass} pl-10 pr-3.5 py-3 font-medium dark:[color-scheme:dark]`}
                      >
                        {experienceOptions.map((opt) => (
                          <option
                            key={opt}
                            value={opt}
                            className="bg-white text-[#101827] dark:bg-[#151F32] dark:text-white"
                          >
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="relative flex items-center">
                      <Laptop className="w-4 h-4 text-[#14B8A6] absolute left-3.5 pointer-events-none" />
                      <select
                        name="workMode"
                        aria-label="Preferred Work Mode"
                        value={form.workMode}
                        onChange={handleChange}
                        className={`${inputClass} pl-10 pr-3.5 py-3 font-medium dark:[color-scheme:dark]`}
                      >
                        <option value="Flexible (Online + Classroom)" className="bg-white text-[#101827] dark:bg-[#151F32] dark:text-white">
                          Flexible (Online + Classroom)
                        </option>
                        <option value="Online Live Remote" className="bg-white text-[#101827] dark:bg-[#151F32] dark:text-white">
                          Online Live Remote
                        </option>
                        <option value="On-Site (Greater Noida West)" className="bg-white text-[#101827] dark:bg-[#151F32] dark:text-white">
                          On-Site (Greater Noida West)
                        </option>
                      </select>
                    </div>

                    <div className="relative flex items-center">
                      <Link2 className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        type="text"
                        name="portfolioUrl"
                        aria-label="Resume, LinkedIn, or Portfolio Link"
                        value={form.portfolioUrl}
                        onChange={handleChange}
                        placeholder="Resume / Drive / LinkedIn Link (Optional)"
                        className={`${inputClass} pl-10 pr-3.5 py-3`}
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                    <textarea
                      name="message"
                      rows={3}
                      aria-label="Experience, Calling or Teaching Skills"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Briefly share your key skills, calling/teaching experience, and preferred batch availability..."
                      className={`${inputClass} pl-10 pr-3.5 py-3 resize-none`}
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#14B8A6] to-[#0D9488] hover:opacity-95 disabled:opacity-60 text-white font-bold text-sm shadow-md shadow-teal-500/20 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Submitting Application...' : 'Submit Career Application'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Direct Hiring Desk Sidebar */}
          <aside className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#101827] via-[#131F35] to-[#0F2A33] text-white p-6 sm:p-8 border border-slate-800 shadow-xl space-y-5">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wider text-[#14B8A6]">
                TSO Hiring Desk
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                Send Your Resume or Say Hello
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Whether you specialize in AI workflows, coding, calling &amp; admissions, digital marketing, creative media, or languages, we review every applicant carefully.
              </p>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200 pt-1">
              {[
                'Direct review by TSO Academic & Hiring Team',
                'Transparent schedule: morning, afternoon or evening',
                'Supportive small-batch labs in Greater Noida West',
              ].map((perk) => (
                <li key={perk} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#14B8A6] flex-shrink-0 mt-0.5" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-2.5 text-xs sm:text-sm text-slate-300 pt-3 border-t border-white/10">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#14B8A6] flex-shrink-0 mt-0.5" />
                <span>{TSO_CONTACT.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F97316] flex-shrink-0" />
                <a href={`mailto:${TSO_CONTACT.email}`} className="hover:text-[#14B8A6] transition-colors">
                  {TSO_CONTACT.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#14B8A6] flex-shrink-0" />
                <a href={TSO_CONTACT.telHref} className="hover:text-[#14B8A6] transition-colors">
                  {TSO_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 pt-2">
              <a
                href={`mailto:${TSO_CONTACT.email}?subject=${encodeURIComponent(`Career Application — ${form.roleTitle}`)}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email Resume / Portfolio</span>
              </a>

              <a
                href={getWhatsAppHref(`Hi TSO Team, I would like to apply for the ${form.roleTitle} role.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
