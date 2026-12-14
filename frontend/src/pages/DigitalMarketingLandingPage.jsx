import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Bot,
  Briefcase,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Globe2,
  HelpCircle,
  Laptop,
  Layers,
  Mail,
  MapPin,
  Megaphone,
  PenTool,
  Phone,
  Search,
  Send,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import {
  CANONICAL_ORIGIN,
  DIGITAL_MARKETING_BLOG_LINKS,
  DIGITAL_MARKETING_LANDING_FAQS,
  DIGITAL_MARKETING_LANDING_SEO,
  buildDigitalMarketingLandingSchema,
} from '../data/seoData';
import {
  TSO_CONTACT,
  buildLeadWhatsAppMessage,
  getWhatsAppHref,
} from '../data/contactInfo';
import { courseImagesBySlug } from '../data/courseImages';
import { WhatsAppIcon } from '../components/common/FloatingContactButtons';
import { leadsApi } from '../services/api';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Target,
    title: 'Small-Batch Practical Mentorship',
    text: 'Learn directly with TSO Digital Marketing faculty in interactive sessions focused on real tool workflows rather than passive slides.',
  },
  {
    icon: CalendarCheck2,
    title: '2-Day Free Live Demo Before Admission',
    text: 'Attend two live classes—at our Amrapali, Tech Zone 4 center or online—to evaluate teaching style and syllabus fit before enrolling.',
  },
  {
    icon: Sparkles,
    title: 'Portfolio Assignments & Tool Practice',
    text: 'Work on SEO site audits, content calendars, WordPress landing pages, campaign simulations, and GA4 reporting dashboards.',
  },
  {
    icon: BookOpen,
    title: 'Study Guides, Checklists & Career Prep',
    text: 'Receive downloadable PDF notes, campaign checklists, and honest interview/portfolio preparation tailored to your career goals.',
  },
];

const CORE_SYLLABUS_PILLARS = [
  {
    icon: Search,
    heading: 'Search Engine Optimization (SEO)',
    duration: '3 Weeks Focus',
    summary:
      'Build strong organic visibility on Google with structured keyword research, search intent mapping, and technical health audits.',
    points: [
      'Keyword research, competitor benchmarking, and topic clustering',
      'On-page SEO: titles, meta descriptions, H1–H3 hierarchy, internal links, and image alt text',
      'Technical SEO basics: XML sitemaps, robots.txt, canonical tags, and Core Web Vitals awareness',
      'Local SEO & Google Business Profile optimization for Greater Noida and NCR businesses',
    ],
  },
  {
    icon: Megaphone,
    heading: 'Google Ads and Meta Ads',
    duration: '3 Weeks Focus',
    summary:
      'Plan, structure, and measure paid search, display, and social advertising campaigns with disciplined budget and audience setup.',
    points: [
      'Google Search & Display campaigns: keyword match types, ad extensions, and quality score factors',
      'Meta Ads Manager: campaign objectives, custom & lookalike audiences, and creative testing',
      'Pixel setup, UTM tagging, conversion event verification, and retargeting concepts',
      'Evaluating CTR, CPC, CPL, and conversion metrics responsibly',
    ],
  },
  {
    icon: Share2,
    heading: 'Social Media Marketing',
    duration: '2 Weeks Focus',
    summary:
      'Design repeatable social media growth workflows across Instagram, LinkedIn, and YouTube tailored for brands and local businesses.',
    points: [
      'Platform positioning for Instagram, LinkedIn, Facebook, and YouTube',
      '30-day content calendars, hooks, short-form reel scripts, and carousel storytelling',
      'Visual branding basics using Canva alongside creative brief writing',
      'Community engagement, posting cadence, and insights review',
    ],
  },
  {
    icon: PenTool,
    heading: 'Content Marketing and Email Marketing',
    duration: '1.5 Weeks Focus',
    summary:
      'Write clearer landing page copy, helpful SEO articles, and automated email sequences that nurture leads without spam.',
    points: [
      'Marketing funnels (Awareness, Consideration, Conversion, Retention)',
      'Persuasive copywriting frameworks for landing pages, ads, and blogs',
      'Lead magnets, subscriber list segmentation, and Mailchimp newsletter workflows',
      'Deliverability hygiene, subject-line testing, and open/click analysis',
    ],
  },
  {
    icon: BarChart3,
    heading: 'Google Analytics and WordPress',
    duration: '1.5 Weeks Focus',
    summary:
      'Build clean campaign landing pages in WordPress and measure real website traffic and enquiry conversions using GA4.',
    points: [
      'WordPress essentials: themes, pages, blog publishing, SEO plugins, and speed basics',
      'High-converting landing page structure with clear headings, forms, and WhatsApp CTAs',
      'Google Analytics 4 (GA4) setup, traffic sources, event tracking, and goal reporting',
      'Connecting Google Search Console to spot indexing issues and ranking queries',
    ],
  },
  {
    icon: Bot,
    heading: 'AI Tools for Digital Marketing',
    duration: '1 Week + Integrated Labs',
    summary:
      'Use modern AI marketing tools like ChatGPT, Gemini, Claude, and Canva Magic Studio ethically to speed up research and creative testing.',
    points: [
      'Structured R-C-T-F prompting for audience personas, content briefs, and ad copy variants',
      'Using AI assistants to cluster keywords, outline blog articles, and draft A/B test hooks',
      'Rapid social creative prototyping in Canva Magic Studio while maintaining brand consistency',
      'Human fact-checking, editorial clarity, and avoiding thin repetitive AI spam',
    ],
  },
];

