import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { useCourses } from '../hooks/useCourses';
import { leadsApi } from '../services/api';
import {
  CONTACT_PAGE_SEO,
  CONTACT_FAQS,
  CANONICAL_ORIGIN,
  buildContactPageSchema,
} from '../data/seoData';
import { TSO_CONTACT, TSO_SOCIALS, getWhatsAppHref } from '../data/contactInfo';
import { WhatsAppIcon } from '../components/common/FloatingContactButtons';
import { SocialIcon } from '../components/common/SocialIcons';

const topicOptions = [
  'Book 2-Day Free Demo Class',
  'Course Syllabus & Fee Structure',
  'Online vs Classroom Batch Details',
  '1-on-1 Career Counselling',
  'General Enquiry',
];

const courseOptions = [
  'AI Tools & Software Training',
  'IT & Software Development',
  'Basic Computer Education',
  'Digital Marketing',
  'Graphic Design & Video Editing',
  'English Language',
  'French Language',
  'German Language',
  'Not Sure — Need Guidance',
];

const learningModes = ['Online Live', 'Offline Classroom', 'Both / Flexible'];

const quickActionCards = [
  {
    icon: Phone,
    label: 'Call Admissions',
    value: TSO_CONTACT.phoneDisplay,
    href: TSO_CONTACT.telHref,
    sub: 'Direct helpline (Mon–Sat)',
    iconClass: 'bg-[#F97316]/12 text-[#F97316]',
  },
  {
    icon: WhatsAppIcon,
    label: 'WhatsApp Enquiry',
    value: TSO_CONTACT.phoneDisplay,
    href: getWhatsAppHref(),
    external: true,
    sub: 'Instant syllabus & demo help',
    iconClass: 'bg-[#22C55E]/15 text-[#22C55E]',
  },
];

const contactCards = [
  {
    icon: Mail,
    label: 'Email Address',
    value: TSO_CONTACT.email,
    href: `mailto:${TSO_CONTACT.email}`,
    sub: 'Course details, syllabus & admissions',
    iconClass: 'bg-[#14B8A6]/12 text-[#14B8A6]',
  },
  {
    icon: MapPin,
    label: 'Classroom Center',
    value: TSO_CONTACT.address,
    sub: 'Live Online & In-Person Labs (Includes 2-day free demo)',
    iconClass: 'bg-[#14B8A6]/12 text-[#14B8A6]',
  },
];

const inputClass =
  'w-full rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  topic: topicOptions[0],
  course: courseOptions[0],
  mode: learningModes[0],
  message: '',
};

