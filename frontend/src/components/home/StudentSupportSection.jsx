import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarCheck2,
  Download,
  FolderOpen,
  Laptop,
  MessageSquareHeart,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const studentOfferings = [
  {
    icon: CalendarCheck2,
    title: '2 Days Free Demo Classes',
    description:
      'Attend 2 live sessions first to evaluate our teaching pace and quality.',
    href: '#lead-form',
  },
  {
    icon: Laptop,
    title: 'Online & Offline Classes',
    description:
      'Join live interactive online coaching classes from anywhere in India or classroom labs in Tech Zone 4, Greater Noida West.',
    href: '/courses',
  },
  {
    icon: Download,
    title: 'Downloadable Lectures & Notes',
    description:
      'Get recorded lecture backups, structured study PDFs, and cheat sheets.',
    href: '/resources/skill-guides',
  },
  {
    icon: FolderOpen,
    title: 'Practice Sheets & Real Projects',
    description:
      'Build portfolio work with guided Excel sheets, briefs, and exercises.',
    href: '/resources/practice-zone',
  },
  {
    icon: BookOpen,
    title: 'Tutorials & AI Tools Directory',
    description:
      'Access step-by-step Learning Lab tutorials and curated AI platforms.',
    href: '/resources',
  },
  {
    icon: MessageSquareHeart,
    title: 'Doubt Clearing & Certificate',
    description:
      'Small-batch mentor guidance, interview prep, and completion certificate.',
    href: '#lead-form',
  },
];

export default function StudentSupportSection() {
  const [ref, inView] = useScrollReveal();

  return (
    <section
      id="student-resources"
      ref={ref}
      className={`py-8 lg:py-10 bg-[#F5F7FA] dark:bg-[#0B1221] border-y border-slate-200/80 dark:border-slate-800 transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        {/* Compact Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3.5 sm:gap-4">
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold tracking-widest uppercase text-[#14B8A6]">
              <span className="w-5 h-px bg-[#14B8A6]" />
              <span>What We Provide Every Student</span>
            </div>
            <h2 className="mt-1.5 text-xl sm:text-3xl font-extrabold tracking-tight text-[#101827] dark:text-white leading-tight">
              Structured Support &amp;{' '}
              <span className="text-[#14B8A6]">Practical Resources.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-2.5 flex-shrink-0">
            <a
              href="/resources"
              className="px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-xl bg-white dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 hover:border-[#14B8A6] text-[11px] sm:text-xs font-bold text-[#101827] dark:text-white transition-colors"
            >
              Explore Resources
            </a>
            <a
              href="#lead-form"
              className="group inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-xl bg-[#101827] dark:bg-[#14B8A6] hover:opacity-95 text-white font-bold text-[11px] sm:text-xs shadow-xs transition-all whitespace-nowrap"
            >
              <CalendarCheck2 className="w-3.5 h-3.5 text-[#F97316] dark:text-white" />
              <span>Book 2-Day Free Demo</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* All 6 Student Resources in One Compact 3x2 Horizontal-Tile Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5">
          {studentOfferings.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.title}
                href={item.href}
                className="group flex flex-col sm:flex-row items-start gap-2 sm:gap-3.5 p-3 sm:p-4 rounded-xl bg-white dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-800 hover:border-[#14B8A6]/60 hover:shadow-md transition-all duration-200"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200/80 dark:border-slate-700/80 text-[#14B8A6] group-hover:bg-[#14B8A6] group-hover:text-white group-hover:border-[#14B8A6] flex items-center justify-center flex-shrink-0 transition-colors sm:mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>

                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#101827] dark:text-white group-hover:text-[#0D9488] dark:group-hover:text-[#14B8A6] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {item.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
