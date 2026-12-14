import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
  GraduationCap,
  HelpCircle,
  Laptop,
  Layers,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import { getCourseBySlug } from '../data/coursesData';
import { useCourses } from '../hooks/useCourses';
import { useSeo } from '../hooks/useSeo';
import {
  getCourseSeo,
  getCourseRelatedResources,
  CANONICAL_ORIGIN,
  buildCourseSchema,
} from '../data/seoData';
import { courseIconMap, courseThemeStyles } from './courseHelpers';
import { leadsApi } from '../services/api';

export default function CourseDetailPage({ slug }) {
  const { courses, loading } = useCourses();
  const course = courses.find((c) => c.slug === slug) || getCourseBySlug(slug);

  const seo = useMemo(() => getCourseSeo(slug, course), [slug, course]);
  const relatedResources = useMemo(
    () => getCourseRelatedResources(course?.slug),
    [course?.slug]
  );
  const courseSchema = useMemo(
    () => (course ? buildCourseSchema(course, seo, CANONICAL_ORIGIN) : null),
    [course, seo]
  );

  useSeo({
    ...seo,
    robots: course ? 'index, follow' : 'noindex, nofollow',
    structuredData: courseSchema,
  });

  const [openModules, setOpenModules] = useState([0]);
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    mode: 'Live Online',
  });
  const [submitted, setSubmitted] = useState(false);

  if (loading && !course) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#F5F7FA] dark:bg-[#0B1221] px-4 py-16">
        <div className="w-8 h-8 rounded-full border-2 border-[#14B8A6] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#F5F7FA] dark:bg-[#0B1221] px-4 py-16">
        <div className="max-w-md w-full bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200 dark:border-slate-700/80 p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-[#14B8A6]/15 text-[#14B8A6] flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#101827] dark:text-white">
            Course Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            We couldn&apos;t find the course you&apos;re looking for. Browse our full catalog to explore all available programs.
          </p>
          <a
            href="/courses"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white text-sm font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Courses</span>
          </a>
        </div>
      </div>
    );
  }

  const Icon = courseIconMap[course.icon] || Code2;
  const style = courseThemeStyles[course.theme] || courseThemeStyles.teal;
  const highlights = Array.isArray(course.highlights) ? course.highlights : [];
  const tools = Array.isArray(course.tools) ? course.tools : [];
  const curriculum = Array.isArray(course.curriculum) ? course.curriculum : [];
  const whoIsThisFor = Array.isArray(course.whoIsThisFor) ? course.whoIsThisFor : [];
  const careerOutcomes = Array.isArray(course.careerOutcomes) ? course.careerOutcomes : [];
  const faqs = Array.isArray(course.faqs) ? course.faqs : [];

  const relatedCourses = courses
    .filter((c) => c.slug !== course.slug && c.slug !== 'language')
    .sort((a, b) => (a.categoryId === course.categoryId ? -1 : b.categoryId === course.categoryId ? 1 : 0))
    .slice(0, 3);

  const toggleModule = (index) => {
    setOpenModules((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    try {
      await leadsApi.submit({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        mode: formData.mode,
        course: course.title,
        source: 'course-detail',
      });
      setSubmitted(true);
    } catch {
      // Keep confirmation unobtrusive even if API fails briefly
      setSubmitted(true);
    }
  };

  return (
    <div className="bg-[#F5F7FA] dark:bg-[#0B1221] min-h-screen transition-colors duration-300">
      {/* ── Course Hero ── */}
      <section className="relative overflow-hidden bg-[#101827] text-white pt-10 pb-14 lg:pt-12 lg:pb-16 border-b border-slate-800">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 20%, #14B8A6 0%, transparent 45%), radial-gradient(circle at 85% 80%, #F97316 0%, transparent 40%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center flex-wrap gap-1.5 text-xs text-slate-400 mb-6" aria-label="Breadcrumb">
            <a href="/" className="hover:text-white transition-colors">
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5" />
            <a href="/courses" className="hover:text-white transition-colors">
              Courses
            </a>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-200 font-medium">{course.title}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl ${style.iconBg} text-white flex items-center justify-center shadow-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/15 text-[#14B8A6]">
                    {course.title}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F97316]/20 border border-[#F97316]/30 text-[#F97316]">
                    {course.tag}
                  </span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                {seo.focusKeyword}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                {course.tagline}
              </p>

              {/* Key Stats Row */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-[#14B8A6]" />
                    <span>Duration</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-white">{course.duration}</p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Layers className="w-3.5 h-3.5 text-[#14B8A6]" />
                    <span>Level</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-white">{course.level}</p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Laptop className="w-3.5 h-3.5 text-[#F97316]" />
                    <span>Format</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-white">{course.mode}</p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Award className="w-3.5 h-3.5 text-[#F97316]" />
                    <span>Certificate</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-white">Included</p>
                </div>
              </div>
            </div>

            {/* Course Hero Photo */}
            {course.image && (
              <div className="lg:w-[400px] xl:w-[440px] flex-shrink-0">
                <div className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-slate-900 aspect-[16/10]">
                  <img
                    src={course.image}
                    alt={`${seo.focusKeyword} and ${seo.secondaryKeyword || course.title} — Talent Shaper's Orbit`}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Main Content + Sticky Inquiry Sidebar ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Column (2/3) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#101827] dark:text-white">
                {seo.focusKeyword} — Overview
              </h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                {course.overview} Whether you are searching for a practical{' '}
                <strong className="font-semibold text-[#101827] dark:text-white">
                  {seo.secondaryKeyword || course.title}
                </strong>{' '}
                or attending live sessions at Tech Zone 4, Greater Noida West, you get small-batch mentorship and hands-on guidance. Need help comparing tracks? Visit{' '}
                <a href="/career-guidance" className="font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline">
                  Career Guidance
                </a>{' '}
                or browse free study materials in the{' '}
                <a href="/resources" className="font-semibold text-[#F97316] hover:underline">
                  TSO Resources Hub
                </a>
                .
              </p>
              {course.slug === 'digital-marketing' && (
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                  Looking for our dedicated Greater Noida syllabus, projects, and FAQ guide? Visit{' '}
                  <a
                    href="/digital-marketing-course-greater-noida"
                    className="font-semibold text-[#F97316] hover:underline"
                  >
                    Best Coaching Institute for Digital Marketing in Greater Noida
                  </a>
                  .
                </p>
              )}

              {/* What You'll Learn */}
              {highlights.length > 0 && (
                <>
                  <h3 className="mt-7 text-lg font-bold text-[#101827] dark:text-white">
                    What Will You Learn in This Course?
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-3">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#14B8A6] flex-shrink-0 mt-0.5" />
                        <span className="text-sm sm:text-base text-[#263244] dark:text-slate-200">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {/* Tools Covered */}
              {tools.length > 0 && (
                <>
                  <h3 className="mt-7 text-lg font-bold text-[#101827] dark:text-white">
                    Which Tools &amp; Skills Are Covered?
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/70 dark:border-slate-700 text-xs sm:text-sm font-semibold text-[#101827] dark:text-slate-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Curriculum Accordion */}
            {curriculum.length > 0 && (
              <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#101827] dark:text-white">
                      What Is the Curriculum for {seo.secondaryKeyword || course.title}?
                    </h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Step-by-step modules with practical assignments and projects
                    </p>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#14B8A6]">
                    {curriculum.length} Modules
                  </span>
                </div>

                <div className="space-y-3">
                  {curriculum.map((mod, idx) => {
                    const isOpen = openModules.includes(idx);
                    return (
                      <div
                        key={mod.module || idx}
                        className="rounded-xl border border-slate-200 dark:border-slate-700/80 overflow-hidden bg-slate-50/50 dark:bg-[#0F172A]/60"
                      >
                        <h3 className="m-0">
                          <button
                            type="button"
                            onClick={() => toggleModule(idx)}
                            aria-expanded={isOpen}
                            className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-100/70 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
                          >
                            <div className="flex items-start sm:items-center gap-3 min-w-0">
                              <span className="px-2.5 py-1 rounded-lg bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] text-xs font-bold flex-shrink-0">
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
                                  isOpen ? 'rotate-180 text-[#14B8A6]' : ''
                                }`}
                              />
                            </div>
                          </button>
                        </h3>

                        <div
                          className={`px-5 pb-5 pt-1 border-t border-slate-200/70 dark:border-slate-700/70 bg-white dark:bg-[#151F32] ${
                            isOpen ? 'block' : 'hidden'
                          }`}
                        >
                          <ul className="mt-3 space-y-2">
                            {(mod.topics || []).map((topic) => (
                              <li
                                key={topic}
                                className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] mt-2 flex-shrink-0" />
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                          {mod.project && (
                            <div className="mt-4 inline-flex items-start gap-2 px-3 py-1.5 rounded-lg bg-orange-50 dark:bg-[#F97316]/10 border border-orange-200/70 dark:border-[#F97316]/25 text-xs font-semibold text-[#EA580C] dark:text-[#F97316] max-w-full">
                              <Sparkles className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                              <span>Hands-on Project: {mod.project}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Who Is This For & Career Outcomes */}
            {(whoIsThisFor.length > 0 || careerOutcomes.length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {whoIsThisFor.length > 0 && (
                  <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 shadow-sm">
                    <div className="flex items-center gap-2.5 mb-4">
                      <div className="p-2 rounded-lg bg-teal-50 dark:bg-[#14B8A6]/15 text-[#14B8A6]">
                        <Users className="w-5 h-5" />
                      </div>
                      <h2 className="text-lg font-extrabold text-[#101827] dark:text-white">
                        Who Should Join This Course?
                      </h2>
                    </div>
                    <ul className="space-y-3">
                      {whoIsThisFor.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#14B8A6] flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {careerOutcomes.length > 0 && (
                  <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 shadow-sm">
                    <div className="flex items-center gap-2.5 mb-4">
                      <div className="p-2 rounded-lg bg-orange-50 dark:bg-[#F97316]/15 text-[#F97316]">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <h2 className="text-lg font-extrabold text-[#101827] dark:text-white">
                        What Career Roles Can You Prepare For?
                      </h2>
                    </div>
                    <ul className="space-y-3">
                      {careerOutcomes.map((role) => (
                        <li
                          key={role}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#101827] dark:text-slate-200"
                        >
                          <GraduationCap className="w-4 h-4 text-[#F97316] flex-shrink-0 mt-0.5" />
                          <span>{role}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Instruction, Mentorship & Related Blogs */}
            <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-[#101827] dark:text-white">
                  Who Teaches {course.title} &amp; How Are Classes Delivered?
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Sessions are led by the{' '}
                  <strong className="font-semibold text-[#101827] dark:text-white">
                    {course.facultyTeam || 'TSO Academic Faculty'}
                  </strong>{' '}
                  at Talent Shaper&apos;s Orbit in <strong className="font-semibold text-[#101827] dark:text-white">Tech Zone 4, Greater Noida West</strong> and live online for Noida and remote learners. Every batch follows practical demonstrations, guided exercises, doubt clearing, and a{' '}
                  <a href="/contact" className="font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline">
                    2-day free live demo class
                  </a>{' '}
                  before enrollment. Learn more{' '}
                  <a href="/about" className="font-semibold text-[#F97316] hover:underline">
                    about our training approach
                  </a>{' '}
                  or explore{' '}
                  <a href="/careers" className="font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline">
                    teaching careers at TSO
                  </a>
                  .
                </p>
              </div>

              {relatedResources.length > 0 && (
                <div className="pt-5 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  <h3 className="text-base font-extrabold text-[#101827] dark:text-white">
                    Helpful Blogs, Tutorials &amp; Practice Guides for {course.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {relatedResources.map((res) => (
                      <a
                        key={res.href}
                        href={res.href}
                        className="group flex items-start justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-[#0F172A]/70 border border-slate-200/80 dark:border-slate-700/80 hover:border-[#14B8A6] transition-colors"
                      >
                        <div className="min-w-0">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#14B8A6]">
                            {res.typeLabel}
                          </span>
                          <p className="mt-0.5 text-xs sm:text-sm font-bold text-[#101827] dark:text-white group-hover:text-[#0D9488] dark:group-hover:text-[#14B8A6] leading-snug">
                            {res.title}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#F97316] flex-shrink-0 mt-1" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* FAQs */}
            {faqs.length > 0 && (
              <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-2.5 mb-5">
                  <HelpCircle className="w-5 h-5 text-[#14B8A6]" />
                  <h2 className="text-xl font-extrabold text-[#101827] dark:text-white">
                    Frequently Asked Questions About {course.title}
                  </h2>
                </div>
                <div className="space-y-3">
                  {faqs.map((faq, idx) => {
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
                            className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left bg-slate-50/60 dark:bg-[#0F172A]/60 hover:bg-slate-100/70 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
                          >
                            <span className="font-bold text-sm sm:text-base text-[#101827] dark:text-white">
                              {faq.q}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                                isOpen ? 'rotate-180 text-[#14B8A6]' : ''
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
              </div>
            )}
          </div>

          {/* Right Column (Sticky Inquiry Sidebar) */}
          <aside className="lg:sticky lg:top-24 space-y-6">
            <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 shadow-[0_14px_35px_rgba(16,24,39,0.08)] dark:shadow-[0_14px_35px_rgba(0,0,0,0.45)] overflow-hidden">
              <div className={`h-1.5 w-full bg-gradient-to-r ${style.bar}`} />
              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#14B8A6]">
                  Book a Free Demo Session
                </span>
                <p className="mt-1 text-xl font-extrabold text-[#101827] dark:text-white">
                  Enroll or Request Syllabus
                </p>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  Get batch timings, fee structure, and a 1-on-1 career counselling call.
                </p>

                {submitted ? (
                  <div className="mt-6 p-5 rounded-xl bg-teal-50 dark:bg-[#14B8A6]/15 border border-teal-200 dark:border-[#14B8A6]/30 text-center">
                    <CheckCircle2 className="w-8 h-8 text-[#14B8A6] mx-auto mb-2" />
                    <p className="font-bold text-sm text-[#101827] dark:text-white">
                      Request Received!
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      Thanks, {formData.name}. Our counsellor will reach out shortly with details for{' '}
                      <span className="font-semibold">{course.title}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', phone: '', email: '', mode: 'Live Online' });
                      }}
                      className="mt-4 text-xs font-bold text-[#0D9488] dark:text-[#14B8A6] hover:underline cursor-pointer"
                    >
                      Submit another inquiry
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#263244] dark:text-slate-300 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#263244] dark:text-slate-300 mb-1">
                        Preferred Learning Mode
                      </label>
                      <select
                        value={formData.mode}
                        onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
                      >
                        <option value="Live Online">Live Online</option>
                        <option value="Classroom">Classroom</option>
                        <option value="Hybrid">Hybrid</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className={`w-full mt-2 py-3 px-4 rounded-xl ${style.ctaBg} text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer`}
                    >
                      <Send className="w-4 h-4" />
                      <span>Request Free Demo &amp; Syllabus</span>
                    </button>
                  </form>
                )}

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/70 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center justify-between">
                    <span>Schedule</span>
                    <span className="font-semibold text-[#101827] dark:text-slate-200">
                      {course.batchType}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Certification</span>
                    <span className="font-semibold text-[#101827] dark:text-slate-200">
                      {course.certification}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ── Related Courses ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-extrabold text-[#101827] dark:text-white">
            Explore Related Courses
          </h2>
          <a
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#14B8A6] hover:text-[#0D9488]"
          >
            <span>All Courses</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedCourses.map((rel) => {
            const RelIcon = courseIconMap[rel.icon] || Code2;
            const relStyle = courseThemeStyles[rel.theme] || courseThemeStyles.teal;
            return (
              <a
                key={rel.slug}
                href={rel.href}
                className={`group bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 ${relStyle.hoverBorder} overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col`}
              >
                {rel.image && (
                  <div className="h-36 w-full overflow-hidden bg-slate-900">
                    <img
                      src={rel.image}
                      alt={`${rel.title} in Greater Noida West & Noida — Talent Shaper's Orbit`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-9 h-9 rounded-xl ${relStyle.iconBg} text-white flex items-center justify-center`}>
                      <RelIcon className="w-4 h-4" />
                    </div>
                    <span className={`text-xs font-bold uppercase tracking-wider ${relStyle.accentText}`}>
                      {rel.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#101827] dark:text-white group-hover:text-[#14B8A6] transition-colors">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 flex-1">
                    {rel.description}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#14B8A6]">
                    <span>View Course</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