export default function ContactPage() {
  const contactSchema = useMemo(() => buildContactPageSchema(CANONICAL_ORIGIN), []);

  useSeo({
    ...CONTACT_PAGE_SEO,
    structuredData: contactSchema,
  });

  const { courses: dynamicCourses } = useCourses();
  const [requestedCourse] = useState(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('course') || '';
  });

  const allCourseOptions = useMemo(
    () =>
      Array.from(
        new Set([
          ...(requestedCourse ? [requestedCourse] : []),
          ...dynamicCourses.filter((c) => c.slug !== 'language').map((c) => c.title),
          ...courseOptions,
        ])
      ),
    [dynamicCourses, requestedCourse]
  );

  const [form, setForm] = useState(() => ({
    ...initialForm,
    course: requestedCourse || courseOptions[0],
  }));
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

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
      setError('Please enter a valid email address or leave it blank.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await leadsApi.submit({ ...form, source: 'contact-page' });
      setSubmitted(true);
    } catch (err) {
      setError(
        err?.response?.data?.message || 'Unable to submit message right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F5F7FA] dark:bg-[#0B1221] min-h-screen transition-colors duration-300">
      {/* ── Split Hero + Interactive Contact Form ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EEFDFB] via-[#F8FAFC] to-[#FFF4E8] dark:from-[#070D1A] dark:via-[#0B1221] dark:to-[#131C2E] py-6 sm:py-10 lg:py-14 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-300">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Heading + Contact Info Cards (below form on mobile) */}
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-4 sm:space-y-6">
              <div className="space-y-3 sm:space-y-4 text-center sm:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-teal-200 dark:border-[#14B8A6]/30 bg-teal-50/90 dark:bg-[#14B8A6]/10 text-[11px] font-bold tracking-[0.16em] uppercase text-[#0D9488] dark:text-[#14B8A6]">
                  <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>Contact TSO • Greater Noida West &amp; Noida</span>
                </div>

                <h1 className="text-2xl sm:text-4xl xl:text-[2.75rem] font-black tracking-tight leading-[1.12] text-[#101827] dark:text-white">
                  Contact Our Training Institute in{' '}
                  <span className="text-[#F97316]">Greater Noida West.</span>
                </h1>

                <p className="text-xs sm:text-base text-[#263244]/85 dark:text-slate-300 leading-relaxed max-w-md mx-auto sm:mx-0">
                  Reach out to our Tech Zone 4 center near Noida for batch timings, fee details, career counselling, or a 2-day free demo class.
                </p>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {quickActionCards.map((card) => {
                    const Icon = card.icon;
                    return (
                      <a
                        key={card.label}
                        href={card.href}
                        target={card.external ? '_blank' : undefined}
                        rel={card.external ? 'noopener noreferrer' : undefined}
                        className="group flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-2 sm:gap-3 p-3 sm:p-4 rounded-2xl bg-white/95 dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-700/80 hover:border-[#14B8A6]/60 shadow-xs transition-colors"
                      >
                        <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${card.iconClass}`}>
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            {card.label}
                          </p>
                          <p className="text-xs sm:text-sm font-extrabold text-[#101827] dark:text-white group-hover:text-[#14B8A6] transition-colors mt-0.5">
                            {card.value}
                          </p>
                          <p className="hidden sm:block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {card.sub}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>

                {contactCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className="flex items-start gap-3 sm:gap-3.5 p-3 sm:p-4 rounded-2xl bg-white/95 dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-700/80 shadow-xs"
                    >
                      <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${card.iconClass}`}>
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {card.label}
                        </p>
                        {card.href ? (
                          <a
                            href={card.href}
                            className="text-xs sm:text-sm font-extrabold text-[#101827] dark:text-white hover:text-[#14B8A6] transition-colors break-all"
                          >
                            {card.value}
                          </a>
                        ) : (
                          <p className="text-xs sm:text-sm font-extrabold text-[#101827] dark:text-white">
                            {card.value}
                          </p>
                        )}
                        <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {card.sub}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-2 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 text-center sm:text-left">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F97316] flex-shrink-0" />
                <span>Mon–Sat: Morning, afternoon &amp; evening batches</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-center justify-center sm:justify-start gap-2 sm:gap-2.5 pt-0.5">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">
                  Follow Us
                </span>
                <div className="flex items-center justify-center gap-2">
                  {TSO_SOCIALS.slice(0, 3).map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-white dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-700/80 hover:border-[#14B8A6]/60 text-[11px] sm:text-xs font-bold text-[#101827] dark:text-slate-200 hover:text-[#14B8A6] transition-colors shadow-xs"
                    >
                      <SocialIcon name={social.name} className="w-3.5 h-3.5" />
                      <span>{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Contact & Demo Booking Form (first on mobile) */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="rounded-3xl bg-white dark:bg-[#151F32] border border-slate-200/90 dark:border-slate-700/80 shadow-[0_24px_60px_-15px_rgba(16,24,39,0.16)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] p-6 sm:p-8">
                {submitted ? (
                  <div className="py-10 text-center max-w-md mx-auto space-y-4 animate-fade-up">
                    <div className="w-14 h-14 rounded-2xl bg-teal-50 dark:bg-[#14B8A6]/15 border border-teal-200 dark:border-[#14B8A6]/30 text-[#14B8A6] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h2 className="text-2xl font-extrabold text-[#101827] dark:text-white">
                      Message Received!
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Thank you, <strong>{form.name}</strong>. We logged your request for{' '}
                      <span className="font-semibold text-[#F97316]">{form.course}</span> ({form.mode}) and will contact you on{' '}
                      <strong>{form.phone}</strong>.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                      <a
                        href={getWhatsAppHref(
                          `Hi TSO, I am ${form.name}. I sent an enquiry regarding "${form.topic}" for ${form.course} (${form.mode}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-bold transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Continue on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setForm(initialForm);
                          setError('');
                          setSubmitted(false);
                        }}
                        className="px-6 py-2.5 rounded-xl bg-[#101827] dark:bg-[#14B8A6] text-white text-xs font-bold cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                      <div>
                        <h2 className="text-lg sm:text-xl font-extrabold text-[#101827] dark:text-white">
                          Send an Enquiry
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Get syllabus PDFs, schedules, or your 2-day free demo pass
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14B8A6]/12 text-[11px] font-bold text-[#0D9488] dark:text-[#14B8A6]">
                        <CalendarCheck2 className="w-3.5 h-3.5" />
                        <span>2-Day Demo Available</span>
                      </span>
                    </div>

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
                          aria-label="Mobile Number or WhatsApp"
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
                          name="email"
                          type="email"
                          aria-label="Email Address (Optional)"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="Email Address (Optional)"
                          className={`${inputClass} pl-10 pr-3.5 py-3`}
                        />
                      </div>

                      <div className="relative flex items-center">
                        <HelpCircle className="w-4 h-4 text-[#14B8A6] absolute left-3.5 pointer-events-none" />
                        <select
                          name="topic"
                          aria-label="Enquiry Topic"
                          value={form.topic}
                          onChange={handleChange}
                          className={`${inputClass} pl-10 pr-3.5 py-3 font-medium dark:[color-scheme:dark]`}
                        >
                          {topicOptions.map((opt) => (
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
                        <BookOpen className="w-4 h-4 text-[#F97316] absolute left-3.5 pointer-events-none" />
                        <select
                          name="course"
                          aria-label="Interested Course"
                          value={form.course}
                          onChange={handleChange}
                          className={`${inputClass} pl-10 pr-3.5 py-3 font-medium dark:[color-scheme:dark]`}
                        >
                          {allCourseOptions.map((opt) => (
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

                      <div
                        className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200 dark:border-slate-700"
                        role="group"
                        aria-label="Preferred Mode"
                      >
                        {learningModes.map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, mode: m }))}
                            className={`py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                              form.mode === m
                                ? 'bg-[#101827] dark:bg-[#14B8A6] text-white'
                                : 'text-slate-500 dark:text-slate-400 hover:text-[#101827] dark:hover:text-white'
                            }`}
                          >
                            {m.split(' ')[0]}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="relative">
                      <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                      <textarea
                        name="message"
                        rows={3}
                        aria-label="Message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Share preferred batch timing, current background, or any question..."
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
                      <span>{submitting ? 'Submitting...' : 'Submit Enquiry & Request Callback'}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Quick Admissions & Demo FAQs ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12 space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-4 text-center sm:text-left">
          <div>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
              Quick Answers
            </span>
            <h2 className="mt-1 text-lg sm:text-3xl font-black text-[#101827] dark:text-white">
              Common Admissions Questions
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4">
            <a
              href="/career-guidance"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#F97316] hover:underline"
            >
              <span>Career Guidance</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/resources"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#14B8A6] transition-colors"
            >
              <span>Resources Hub</span>
            </a>
            <a
              href="/courses"
              className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-xs sm:text-sm font-bold text-[#14B8A6] hover:text-[#F97316] transition-colors"
            >
              <span>Browse All Courses</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Mobile: compact accordion */}
        <div className="md:hidden space-y-2.5">
          {CONTACT_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-800 overflow-hidden"
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer"
                  >
                    <span className="text-xs font-extrabold text-[#101827] dark:text-white leading-snug">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#14B8A6] flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                <p
                  className={`px-4 pb-3.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-2.5 ${
                    isOpen ? 'block' : 'hidden'
                  }`}
                >
                  {item.a}
                </p>
              </div>
            );
          })}
        </div>

        {/* Tablet & Desktop: 3-column grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-5">
          {CONTACT_FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-800 p-5 space-y-2"
            >
              <h3 className="text-sm sm:text-base font-extrabold text-[#101827] dark:text-white">
                {item.q}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
