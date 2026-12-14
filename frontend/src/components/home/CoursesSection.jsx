import React, { useState } from 'react';
import {
  Bot,
  Code2,
  Monitor,
  TrendingUp,
  Palette,
  Languages,
  Globe2,
  BookOpen,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useCourses } from '../../hooks/useCourses';

const iconMap = {
  Bot,
  Code2,
  Monitor,
  TrendingUp,
  Palette,
  Languages,
  Globe2,
  BookOpen,
};

const filterTabs = [
  { id: 'all', label: 'All Courses', mobileLabel: 'All' },
  { id: 'tech', label: 'Technology & AI', mobileLabel: 'Tech & AI' },
  { id: 'creative', label: 'Digital & Creative', mobileLabel: 'Creative' },
  { id: 'language', label: 'Languages', mobileLabel: 'Languages' },
];

const themeStyles = {
  teal: {
    bar: 'from-[#14B8A6] to-[#0D9488]',
    iconBg: 'bg-gradient-to-br from-[#14B8A6] to-[#0D9488] shadow-teal-500/25',
    cardBg: 'from-teal-50/70 via-white to-white dark:from-teal-950/25 dark:via-[#151F32] dark:to-[#151F32]',
    category: 'text-[#0D9488] dark:text-[#14B8A6]',
    link: 'text-[#0D9488] dark:text-[#14B8A6]',
    hoverBorder: 'hover:border-[#14B8A6]/60',
  },
  orange: {
    bar: 'from-[#F97316] to-[#EA580C]',
    iconBg: 'bg-gradient-to-br from-[#F97316] to-[#EA580C] shadow-orange-500/25',
    cardBg: 'from-orange-50/70 via-white to-white dark:from-orange-950/25 dark:via-[#151F32] dark:to-[#151F32]',
    category: 'text-[#EA580C] dark:text-[#F97316]',
    link: 'text-[#EA580C] dark:text-[#F97316]',
    hoverBorder: 'hover:border-[#F97316]/60',
  },
  navy: {
    bar: 'from-[#101827] to-[#334155] dark:from-[#14B8A6] dark:to-[#60A5FA]',
    iconBg: 'bg-gradient-to-br from-[#101827] to-[#1E293B] dark:from-[#1E293B] dark:to-[#0F172A] dark:border dark:border-slate-600/70 shadow-slate-900/20',
    cardBg: 'from-slate-100/70 via-white to-white dark:from-slate-800/35 dark:via-[#151F32] dark:to-[#151F32]',
    category: 'text-[#101827] dark:text-[#14B8A6]',
    link: 'text-[#101827] dark:text-[#14B8A6]',
    hoverBorder: 'hover:border-slate-400 dark:hover:border-[#14B8A6]/60',
  },
};

export default function CoursesSection() {
  const [ref, inView] = useScrollReveal();
  const [activeTab, setActiveTab] = useState('all');
  const { courses: dynamicCourses } = useCourses();

  const sourceCourses = dynamicCourses
    .filter((c) => c.slug !== 'language')
    .map((c, idx) => ({
      id: c._id || c.slug || idx,
      group: c.categoryId || 'tech',
      icon: iconMap[c.icon] || Code2,
      category: c.category,
      title: c.title,
      description: c.description,
      href: c.href,
      image: c.image,
      theme: c.theme || 'teal',
    }));

  const visibleCourses =
    activeTab === 'all'
      ? sourceCourses
      : sourceCourses.filter((c) => c.group === activeTab);

  return (
    <section
      id="courses"
      ref={ref}
      className={`py-7 sm:py-10 lg:py-12 bg-white dark:bg-[#101827] transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-8">
        {/* Header + Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 sm:gap-5">
          <div className="max-w-xl space-y-1.5 sm:space-y-2 flex flex-col items-center sm:items-start text-center sm:text-left mx-auto sm:mx-0">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-black tracking-widest uppercase text-[#14B8A6]">
              <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F97316]" />
              IT Training Institute in Greater Noida West
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#101827] dark:text-white leading-[1.12]">
              IT, Computer &amp; Language Courses in{' '}
              <span className="text-[#F97316]">Greater Noida West &amp; Noida.</span>
            </h2>
            <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300">
              Practical <a href="/about" className="font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline">computer institute in Greater Noida West</a> offering classroom &amp; online courses for Noida and Noida Extension learners, including <a href="/digital-marketing-course-greater-noida" className="font-semibold text-[#F97316] hover:underline">Digital Marketing Coaching in Greater Noida</a>.
            </p>
          </div>

          <div className="flex flex-nowrap sm:flex-wrap items-center justify-between sm:justify-start gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200/80 dark:border-slate-800 w-full sm:w-auto self-center lg:self-auto overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {filterTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 sm:flex-initial text-center px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#101827] dark:bg-[#14B8A6] text-white shadow-sm'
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

        {/* Full Static 3x2 Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCourses.map((course) => {
            const Icon = course.icon;
            const s = themeStyles[course.theme];
            const joinHref = `/contact?course=${encodeURIComponent(course.title)}`;
            return (
              <article
                key={course.id}
                className={`group relative flex flex-col rounded-2xl bg-gradient-to-br ${s.cardBg} border border-slate-200/80 dark:border-slate-800 ${s.hoverBorder} hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden`}
              >
                <div className={`relative z-20 h-1 w-full bg-gradient-to-r ${s.bar}`} />

                <a href={course.href} className="relative block h-44 w-full overflow-hidden bg-slate-900">
                  <img
                    src={course.image}
                    alt={`${course.title} in Greater Noida West and Noida — Talent Shaper's Orbit`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#101827]/75 via-[#101827]/15 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className={`absolute bottom-3 left-5 w-10 h-10 rounded-xl ${s.iconBg} shadow-lg flex items-center justify-center ring-2 ring-white/20 group-hover:scale-105 transition-transform duration-300`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </a>

                <div className="p-5 flex-1 flex flex-col">
                  <span className={`text-[11px] font-bold uppercase tracking-wider mb-1 ${s.category}`}>
                    {course.category}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#101827] dark:text-white mb-2 leading-snug">
                    <a href={course.href} className="hover:text-[#F97316] transition-colors">
                      {course.title}
                    </a>
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1 mb-4">
                    {course.description}
                  </p>

                  <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
                    <a
                      href={course.href}
                      className={`inline-flex items-center gap-1.5 text-xs font-bold ${s.link} hover:opacity-85 transition-opacity`}
                    >
                      <span>Explore Course</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>

                    <a
                      href={joinHref}
                      className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold shadow-xs transition-colors whitespace-nowrap"
                    >
                      Join Now
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center pt-1">
          <a
            href="/courses"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#101827] dark:bg-[#14B8A6] hover:opacity-95 text-white font-bold text-sm shadow-lg active:scale-[0.98] transition-all duration-200 group"
          >
            <span>Explore All Courses</span>
            <ArrowRight className="w-4 h-4 text-[#F97316] dark:text-white group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