const SYLLABUS_MODULES = [
  {
    module: 'Module 01',
    title: 'Digital Marketing Strategy, Copywriting & WordPress',
    duration: '2 Weeks',
    topics: [
      'Understanding customer personas, search vs. social intent, and conversion funnels',
      'Setting up WordPress pages, blog structures, and essential on-page plugins',
      'Writing clear landing-page headlines, benefits, and enquiry CTAs',
    ],
    project: 'High-Converting Landing Page & Funnel Blueprint',
  },
  {
    module: 'Module 02',
    title: 'Search Engine Optimization (On-Page, Technical & Local SEO)',
    duration: '3 Weeks',
    topics: [
      'Keyword research and mapping primary + secondary keywords to landing pages',
      'On-page optimization, Schema fundamentals, canonical URLs, and XML sitemaps',
      'Local SEO workflows and Google Business Profile optimization for Greater Noida',
    ],
    project: 'Full Website SEO Audit & Ranking Roadmap',
  },
  {
    module: 'Module 03',
    title: 'Social Media, Content & Email Marketing',
    duration: '3 Weeks',
    topics: [
      'Instagram, LinkedIn, and YouTube organic content planning and creative hooks',
      'Canva design workflows for social posts, thumbnails, and lead magnets',
      'Email list building, automated drip sequences, and performance tracking in Mailchimp',
    ],
    project: '30-Day Multi-Platform Brand Content Calendar & Email Sequence',
  },
  {
    module: 'Module 04',
    title: 'Google Ads, Meta Ads, GA4 Analytics & AI Workflows',
    duration: '4 Weeks',
    topics: [
      'Google Ads Search & Display campaign setup, ad groups, keywords, and bidding',
      'Meta Ads Manager audience targeting, creatives, pixel concepts, and retargeting',
      'GA4 conversion reporting, UTM tracking, and AI-assisted campaign analysis',
    ],
    project: 'Live Ad Campaign Simulation & GA4 Analytics Report',
  },
];

const PRACTICAL_PROJECTS = [
  'Complete Technical & On-Page Website SEO Audit Checklist',
  'WordPress Service Landing Page & Lead Capture Funnel',
  '30-Day Multi-Channel Social Media & Content Calendar',
  'Google Search & Meta Ads Campaign Structure Simulation',
  'GA4 Conversion & UTM Traffic Measurement Dashboard',
  'AI-Assisted Ad Copy & Keyword Research Playbook',
];

