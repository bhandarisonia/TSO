import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Briefcase,
  CalendarCheck2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Compass,
  FileCheck2,
  Globe2,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Monitor,
  Palette,
  Phone,
  Send,
  ShieldCheck,
  TrendingUp,
  User,
} from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { courseImagesBySlug } from '../data/courseImages';
import { TSO_CONTACT, getWhatsAppHref } from '../data/contactInfo';
import {
  CAREER_GUIDANCE_SEO,
  CANONICAL_ORIGIN,
  buildBreadcrumbSchema,
} from '../data/seoData';
import { WhatsAppIcon } from '../components/common/FloatingContactButtons';
import { leadsApi } from '../services/api';

const stageFilters = [
  { id: 'all', label: 'All Tracks', mobileLabel: 'All' },
  { id: 'student', label: 'Students & Freshers', mobileLabel: 'Students' },
  { id: 'creative', label: 'Creative & Growth', mobileLabel: 'Creative' },
  { id: 'global', label: 'Office & Global', mobileLabel: 'Office' },
];

const careerTracks = [
  {
    id: 'ai-specialist',
    shortLabel: 'AI & Automation',
    stages: ['student', 'creative'],
    icon: Bot,
    accent: 'teal',
    field: 'AI & Automation',
    title: 'AI Productivity & Automation',
    courseTitle: 'AI Tools & Software Training',
    courseHref: '/courses/ai-tools',
    duration: '8 Weeks',
    image: courseImagesBySlug['ai-tools'],
    roles: ['AI Productivity Specialist', 'Prompt Engineer', 'Automation Assistant'],
    tools: ['ChatGPT', 'Claude', 'Gemini', 'Zapier'],
    focus: 'Structured prompting, research workflows, AI content creation, and no-code automation.',
  },
  {
    id: 'software-dev',
    shortLabel: 'Software Dev',
    stages: ['student'],
    icon: Code2,
    accent: 'navy',
    field: 'Software Engineering',
    title: 'Full-Stack Web & App Development',
    courseTitle: 'IT & Software Development',
    courseHref: '/courses/software-development',
    duration: '24 Weeks',
    image: courseImagesBySlug['software-development'],
    roles: ['Full-Stack Web Developer', 'Frontend React Developer', 'Junior Software Engineer'],
    tools: ['JavaScript', 'React', 'Node.js', 'Python'],
    focus: 'Frontend interfaces, backend APIs, databases, GitHub portfolio deployment, and mock interviews.',
  },
  {
    id: 'digital-marketing',
    shortLabel: 'Marketing',
    stages: ['student', 'creative'],
    icon: TrendingUp,
    accent: 'orange',
    field: 'Digital Growth',
    title: 'SEO, Content & Paid Acquisition',
    courseTitle: 'Digital Marketing',
    courseHref: '/courses/digital-marketing',
    duration: '12 Weeks',
    image: courseImagesBySlug['digital-marketing'],
    roles: ['Digital Marketing Executive', 'SEO Specialist', 'Paid Ads Analyst'],
    tools: ['Google Ads', 'Meta Ads', 'GA4', 'Search Console'],
    focus: 'Search optimization, multi-platform content planning, paid campaigns, and ROI analytics.',
  },
  {
    id: 'creative-studio',
    shortLabel: 'Design & Video',
    stages: ['creative'],
    icon: Palette,
    accent: 'orange',
    field: 'Visual Media',
    title: 'Brand Design, UI & Video Editing',
    courseTitle: 'Graphic Design & Video Editing',
    courseHref: '/courses/graphic-video-design',
    duration: '16 Weeks',
    image: courseImagesBySlug['graphic-video-design'],
    roles: ['Graphic Designer', 'Video Editor & Reels Creator', 'Junior UI Designer'],
    tools: ['Photoshop', 'Illustrator', 'Figma', 'Premiere Pro'],
    focus: 'Typography, brand identity systems, interactive web mockups, color grading, and showreels.',
  },
  {
    id: 'office-tech',
    shortLabel: 'Office Skills',
    stages: ['student', 'global'],
    icon: Monitor,
    accent: 'teal',
    field: 'Office & MIS Operations',
    title: 'Office Computing, Excel & Billing',
    courseTitle: 'Basic Computer Education',
    courseHref: '/courses/basic-computer',
    duration: '12 Weeks',
    image: courseImagesBySlug['basic-computer'],
    roles: ['Office Executive', 'MIS & Excel Assistant', 'Accounts & Billing Coordinator'],
    tools: ['MS Word', 'MS Excel', 'PowerPoint', 'Tally Prime'],
    focus: 'Document formatting, formulas and charts, presentation design, and Tally ledger workflows.',
  },
  {
    id: 'global-languages',
    shortLabel: 'Languages',
    stages: ['global', 'student'],
    icon: Globe2,
    accent: 'navy',
    field: 'Global Communication',
    title: 'Corporate English, French & German',
    courseTitle: 'Language Training (EN / FR / DE)',
    courseHref: '/courses/language',
    duration: '10–12 Weeks / Level',
    image: courseImagesBySlug.language,
    roles: ['Business Communicator', 'DELF A1–B2 Candidate', 'Goethe A1–B2 Candidate'],
    tools: ['Spoken English', 'French DELF', 'German Goethe', 'Mock Interviews'],
    focus: 'Interactive speaking confidence, workplace communication, and international exam readiness.',
  },
];

