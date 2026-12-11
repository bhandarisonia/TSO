import React, { useMemo } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  CalendarCheck2,
  Code2,
  Download,
  Globe2,
  Laptop,
  Layers,
  Mail,
  MapPin,
  Monitor,
  Palette,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import {
  ABOUT_PAGE_SEO,
  ABOUT_INSTITUTE_FAQS,
  CANONICAL_ORIGIN,
  buildAboutPageSchema,
} from '../data/seoData';
import { TSO_CONTACT, getWhatsAppHref } from '../data/contactInfo';
import { WhatsAppIcon } from '../components/common/FloatingContactButtons';

const corePillars = [
  {
    icon: Target,
    title: 'Practical First',
    description:
      'Every course revolves around hands-on tool practice, guided worksheets, and realistic project assignments rather than passive theory.',
    accent: 'text-[#14B8A6] bg-[#14B8A6]/12',
  },
  {
    icon: Layers,
    title: 'Multi-Domain Learning',
    description:
      'Combine AI workflows, software development, digital marketing, visual design, office computing, and global languages under one roof.',
    accent: 'text-[#F97316] bg-[#F97316]/12',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Guidance',
    description:
      'Experience 2 days of free live demo classes before enrolling, with honest career guidance built around real skill growth.',
    accent: 'text-[#14B8A6] bg-[#14B8A6]/12',
  },
];

const learningFeatures = [
  {
    icon: CalendarCheck2,
    title: '2 Days Free Demo Classes',
    text: 'Try live sessions first to evaluate our teaching clarity, pace, and mentor interaction.',
  },
  {
    icon: Laptop,
    title: 'Online & Classroom Batches',
    text: 'Attend live interactive online coaching batches from anywhere in India or learn in Tech Zone 4, Greater Noida West labs.',
  },
  {
    icon: Download,
    title: 'Downloadable Lectures & Notes',
    text: 'Keep lecture backups, structured study PDFs, cheat sheets, and reference files for revision.',
  },
  {
    icon: Award,
    title: 'Mentor Feedback & Certification',
    text: 'Receive small-batch doubt clearing, project reviews, and completion certification.',
  },
];

const learningAreas = [
  {
    icon: Bot,
    name: 'AI Tools & Software Training',
    meta: '8 Weeks • AI & Automation',
    href: '/courses/ai-tools',
  },
  {
    icon: Code2,
    name: 'IT & Software Development',
    meta: '24 Weeks • Full Stack',
    href: '/courses/software-development',
  },
  {
    icon: Monitor,
    name: 'Basic Computer Education',
    meta: '12 Weeks • Office & Tally',
    href: '/courses/basic-computer',
  },
  {
    icon: TrendingUp,
    name: 'Digital Marketing',
    meta: '12 Weeks • SEO & Ads',
    href: '/courses/digital-marketing',
  },
  {
    icon: Palette,
    name: 'Graphic Design & Video Editing',
    meta: '16 Weeks • Studio Track',
    href: '/courses/graphic-video-design',
  },
  {
    icon: Globe2,
    name: 'English, French & German',
    meta: '10–12 Weeks • Languages',
    href: '/courses/language',
  },
];