const TOOLS_LIST = [
  'Google Ads',
  'Meta Ads Manager',
  'Google Analytics 4 (GA4)',
  'Google Search Console',
  'WordPress',
  'Semrush / Ubersuggest',
  'Canva & Canva Magic Studio',
  'Mailchimp',
  'ChatGPT, Gemini & Claude',
];

export default function DigitalMarketingLandingPage() {
  const heroImage = courseImagesBySlug['digital-marketing'];
  const schema = useMemo(
    () => buildDigitalMarketingLandingSchema(CANONICAL_ORIGIN, heroImage),
    [heroImage]
  );

  useSeo({
    ...DIGITAL_MARKETING_LANDING_SEO,
    image: heroImage,
    structuredData: schema,
  });

  const [openModule, setOpenModule] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    mode: 'Offline Classroom (Tech Zone 4)',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setSubmitting(true);

    const waMessage = buildLeadWhatsAppMessage({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      course: 'Digital Marketing Course in Greater Noida',
      mode: formData.mode,
      sourceLabel: 'Digital Marketing Landing Page',
    });
    window.open(getWhatsAppHref(waMessage), '_blank', 'noopener,noreferrer');

    try {
      await leadsApi.submit({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        mode: formData.mode,
        course: 'Digital Marketing',
        source: 'course-detail',
      });
    } catch {
      // WhatsApp enquiry has already opened; keep confirmation smooth
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <div className="bg-[#F5F7FA] dark:bg-[#0B1221] min-h-screen transition-colors duration-300">
      {/* ══ 1. HERO & INTRODUCTION ══ */}
      <section className="relative overflow-hidden bg-[#101827] text-white pt-9 pb-12 lg:pt-12 lg:pb-16 border-b border-slate-800">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 22%, #F97316 0%, transparent 45%), radial-gradient(circle at 86% 80%, #14B8A6 0%, transparent 42%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            className="flex items-center flex-wrap gap-1.5 text-xs text-slate-400 mb-5"
            aria-label="Breadcrumb"
          >
            <a href="/" className="hover:text-white transition-colors">
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5" />
            <a href="/courses" className="hover:text-white transition-colors">
              Courses
            </a>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-200 font-medium">
              Digital Marketing Course in Greater Noida
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F97316]/20 border border-[#F97316]/35 text-[#F97316]">
                  Amrapali, Tech Zone 4 • Greater Noida West
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/15 text-[#14B8A6]">
                  Classroom &amp; Live Online
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]">
                Best Coaching Institute for{' '}
                <span className="text-[#F97316]">Digital Marketing</span> in Greater Noida
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Join <strong className="text-white">Talent Shaper&apos;s Orbit (TSO)</strong> — a
                practical Digital Marketing Institute in Greater Noida &amp; Greater Noida West for
                SEO, Google Ads, Meta Ads, Social Media Marketing, WordPress, GA4 Analytics, and AI
                marketing tools. Start with 2 days of free live demo classes.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#dm-enquiry-form"
                  className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-orange-500/20 transition-all"
                >
                  <span>Book 2-Day Free Demo</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
                <a
                  href="#dm-syllabus"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm transition-colors"
                >
                  <span>View Full Syllabus</span>
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { icon: Clock, label: 'Duration', val: '12 Weeks', color: 'text-[#F97316]' },
                  { icon: Laptop, label: 'Mode', val: 'Offline + Online', color: 'text-[#14B8A6]' },
                  { icon: Users, label: 'Batches', val: 'Weekday & Weekend', color: 'text-[#F97316]' },
                  { icon: Award, label: 'Certificate', val: 'TSO Certified', color: 'text-[#14B8A6]' },
                ].map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="bg-white/5 border border-white/10 rounded-xl p-3"
                    >
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                        <ItemIcon className={`w-3.5 h-3.5 ${item.color}`} />
                        <span>{item.label}</span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm font-bold text-white">{item.val}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-slate-900 aspect-[16/10]">
                <img
                  src={heroImage}
                  alt="Best Coaching Institute for Digital Marketing in Greater Noida — Talent Shaper's Orbit classroom and practical training"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ MAIN TWO-COLUMN CONTENT + STICKY ADMISSIONS SIDEBAR ══ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* LEFT 2/3 MAIN CONTENT */}
          <div className="lg:col-span-2 space-y-8">
            {/* 1. Introduction to Talent Shaper's Orbit */}
            <article className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 sm:p-8 shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
                <TrendingUp className="w-4 h-4" />
                <span>About Our Training Center</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101827] dark:text-white">
                Digital Marketing Coaching in Greater Noida &amp; Greater Noida West
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Located at <strong className="text-[#101827] dark:text-white">{TSO_CONTACT.address}</strong>,{' '}
                <strong className="text-[#101827] dark:text-white">Talent Shaper&apos;s Orbit (TSO)</strong>{' '}
                is a practical skill and IT training center focused on equipping students, working
                professionals, entrepreneurs, and freelancers with real digital marketing fluency.
                Whether you are searching for reliable{' '}
                <strong className="text-[#101827] dark:text-white">
                  Digital Marketing Classes in Greater Noida
                </strong>{' '}
                or a structured{' '}
                <strong className="text-[#101827] dark:text-white">
                  Digital Marketing Training Institute in Greater Noida West
                </strong>
                , our classes prioritize hands-on execution over textbook theory.
              </p>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Alongside our core Digital Marketing course, TSO also runs dedicated programs in{' '}
                <a href="/courses/software-development" className="font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline">
                  Web Development
                </a>
                ,{' '}
                <a href="/courses/ai-tools" className="font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline">
                  AI Tools
                </a>
                ,{' '}
                <a href="/courses/basic-computer" className="font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline">
                  Computer Education
                </a>
                ,{' '}
                <a href="/courses/english-language" className="font-semibold text-[#F97316] hover:underline">
                  Spoken English
                </a>
                , French, and German—accessible from our main{' '}
                <a href="/courses" className="font-semibold text-[#F97316] hover:underline">
                  All Courses
                </a>{' '}
                catalog.
              </p>
            </article>

            {/* 2. Why Choose TSO for Digital Marketing Training? */}
            <section className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101827] dark:text-white">
                  Why Choose TSO as Your Digital Marketing Institute in Greater Noida?
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Practical learning built around real tools, transparent mentorship, and a live
                  preview before enrollment.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_CHOOSE_ITEMS.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="p-5 rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200/80 dark:border-slate-800 space-y-2"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#F97316]/15 text-[#F97316] flex items-center justify-center">
                        <ItemIcon className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-extrabold text-[#101827] dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 3–9. Digital Marketing Course Syllabus & Core Skill Pillars (Visible H2 -> H3) */}
            <section
              id="dm-syllabus"
              className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 sm:p-8 shadow-sm space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
                    12-Week Practical Curriculum
                  </span>
                  <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#101827] dark:text-white">
                    Digital Marketing Course in Greater Noida — Full Syllabus
                  </h2>
                </div>
                <span className="text-xs font-bold text-[#14B8A6] uppercase tracking-wider">
                  6 Core Pillars
                </span>
              </div>

              {/* 6 Detailed H3 Topic Breakdown Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {CORE_SYLLABUS_PILLARS.map((pillar) => {
                  const PillarIcon = pillar.icon;
                  return (
                    <div
                      key={pillar.heading}
                      className="rounded-xl border border-slate-200/85 dark:border-slate-700/80 bg-[#F5F7FA]/80 dark:bg-[#0B1221]/80 p-5 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-lg bg-[#F97316]/15 text-[#F97316] flex items-center justify-center flex-shrink-0">
                            <PillarIcon className="w-4 h-4" />
                          </div>
                          <h3 className="text-base font-extrabold text-[#101827] dark:text-white leading-snug">
                            {pillar.heading}
                          </h3>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0D9488] dark:text-[#14B8A6] whitespace-nowrap">
                          {pillar.duration}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {pillar.summary}
                      </p>

                      <ul className="space-y-1.5">
                        {pillar.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#14B8A6] flex-shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              {/* Weekly Module Accordion */}
              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
                <h3 className="text-lg font-extrabold text-[#101827] dark:text-white">
                  Module-by-Module Weekly Structure
                </h3>
                <div className="space-y-3">
                  {SYLLABUS_MODULES.map((mod, idx) => {
                    const isOpen = openModule === idx;
                    return (
                      <div
                        key={mod.module}
                        className="rounded-xl border border-slate-200 dark:border-slate-700/80 overflow-hidden bg-slate-50/50 dark:bg-[#0F172A]/60"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenModule(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-100/70 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
                        >
                          <div className="flex items-start sm:items-center gap-3 min-w-0">
                            <span className="px-2.5 py-1 rounded-lg bg-[#F97316]/15 text-[#EA580C] dark:text-[#F97316] text-xs font-bold flex-shrink-0">
                              {mod.module}
                            </span>
                            <span className="font-bold text-sm sm:text-base text-[#101827] dark:text-white leading-snug">
                              {mod.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 flex-shrink-0">
                            <span className="hidden sm:inline text-xs font-medium text-slate-500 dark:text-slate-400">
                              {mod.duration}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                                isOpen ? 'rotate-180 text-[#F97316]' : ''
                              }`}
                            />
                          </div>
                        </button>

                        <div
                          className={`px-5 pb-5 pt-2 border-t border-slate-200/70 dark:border-slate-700/70 bg-white dark:bg-[#151F32] ${
                            isOpen ? 'block' : 'hidden'
                          }`}
                        >
                          <ul className="space-y-2 mt-2">
                            {mod.topics.map((topic) => (
                              <li
                                key={topic}
                                className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] mt-2 flex-shrink-0" />
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-4 inline-flex items-start gap-2 px-3 py-1.5 rounded-lg bg-teal-50 dark:bg-[#14B8A6]/10 border border-teal-200/70 dark:border-[#14B8A6]/25 text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
                            <Sparkles className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                            <span>Assignment: {mod.project}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 10. Practical Projects & Tools Covered */}
            <section className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-[#101827] dark:text-white">
                  Practical Projects, Portfolio Assignments &amp; Tools
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Every learner builds practical marketing assets throughout the 12-week batch to
                  demonstrate real skills in job interviews or freelance pitches. We focus on honest
                  portfolio building and interview guidance rather than empty placement promises.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-base font-extrabold text-[#101827] dark:text-white mb-3">
                    Hands-On Portfolio Assignments
                  </h3>
                  <ul className="space-y-2.5">
                    {PRACTICAL_PROJECTS.map((proj) => (
                      <li
                        key={proj}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#F97316] flex-shrink-0 mt-0.5" />
                        <span>{proj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-[#101827] dark:text-white mb-3">
                    Platforms &amp; Marketing Tools Practiced
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {TOOLS_LIST.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200/80 dark:border-slate-700 text-xs font-semibold text-[#101827] dark:text-slate-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 11 & 12. Course Duration, Fees & Online / Offline Classes */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#F97316]/15 text-[#F97316] flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-extrabold text-[#101827] dark:text-white">
                  Course Duration and Fees
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  The Digital Marketing program runs for <strong className="text-[#101827] dark:text-white">12 Weeks</strong> with weekday
                  and weekend schedules tailored for college students, job seekers, and working
                  professionals.
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Because learners may opt for either offline classroom training or live online tracks,
                  request the current batch fee structure and 2-day free demo schedule directly via our
                  enquiry form or WhatsApp.
                </p>
              </div>

              <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#14B8A6]/15 text-[#14B8A6] flex items-center justify-center">
                  <Laptop className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-extrabold text-[#101827] dark:text-white">
                  Online and Offline Classroom Batches
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#14B8A6] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Offline Classes:</strong> In-person small batches at Amrapali, Tech Zone
                      4, Greater Noida West (convenient from Greater Noida, Noida Extension &amp;
                      Noida).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#14B8A6] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Live Online Classes:</strong> Interactive screen-sharing labs with
                      mentor Q&amp;A and downloadable session notes.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* 13. Location and Contact Information (Local SEO NAP) */}
            <section className="rounded-2xl bg-[#101827] text-white border border-slate-800 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14B8A6]">
                <MapPin className="w-4 h-4 text-[#F97316]" />
                <span>Greater Noida Classroom Center</span>
              </div>
              <h2 className="text-2xl font-extrabold">
                Visit Talent Shaper&apos;s Orbit in Greater Noida West
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Visit our training center for 1-on-1 syllabus counselling, or connect on phone and
                WhatsApp to schedule your 2-day free demo class for Digital Marketing Coaching in
                Greater Noida.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-sm">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Address
                  </p>
                  <p className="font-semibold text-white">{TSO_CONTACT.address}</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={TSO_CONTACT.telHref}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#F97316] hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {TSO_CONTACT.phoneDisplay}
                  </a>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Email</p>
                  <a
                    href={`mailto:${TSO_CONTACT.email}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#14B8A6] hover:underline break-all"
                  >
                    <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                    {TSO_CONTACT.email}
                  </a>
                </div>
              </div>
            </section>

            {/* Supporting Digital Marketing Guides & Internal Links */}
            <section className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-extrabold text-[#101827] dark:text-white">
                    Digital Marketing Guides &amp; Career Articles
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Explore practical resources from TSO Knowledge Hub before starting your batch.
                  </p>
                </div>
                <a
                  href="/courses/digital-marketing"
                  className="text-xs font-bold text-[#F97316] hover:underline"
                >
                  Digital Marketing Curriculum Summary &rarr;
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DIGITAL_MARKETING_BLOG_LINKS.map((guide) => (
                  <a
                    key={guide.href}
                    href={guide.href}
                    className="group flex items-start justify-between gap-3 p-4 rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200/80 dark:border-slate-800 hover:border-[#F97316]/60 transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F97316]">
                        {guide.typeLabel}
                      </span>
                      <p className="mt-0.5 text-xs sm:text-sm font-bold text-[#101827] dark:text-white group-hover:text-[#F97316] leading-snug">
                        {guide.title}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#F97316] flex-shrink-0 mt-1" />
                  </a>
                ))}
              </div>
            </section>

            {/* 14. Frequently Asked Questions */}
            <section className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2.5 mb-5">
                <HelpCircle className="w-5 h-5 text-[#F97316]" />
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#101827] dark:text-white">
                  Frequently Asked Questions — Digital Marketing Coaching in Greater Noida
                </h2>
              </div>

              <div className="space-y-3">
                {DIGITAL_MARKETING_LANDING_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-xl border border-slate-200 dark:border-slate-700/80 overflow-hidden"
                    >
                      <h3 className="m-0">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left bg-slate-50/70 dark:bg-[#0F172A]/60 hover:bg-slate-100/70 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
                        >
                          <span className="font-bold text-sm sm:text-base text-[#101827] dark:text-white">
                            {faq.q}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#F97316]' : ''
                            }`}
                          />
                        </button>
                      </h3>
                      <div
                        className={`px-5 py-4 text-sm text-slate-600 dark:text-slate-300 bg-white dark:bg-[#151F32] border-t border-slate-200/70 dark:border-slate-700/70 ${
                          isOpen ? 'block' : 'hidden'
                        }`}
                      >
                        {faq.a}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: 15. ADMISSION ENQUIRY / FREE DEMO CTA */}
          <aside id="dm-enquiry-form" className="lg:sticky lg:top-24 space-y-6">
            <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 shadow-[0_14px_35px_rgba(16,24,39,0.08)] dark:shadow-[0_14px_35px_rgba(0,0,0,0.45)] overflow-hidden">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#F97316] to-[#EA580C]" />
              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                  2-Day Free Demo &amp; Syllabus
                </span>
                <p className="mt-1 text-xl font-extrabold text-[#101827] dark:text-white">
                  Request Batch Timings &amp; Fees
                </p>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  Submit to reserve your free demo seat and connect on WhatsApp with TSO admissions.
                </p>

                {submitted ? (
                  <div className="mt-6 p-5 rounded-xl bg-teal-50 dark:bg-[#14B8A6]/15 border border-teal-200 dark:border-[#14B8A6]/30 text-center">
                    <CheckCircle2 className="w-8 h-8 text-[#14B8A6] mx-auto mb-2" />
                    <p className="font-bold text-sm text-[#101827] dark:text-white">
                      Enquiry Submitted!
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      Thanks, {formData.name}. Our Greater Noida West admissions desk will share the
                      syllabus and upcoming demo schedule shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          phone: '',
                          email: '',
                          mode: 'Offline Classroom (Tech Zone 4)',
                        });
                      }}
                      className="mt-4 text-xs font-bold text-[#F97316] hover:underline cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="mt-5 space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#263244] dark:text-slate-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#263244] dark:text-slate-300 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#263244] dark:text-slate-300 mb-1">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="example@gmail.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#263244] dark:text-slate-300 mb-1">
                        Preferred Mode
                      </label>
                      <select
                        value={formData.mode}
                        onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                      >
                        <option value="Offline Classroom (Tech Zone 4)">
                          Offline Classroom (Tech Zone 4)
                        </option>
                        <option value="Live Online">Live Online</option>
                        <option value="Both / Flexible">Both / Flexible</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:opacity-95 disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? 'Submitting...' : 'Request Free Demo & Fees'}</span>
                    </button>
                  </form>
                )}

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/70 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center justify-between">
                    <span>Center</span>
                    <span className="font-semibold text-[#101827] dark:text-slate-200 text-right">
                      Amrapali, Tech Zone 4
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Free Trial</span>
                    <span className="font-semibold text-[#14B8A6]">2-Day Live Demo Included</span>
                  </div>
                  <div className="pt-2">
                    <a
                      href={getWhatsAppHref(
                        'Hello TSO, I want fee & batch details for the Digital Marketing Course in Greater Noida.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#22C55E] hover:underline"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>Direct Helpline: {TSO_CONTACT.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Other Courses Card */}
            <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#14B8A6]">
                <Layers className="w-4 h-4" />
                <span>Explore Other Courses at TSO</span>
              </div>
              <div className="grid grid-cols-1 gap-2 text-xs font-semibold">
                <a
                  href="/courses/ai-tools"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-[#F5F7FA] dark:bg-[#0B1221] text-[#101827] dark:text-slate-200 hover:text-[#14B8A6]"
                >
                  <span>AI Tools &amp; Software Training</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/courses/software-development"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-[#F5F7FA] dark:bg-[#0B1221] text-[#101827] dark:text-slate-200 hover:text-[#14B8A6]"
                >
                  <span>IT &amp; Web Development</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/courses/english-language"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-[#F5F7FA] dark:bg-[#0B1221] text-[#101827] dark:text-slate-200 hover:text-[#F97316]"
                >
                  <span>Spoken English Classes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/courses/basic-computer"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-[#F5F7FA] dark:bg-[#0B1221] text-[#101827] dark:text-slate-200 hover:text-[#14B8A6]"
                >
                  <span>Basic Computer &amp; Excel</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