const accentPalette = {
  teal: {
    bar: 'from-[#14B8A6] to-[#0D9488]',
    pill: 'bg-[#14B8A6]/12 text-[#0D9488] dark:text-[#14B8A6]',
    iconBg: 'bg-gradient-to-br from-[#14B8A6] to-[#0D9488]',
    borderHover: 'hover:border-[#14B8A6]/60',
  },
  orange: {
    bar: 'from-[#F97316] to-[#EA580C]',
    pill: 'bg-[#F97316]/12 text-[#EA580C] dark:text-[#F97316]',
    iconBg: 'bg-gradient-to-br from-[#F97316] to-[#EA580C]',
    borderHover: 'hover:border-[#F97316]/60',
  },
  navy: {
    bar: 'from-[#101827] to-[#334155]',
    pill: 'bg-slate-200/80 dark:bg-slate-800 text-[#101827] dark:text-slate-200',
    iconBg: 'bg-gradient-to-br from-[#101827] to-[#1E293B]',
    borderHover: 'hover:border-slate-400 dark:hover:border-slate-500',
  },
};

const guidanceSteps = [
  {
    num: '01',
    icon: Compass,
    title: 'Assess Starting Level',
    text: 'Discuss your academic or work background and weekly schedule before picking a track.',
  },
  {
    num: '02',
    icon: BookOpen,
    title: 'Learn Through Practice',
    text: 'Work through guided exercises, downloadable revision notes, and real-world tasks.',
  },
  {
    num: '03',
    icon: FileCheck2,
    title: 'Build Portfolio Proof',
    text: 'Organize deployed apps, design reels, ad plans, or communication tasks for interviews.',
  },
  {
    num: '04',
    icon: Award,
    title: 'Try 2 Days Free Demo',
    text: 'Attend two live sessions online or in classroom before committing to enrollment.',
  },
];

const stageOptions = [
  'School / College Student',
  'Recent Graduate / Fresher',
  'Working Professional',
  'Career Switch / Business',
];

const interestOptions = [
  'Not Sure — Help Me Choose',
  'AI Tools & Software Training',
  'IT & Software Development',
  'Basic Computer Education',
  'Digital Marketing',
  'Graphic Design & Video Editing',
  'English / French / German',
];

const inputClass =
  'w-full rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all';

