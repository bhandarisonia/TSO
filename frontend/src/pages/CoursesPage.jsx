import React, { useState, useMemo } from 'react';
import {
  Search,
  Clock,
  Award,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Layers,
  Users,
  X,
} from 'lucide-react';
import { courseCategories } from '../data/coursesData';
import { useCourses } from '../hooks/useCourses';
import { useSeo } from '../hooks/useSeo';
import { COURSES_PAGE_SEO, CANONICAL_ORIGIN, buildCoursesCatalogSchema } from '../data/seoData';
import { courseIconMap, courseThemeStyles } from './courseHelpers';

export default function CoursesPage() {
  const { courses } = useCourses();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Exclude the combined '/courses/language' overview card when viewing all so individual languages shine,
  // or keep all distinct courses from the catalog.
  const catalogCourses = useMemo(
    () => courses.filter((c) => c.slug !== 'language'),
    [courses]
  );

  const catalogSchema = useMemo(
    () => buildCoursesCatalogSchema(CANONICAL_ORIGIN, catalogCourses),
    [catalogCourses]
  );

  useSeo({
    ...COURSES_PAGE_SEO,
    structuredData: catalogSchema,
  });

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return catalogCourses.filter((course) => {
      const matchesCategory =
        selectedCategory === 'all' || course.categoryId === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        course.title.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query) ||
        course.tools.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [catalogCourses, selectedCategory, searchQuery]);

  return (
    <div className="bg-[#F5F7FA] dark:bg-[#0B1221] min-h-screen transition-colors duration-300">
      {/* ── Hero Banner ── */}
      <section className="relative overflow-hidden bg-[#101827] text-white py-16 lg:py-20 border-b border-slate-800">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 25%, #14B8A6 0%, transparent 45%), radial-gradient(circle at 85% 75%, #F97316 0%, transparent 40%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#14B8A6] mb-5">
              <Layers className="w-3.5 h-3.5" />
              <span>IT &amp; Computer Training Institute • Noida &amp; Tech Zone 4</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              IT &amp; Skill Courses in{' '}
              <span className="text-[#14B8A6]">Greater Noida West</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Explore mentor-led courses in Greater Noida West &amp; Noida across{' '}
              <a href="/courses/ai-tools" className="text-[#14B8A6] hover:underline font-semibold">AI Tools</a>,{' '}
              <a href="/courses/software-development" className="text-[#14B8A6] hover:underline font-semibold">Web Development</a>,{' '}
              <a href="/digital-marketing-course-greater-noida" className="text-[#F97316] hover:underline font-semibold">Digital Marketing Coaching in Greater Noida</a>,{' '}
              <a href="/courses/basic-computer" className="text-[#14B8A6] hover:underline font-semibold">Computer Classes</a>, Creative Design, and{' '}
              <a href="/courses/english-language" className="text-[#F97316] hover:underline font-semibold">Spoken English</a>, French &amp; German.
            </p>

            {/* Quick Stats */}
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#14B8A6]" />
                <span>Hands-on Projects</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#14B8A6]" />
                <span>Small-Batch Mentorship</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#F97316]" />
                <span>Verified Certification</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Filter & Search Bar ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 relative z-10">
        <div className="bg-white dark:bg-[#151F32] rounded-2xl shadow-[0_12px_35px_rgba(16,24,39,0.08)] dark:shadow-[0_12px_35px_rgba(0,0,0,0.45)] border border-slate-200/80 dark:border-slate-700/80 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Course categories">
            {courseCategories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#101827] dark:bg-[#14B8A6] text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800/80 text-[#263244] dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses or tools (e.g. React, SEO)..."
              aria-label="Search courses"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── Courses Grid ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Showing <span className="font-bold text-[#101827] dark:text-white">{filteredCourses.length}</span>{' '}
            {filteredCourses.length === 1 ? 'course' : 'courses'}
          </p>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200 dark:border-slate-700/80 p-12 text-center">
            <p className="text-lg font-bold text-[#101827] dark:text-white">
              No matching courses found
            </p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Try clearing your search or switching to All Courses.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const Icon = courseIconMap[course.icon] || Code2;
              const style = courseThemeStyles[course.theme] || courseThemeStyles.teal;

              return (
                <article
                  key={course.slug}
                  className={`group relative flex flex-col bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 ${style.hoverBorder} shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden`}
                >
                  {/* Top Accent Bar */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${style.bar}`} />

                  {/* Course Photo Header */}
                  {course.image && (
                    <a
                      href={course.href}
                      className="relative block h-44 w-full overflow-hidden bg-slate-900"
                    >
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
                        className={`absolute bottom-3 left-5 w-11 h-11 rounded-xl ${style.iconBg} text-white flex items-center justify-center shadow-lg ring-2 ring-white/20`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`absolute top-3 right-3 inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold border bg-white/95 dark:bg-[#101827]/90 ${style.badgeBg}`}
                      >
                        {course.tag}
                      </span>
                    </a>
                  )}

                  <div className="p-6 pt-5 flex-1 flex flex-col">
                    {/* Category & Title */}
                    <span className={`text-xs font-bold uppercase tracking-wider ${style.accentText}`}>
                      {course.category}
                    </span>
                    <h2 className="mt-1.5 text-xl font-extrabold text-[#101827] dark:text-white group-hover:text-[#14B8A6] transition-colors">
                      <a href={course.href} className="focus:outline-none">
                        {course.title}
                      </a>
                    </h2>

                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                      {course.description}
                    </p>

                    {/* Tools Pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {course.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300"
                        >
                          {tool}
                        </span>
                      ))}
                      {course.tools.length > 3 && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          +{course.tools.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Duration + Actions */}
                    {course.duration && (
                      <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <Clock className="w-3.5 h-3.5 text-[#14B8A6]" />
                        <span>{course.duration}</span>
                      </div>
                    )}

                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between gap-3">
                      <a
                        href={course.href}
                        className={`inline-flex items-center gap-1.5 text-sm font-bold ${style.accentText} group-hover:translate-x-0.5 transition-transform`}
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>

                      <a
                        href={`/contact?course=${encodeURIComponent(course.title)}`}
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
        )}
      </section>

      {/* ── Learning Experience & Internal Links Strip ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#14B8A6]">
                Why Study at TSO Greater Noida West
              </span>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#101827] dark:text-white">
                How Our Skill &amp; Career Courses Help You Grow
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <a href="/about" className="text-[#14B8A6] hover:underline">
                About TSO
              </a>
              <a href="/resources" className="text-[#F97316] hover:underline">
                Free Resources Hub
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200/70 dark:border-slate-800 p-5 space-y-2">
              <h3 className="text-base font-extrabold text-[#101827] dark:text-white">
                Practical Tool &amp; Project Labs
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Practice real workflows in AI tools, coding, Excel, SEO, graphic design, and spoken communication with mentor feedback.
              </p>
            </div>
            <div className="rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200/70 dark:border-slate-800 p-5 space-y-2">
              <h3 className="text-base font-extrabold text-[#101827] dark:text-white">
                2-Day Free Demo Before Enrolling
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Attend two live online or Tech Zone 4 classroom sessions first, or{' '}
                <a href="/career-guidance" className="font-bold text-[#14B8A6] hover:underline">
                  explore career guidance
                </a>{' '}
                to compare programs.
              </p>
            </div>
            <div className="rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200/70 dark:border-slate-800 p-5 space-y-2">
              <h3 className="text-base font-extrabold text-[#101827] dark:text-white">
                Study Guides &amp; Batch Flexibility
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Review downloadable notes from our{' '}
                <a href="/resources/skill-guides" className="font-bold text-[#F97316] hover:underline">
                  Skill Guides library
                </a>{' '}
                across weekday and weekend morning or evening slots.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Career Counselling CTA Banner ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="relative rounded-2xl bg-gradient-to-r from-[#101827] via-[#172338] to-[#0F2A33] p-8 sm:p-10 text-white overflow-hidden border border-slate-800">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#14B8A6] mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Free Career Guidance</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Not sure which course fits your goals?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300">
                Book a free 1-on-1 counselling session with our mentors to map out the right
                learning track based on your background and career plans.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
              <a
                href="/career-guidance"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm transition-all"
              >
                <span>Compare Career Paths</span>
              </a>
              <a
                href="/#lead-form"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm shadow-lg shadow-orange-500/25 transition-all"
              >
                <span>Talk to a Counsellor</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