export default function AboutPage() {
  const aboutSchema = useMemo(() => buildAboutPageSchema(CANONICAL_ORIGIN), []);

  useSeo({
    ...ABOUT_PAGE_SEO,
    structuredData: aboutSchema,
  });

  return (
    <div className="bg-[#F5F7FA] dark:bg-[#0B1221] min-h-screen transition-colors duration-300">
      {/* ── Simple Centered About Header ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EEFDFB] via-[#F8FAFC] to-[#FFF4E8] dark:from-[#070D1A] dark:via-[#0B1221] dark:to-[#131C2E] py-10 sm:py-12 lg:py-14 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-300">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -top-24 -right-16 w-[380px] h-[380px] rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #F97316 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-24 -left-20 w-[340px] h-[340px] rounded-full opacity-15 blur-3xl"
            style={{ background: 'radial-gradient(circle, #14B8A6 0%, transparent 70%)' }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-teal-200 dark:border-[#14B8A6]/30 bg-teal-50/90 dark:bg-[#14B8A6]/10 text-[11px] font-bold tracking-[0.16em] uppercase text-[#0D9488] dark:text-[#14B8A6]">
            <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
            <span>Training Institute in Greater Noida West &amp; Noida</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12] text-[#101827] dark:text-white">
            Computer Institute in{' '}
            <span className="text-[#F97316]">Greater Noida West.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#263244]/85 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Talent Shaper&apos;s Orbit (TSO) is an IT &amp; computer training institute in Greater Noida West (Tech Zone 4) serving Greater Noida West, Noida, and online coaching students across India in{' '}
            <a href="/courses/english-language" className="font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline">Spoken English</a>,{' '}
            <a href="/courses/software-development" className="font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline">Web Development</a>,{' '}
            <a href="/courses/digital-marketing" className="font-semibold text-[#F97316] hover:underline">Digital Marketing</a>, AI Tools, and languages.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href="/courses"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#101827] dark:bg-[#F97316] hover:opacity-95 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
            >
              <span>Explore Programs</span>
              <ArrowRight className="w-4 h-4 text-[#F97316] dark:text-white group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="/career-guidance"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/90 dark:bg-transparent border border-[#14B8A6] text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#14B8A6] hover:text-white font-bold text-xs sm:text-sm transition-all"
            >
              Career Guidance
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/90 dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 text-[#101827] dark:text-white hover:border-[#F97316] font-bold text-xs sm:text-sm transition-all"
            >
              Book Free Demo
            </a>
          </div>
        </div>
      </section>

      {/* ── Core Approach (3 Pillars) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 space-y-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
            <span className="w-6 h-px bg-[#14B8A6]" />
            <span>Who We Are</span>
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-black tracking-tight text-[#101827] dark:text-white">
            Focused on Practical Knowledge Over Empty Promises
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {corePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 p-6 space-y-3 shadow-xs"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${pillar.accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#101827] dark:text-white">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── How Students Learn + What We Teach ── */}
      <section className="py-10 lg:py-12 bg-white dark:bg-[#101827] border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Student Experience */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
                Student Support
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-black text-[#101827] dark:text-white">
                How Training Works at TSO
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {learningFeatures.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-800 space-y-2"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#14B8A6]/12 text-[#14B8A6] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-extrabold text-[#101827] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: 6 Learning Tracks */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#F97316]">
                  Skill Domains
                </span>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-black text-[#101827] dark:text-white">
                  Courses at Our Training Institute in Greater Noida West
                </h2>
              </div>
              <a
                href="/courses"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#14B8A6] hover:text-[#F97316] transition-colors"
              >
                <span>All Courses</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {learningAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <a
                    key={area.name}
                    href={area.href}
                    className="group flex items-center gap-3 p-4 rounded-xl bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-800 hover:border-[#14B8A6]/60 transition-all"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white dark:bg-[#0B1221] border border-slate-200/80 dark:border-slate-700 text-[#14B8A6] group-hover:bg-[#14B8A6] group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-extrabold text-[#101827] dark:text-white group-hover:text-[#14B8A6] transition-colors truncate">
                        {area.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {area.meta}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Common Questions About TSO (AEO / GEO FAQ Section) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-12 space-y-6">
        <div className="max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
            Institute FAQs
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-black text-[#101827] dark:text-white">
            Frequently Asked Questions About Talent Shaper&apos;s Orbit
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ABOUT_INSTITUTE_FAQS.map((faq) => (
            <div
              key={faq.q}
              className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 p-5 sm:p-6 space-y-2 shadow-xs"
            >
              <h3 className="text-sm sm:text-base font-extrabold text-[#101827] dark:text-white leading-snug">
                {faq.q}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Campus & Direct Contact Card ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="rounded-3xl bg-[#101827] dark:bg-[#151F32] text-white border border-slate-800 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
              <BookOpen className="w-4 h-4 text-[#F97316]" />
              <span>Visit or Connect With TSO</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black leading-tight">
              Start With a <span className="text-[#F97316]">2-Day Free Demo Class</span>
            </h2>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300 pt-1">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#14B8A6]" />
                {TSO_CONTACT.address}
              </span>
              <a
                href={TSO_CONTACT.telHref}
                className="inline-flex items-center gap-2 hover:text-[#F97316] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F97316]" />
                {TSO_CONTACT.phoneDisplay}
              </a>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#22C55E] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#22C55E]" />
                WhatsApp Chat
              </a>
              <a
                href={`mailto:${TSO_CONTACT.email}`}
                className="inline-flex items-center gap-2 hover:text-[#14B8A6] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#14B8A6]" />
                {TSO_CONTACT.email}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <a
              href="/resources"
              className="px-5 py-3 rounded-xl border border-white/20 hover:border-[#14B8A6] text-xs sm:text-sm font-bold text-white transition-colors"
            >
              Knowledge Hub
            </a>
            <a
              href="/#lead-form"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <span>Book Demo Class</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