export default function CareerGuidancePage() {
  const guidanceSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: CAREER_GUIDANCE_SEO.title,
          description: CAREER_GUIDANCE_SEO.description,
          url: `${CANONICAL_ORIGIN}/career-guidance`,
          mainEntity: {
            '@type': 'Service',
            name: CAREER_GUIDANCE_SEO.focusKeyword,
            areaServed: ['Greater Noida West', 'Noida', 'Tech Zone 4'],
            provider: {
              '@type': 'EducationalOrganization',
              '@id': `${CANONICAL_ORIGIN}/#organization`,
              name: "Talent Shaper's Orbit",
            },
          },
        },
        buildBreadcrumbSchema(
          [
            { name: 'Home', path: '/' },
            { name: 'Career Guidance', path: '/career-guidance' },
          ],
          CANONICAL_ORIGIN
        ),
      ],
    }),
    []
  );

  useSeo({
    ...CAREER_GUIDANCE_SEO,
    structuredData: guidanceSchema,
  });

  const [heroTrackIndex, setHeroTrackIndex] = useState(0);
  const [selectedStage, setSelectedStage] = useState('all');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    stage: stageOptions[0],
    interest: interestOptions[0],
    notes: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const heroTrack = careerTracks[heroTrackIndex];
  const HeroTrackIcon = heroTrack.icon;

  const visibleTracks = useMemo(
    () =>
      selectedStage === 'all'
        ? careerTracks
        : careerTracks.filter((track) => track.stages.includes(selectedStage)),
    [selectedStage]
  );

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

    setSubmitting(true);
    setError('');
    try {
      await leadsApi.submit({
        name: form.name,
        phone: form.phone,
        stage: form.stage,
        course: form.interest,
        message: form.notes,
        source: 'career-guidance',
      });
      setSubmitted(true);
    } catch (err) {
      setError(
        err?.response?.data?.message || 'Unable to submit request right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F5F7FA] dark:bg-[#0B1221] min-h-screen transition-colors duration-300">
      {/* ── Compact Split Hero Section ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EEFDFB] via-[#F8FAFC] to-[#FFF4E8] dark:from-[#070D1A] dark:via-[#0B1221] dark:to-[#131C2E] py-6 lg:py-8 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-300">
        {/* Subtle Architectural Grid & Soft Accents */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-45 dark:opacity-15"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(148,163,184,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.2) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
              maskImage: 'radial-gradient(ellipse 85% 80% at 60% 45%, black 35%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 85% 80% at 60% 45%, black 35%, transparent 100%)',
            }}
          />
          <div
            className="absolute -top-24 -right-16 w-[440px] h-[440px] rounded-full opacity-25 dark:opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #F97316 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-24 -left-20 w-[400px] h-[400px] rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #14B8A6 0%, transparent 70%)' }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 flex flex-col items-center sm:items-start text-center sm:text-left space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border border-teal-200 dark:border-[#14B8A6]/30 bg-teal-50/90 dark:bg-[#14B8A6]/10 text-[10px] sm:text-[11px] font-bold tracking-[0.14em] sm:tracking-[0.16em] uppercase text-[#0D9488] dark:text-[#14B8A6]">
                <Compass className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F97316]" />
                <span>TSO Career &amp; Skill Guidance</span>
              </div>

              <h1 className="text-[1.45rem] sm:text-3xl xl:text-4xl font-black tracking-tight leading-[1.15] sm:leading-[1.12] text-[#101827] dark:text-white">
                Career Guidance in{' '}
                <span className="text-[#F97316]">Greater Noida West</span>
              </h1>

              <p className="hidden sm:block text-sm text-[#263244]/85 dark:text-slate-300 leading-relaxed max-w-xl">
                Compare career pathways for Greater Noida West &amp; Noida learners across AI tools, web development, digital marketing, basic computers, creative design, and spoken English, French &amp; German.
              </p>

              <div className="hidden sm:flex flex-wrap gap-2">
                {['Skill Roadmaps', 'Real Portfolio Projects', 'Honest Guidance'].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#263244] dark:text-slate-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#14B8A6]" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3 pt-0.5 sm:pt-1">
                <a
                  href="#career-counselling"
                  className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl bg-[#101827] dark:bg-[#F97316] hover:opacity-95 text-white font-bold text-[11px] sm:text-sm shadow-md transition-all"
                >
                  <span>Request Free Counselling</span>
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-[#F97316] dark:text-white group-hover:translate-x-0.5 transition-transform" />
                </a>
                <a
                  href="/courses"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl bg-white/90 dark:bg-transparent border border-[#14B8A6] sm:border-2 text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#14B8A6] hover:text-white font-bold text-[11px] sm:text-sm transition-all"
                >
                  Browse All Courses
                </a>
              </div>
            </div>

            {/* Right Column: Compact Career Path Snapshot Card */}
            <div className="lg:col-span-6">
              <div className="max-w-[430px] mx-auto rounded-2xl overflow-hidden bg-white dark:bg-[#151F32] border border-slate-200/90 dark:border-slate-700/80 shadow-[0_18px_45px_-15px_rgba(16,24,39,0.16)] dark:shadow-[0_18px_45px_-15px_rgba(0,0,0,0.6)]">
                {/* Compact Photo Header */}
                <div className="relative h-28 sm:h-40 w-full overflow-hidden bg-slate-900">
                  <img
                    key={heroTrack.id}
                    src={heroTrack.image}
                    alt={`${heroTrack.title} — ${CAREER_GUIDANCE_SEO.focusKeyword}`}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover animate-fade-up"
                  />
                </div>

                {/* Pathway Info + Switcher */}
                <div className="p-3 sm:p-4 space-y-2.5 sm:space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#14B8A6]/12 text-[#14B8A6] flex items-center justify-center flex-shrink-0">
                        <HeroTrackIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
                          {heroTrack.field} • {heroTrack.duration}
                        </p>
                        <h2 className="text-sm sm:text-lg font-extrabold text-[#101827] dark:text-white leading-snug">
                          {heroTrack.title}
                        </h2>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setHeroTrackIndex(
                            (prev) => (prev - 1 + careerTracks.length) % careerTracks.length
                          )
                        }
                        aria-label="Previous career pathway"
                        className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-[#101827] dark:hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setHeroTrackIndex((prev) => (prev + 1) % careerTracks.length)
                        }
                        aria-label="Next career pathway"
                        className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-[#101827] dark:hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Target Roles Row */}
                  <div className="hidden sm:flex flex-wrap gap-1.5">
                    {heroTrack.roles.map((role) => (
                      <span
                        key={role}
                        className="px-2.5 py-1 rounded-lg bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200/80 dark:border-slate-700 text-[11px] font-semibold text-[#263244] dark:text-slate-200"
                      >
                        {role}
                      </span>
                    ))}
                  </div>

                  {/* Track Switcher Tabs + Explore Link */}
                  <div className="pt-2.5 sm:pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <div className="flex flex-nowrap sm:flex-wrap items-center gap-1 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden min-w-0">
                      {careerTracks.map((t, idx) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setHeroTrackIndex(idx)}
                          className={`px-2 py-1 rounded-md text-[10px] sm:text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer flex-shrink-0 ${
                            idx === heroTrackIndex
                              ? 'bg-[#101827] dark:bg-[#14B8A6] text-white'
                              : 'text-slate-500 dark:text-slate-400 hover:text-[#101827] dark:hover:text-white'
                          }`}
                        >
                          {t.shortLabel}
                        </button>
                      ))}
                    </div>

                    <a
                      href={heroTrack.courseHref}
                      className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-extrabold text-[#F97316] hover:text-[#EA580C] whitespace-nowrap flex-shrink-0"
                    >
                      <span>View</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Career Pathways Explorer ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 lg:py-12 space-y-5 sm:space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-black tracking-widest uppercase text-[#14B8A6]">
              <Briefcase className="w-4 h-4 text-[#F97316]" />
              <span>Career Roadmaps</span>
            </div>
            <h2 className="mt-1.5 text-xl sm:text-3xl font-black tracking-tight text-[#101827] dark:text-white">
              Explore Career Pathways by Stage
            </h2>
          </div>

          <div
            className="flex flex-nowrap sm:flex-wrap items-center justify-between sm:justify-start gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-800 w-full sm:w-auto self-center lg:self-auto overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Career stages"
          >
            {stageFilters.map((tab) => {
              const active = selectedStage === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedStage(tab.id)}
                  className={`flex-1 sm:flex-initial text-center px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#101827] dark:bg-[#14B8A6] text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-[#101827] dark:hover:text-white'
                  }`}
                >
                  <span className="sm:hidden">{tab.mobileLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleTracks.map((track) => {
            const Icon = track.icon;
            const style = accentPalette[track.accent];
            return (
              <article
                key={track.id}
                className={`group flex flex-col rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 ${style.borderHover} shadow-sm hover:shadow-xl transition-all duration-200 overflow-hidden`}
              >
                <div className={`h-1 w-full bg-gradient-to-r ${style.bar}`} />

                <a
                  href={track.courseHref}
                  className="relative block h-36 w-full overflow-hidden bg-slate-900"
                >
                  <img
                    src={track.image}
                    alt={`${track.title} in Greater Noida West and Noida — Talent Shaper's Orbit`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#101827]/80 via-[#101827]/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className={`absolute bottom-3 left-5 w-10 h-10 rounded-xl ${style.iconBg} text-white flex items-center justify-center shadow-lg ring-2 ring-white/20`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 dark:bg-[#101827]/90 text-[11px] font-bold text-[#101827] dark:text-white">
                    <Clock className="w-3 h-3 text-[#14B8A6]" />
                    {track.duration}
                  </span>
                </a>

                <div className="p-5 flex-1 flex flex-col gap-3">
                  <div>
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider ${style.pill}`}
                    >
                      {track.field}
                    </span>
                    <h3 className="mt-2 text-lg font-extrabold text-[#101827] dark:text-white leading-snug">
                      {track.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {track.focus}
                    </p>
                  </div>

                  <div className="space-y-1">
                    {track.roles.map((role) => (
                      <div
                        key={role}
                        className="flex items-center gap-2 text-xs font-medium text-[#263244] dark:text-slate-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#14B8A6] flex-shrink-0" />
                        <span>{role}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1 mt-auto">
                    {track.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 rounded-md bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200/80 dark:border-slate-700 text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                    <a
                      href={track.courseHref}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0D9488] dark:text-[#14B8A6] hover:text-[#F97316] transition-colors"
                    >
                      <span>{track.courseTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── How Guidance Works + Honest Note ── */}
      <section className="py-10 lg:py-12 bg-white dark:bg-[#101827] border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
              <Layers className="w-4 h-4 text-[#F97316]" />
              <span>TSO Progression Framework</span>
            </div>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#101827] dark:text-white">
              How We Guide Your Skill Growth
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {guidanceSteps.map((step) => {
              const StepIcon = step.icon;
              return (
                <div
                  key={step.num}
                  className="p-5 rounded-2xl bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-800 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#0B1221] border border-slate-200/80 dark:border-slate-700 text-[#14B8A6] flex items-center justify-center">
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-black text-slate-300 dark:text-slate-600">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#101827] dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-[#14B8A6] flex-shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong className="text-[#101827] dark:text-white">A note from TSO:</strong>{' '}
              Career guidance at Talent Shaper&apos;s Orbit focuses on practical skill development, portfolio projects, interview preparation, and informed career choices. We do not make placement or job guarantees. You can also explore free tutorials in our{' '}
              <a href="/resources" className="font-semibold text-[#14B8A6] hover:underline">
                Knowledge Hub
              </a>{' '}
              or{' '}
              <a href="/contact" className="font-semibold text-[#F97316] hover:underline">
                contact admissions
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* ── 1-on-1 Counselling & 2-Day Free Demo Request ── */}
      <section
        id="career-counselling"
        className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12"
      >
        <div className="rounded-3xl bg-white dark:bg-[#151F32] border border-slate-200/90 dark:border-slate-800 shadow-[0_16px_45px_-14px_rgba(16,24,39,0.1)] dark:shadow-[0_16px_45px_-14px_rgba(0,0,0,0.5)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 bg-[#101827] text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14B8A6]/15 border border-[#14B8A6]/30 text-xs font-bold text-[#14B8A6]">
                <CalendarCheck2 className="w-3.5 h-3.5" />
                <span>Free Academic Counselling</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                Compare Tracks &amp; Book a{' '}
                <span className="text-[#F97316]">2-Day Free Demo</span>
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Unsure where to start? Share your background and goals to receive syllabus details, batch schedules, and a 2-day demo pass.
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-300 pt-2 border-t border-slate-800">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#14B8A6] flex-shrink-0 mt-0.5" />
                <span>{TSO_CONTACT.address} (Online &amp; Classroom)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F97316] flex-shrink-0" />
                <a
                  href={TSO_CONTACT.telHref}
                  className="hover:text-[#F97316] transition-colors"
                >
                  {TSO_CONTACT.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <WhatsAppIcon className="w-4 h-4 text-[#22C55E] flex-shrink-0" />
                <a
                  href={getWhatsAppHref('Hello TSO, I would like to book a 1-on-1 career counselling session.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#22C55E] transition-colors"
                >
                  WhatsApp: {TSO_CONTACT.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#14B8A6] flex-shrink-0" />
                <a
                  href={`mailto:${TSO_CONTACT.email}`}
                  className="hover:text-[#14B8A6] transition-colors"
                >
                  {TSO_CONTACT.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            {submitted ? (
              <div className="py-6 text-center max-w-md mx-auto space-y-4 animate-fade-up">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-[#14B8A6]/15 border border-teal-200 dark:border-[#14B8A6]/30 text-[#14B8A6] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-[#101827] dark:text-white">
                  Counselling Request Received
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Thank you, <strong>{form.name}</strong>! We received your request for{' '}
                  <span className="font-semibold text-[#F97316]">{form.interest}</span> ({form.stage}) and will reach out on{' '}
                  <strong>{form.phone}</strong>.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <a
                    href={getWhatsAppHref(
                      `Hi TSO, I am ${form.name}. I requested career counselling for ${form.interest} (${form.stage}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-bold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setForm({
                        name: '',
                        phone: '',
                        stage: stageOptions[0],
                        interest: interestOptions[0],
                        notes: '',
                      });
                      setError('');
                      setSubmitted(false);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#101827] dark:bg-[#14B8A6] text-white text-xs font-bold cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="relative flex items-center">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                    <input
                      name="name"
                      type="text"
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
                      name="phone"
                      type="tel"
                      required
                      aria-label="Phone or WhatsApp"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone / WhatsApp *"
                      className={`${inputClass} pl-10 pr-3.5 py-3`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="relative flex items-center">
                    <Briefcase className="w-4 h-4 text-[#14B8A6] absolute left-3.5 pointer-events-none" />
                    <select
                      name="stage"
                      aria-label="Current Stage"
                      value={form.stage}
                      onChange={handleChange}
                      className={`${inputClass} pl-10 pr-3.5 py-3 font-medium`}
                    >
                      {stageOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="relative flex items-center">
                    <BookOpen className="w-4 h-4 text-[#F97316] absolute left-3.5 pointer-events-none" />
                    <select
                      name="interest"
                      aria-label="Preferred Area"
                      value={form.interest}
                      onChange={handleChange}
                      className={`${inputClass} pl-10 pr-3.5 py-3 font-medium`}
                    >
                      {interestOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                  <textarea
                    name="notes"
                    rows={2}
                    aria-label="Career goal or question"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Optional: Share your goals, background, or preferred batch timing..."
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
                  <span>{submitting ? 'Submitting...' : 'Request Free Counselling & Demo'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
