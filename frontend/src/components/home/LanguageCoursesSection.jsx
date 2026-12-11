import React from 'react';
import { ArrowRight, ChevronRight, Languages } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { courseImagesBySlug } from '../../data/courseImages';

const languages = [
  {
    code: 'EN',
    title: 'Spoken English Classes in Greater Noida West',
    meta: 'English Speaking Course in Noida & Greater Noida West • 10 Weeks',
    href: '/courses/english-language',
    pill: 'bg-[#14B8A6]/12 text-[#0D9488] dark:text-[#14B8A6]',
  },
  {
    code: 'FR',
    title: 'French Classes in Greater Noida West',
    meta: 'French Language Course in Noida • DELF A1–B2 Prep',
    href: '/courses/french-language',
    pill: 'bg-[#F97316]/12 text-[#EA580C] dark:text-[#F97316]',
  },
  {
    code: 'DE',
    title: 'German Classes in Greater Noida West',
    meta: 'German Language Course in Noida • Goethe A1–B2 Prep',
    href: '/courses/german-language',
    pill: 'bg-slate-200/80 dark:bg-slate-700 text-[#101827] dark:text-slate-100',
  },
];

export default function LanguageCoursesSection() {
  const [ref, inView] = useScrollReveal();

  return (
    <section
      id="language-courses"
      ref={ref}
      className={`py-10 lg:py-12 bg-[#F5F7FA] dark:bg-[#0B1221] border-t border-slate-200/80 dark:border-slate-800 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white dark:bg-[#151F32] border border-slate-200/90 dark:border-slate-800 shadow-[0_14px_40px_-14px_rgba(16,24,39,0.08)] dark:shadow-[0_14px_40px_-14px_rgba(0,0,0,0.45)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Clean Editorial Language Photo (No overlays or top bars) */}
          <div className="lg:col-span-5 relative h-56 sm:h-72 lg:h-auto lg:min-h-[360px] overflow-hidden bg-slate-900">
            <img
              src={courseImagesBySlug['french-language']}
              alt="Spoken English classes in Greater Noida West, French classes and German language course in Noida at TSO"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right: Clean Header + Unified Hairline-Divided Language List */}
          <div className="lg:col-span-7 p-5 sm:p-8 lg:p-9 flex flex-col justify-between gap-5 sm:gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest uppercase text-[#14B8A6]">
                <Languages className="w-4 h-4 text-[#F97316]" />
                <span>Global Languages</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#101827] dark:text-white leading-tight">
                Spoken English, French &amp; German Classes in{' '}
                <span className="text-[#F97316]">Greater Noida West.</span>
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Interactive speaking practice and certification prep in Tech Zone 4, Greater Noida West and online for Noida learners.
              </p>
            </div>

            {/* Clean Unified Language List (Zero heavy top bars or clutter) */}
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1221]/60 divide-y divide-slate-200/80 dark:divide-slate-800 overflow-hidden">
              {languages.map((lang) => (
                <a
                  key={lang.code}
                  href={lang.href}
                  className="group flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 hover:bg-white dark:hover:bg-slate-800/70 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-lg text-xs font-black flex items-center justify-center flex-shrink-0 ${lang.pill}`}
                    >
                      {lang.code}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#101827] dark:text-white group-hover:text-[#F97316] transition-colors truncate">
                        {lang.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {lang.meta}
                      </p>
                    </div>
                  </div>

                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#F97316] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </a>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <a
                href="/courses/language"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#101827] dark:bg-[#14B8A6] hover:opacity-95 text-white font-bold text-xs sm:text-sm transition-all"
              >
                <span>Explore Language Programs</span>
                <ArrowRight className="w-4 h-4 text-[#F97316] dark:text-white group-hover:translate-x-0.5 transition-transform" />
              </a>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Online &amp; Classroom in Greater Noida West
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


