import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Mail,
  Phone,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { leadsApi } from '../../services/api';
import { getWhatsAppHref } from '../../data/contactInfo';
import { WhatsAppIcon } from '../common/FloatingContactButtons';

const courseOptions = [
  'AI Tools & Software Training',
  'IT & Software Development',
  'Basic Computer Education',
  'Digital Marketing',
  'Graphic Design & Video Editing',
  'Language Training (EN / FR / DE)',
  'Career Guidance',
];

const learningModes = ['Online', 'Offline', 'Both'];

const demoPerks = [
  '2 Days Free Demo Class',
  'Online & Offline Classes',
  'Downloadable Lectures & Notes',
];

const inputBaseClass =
  'w-full rounded-xl bg-[#F5F7FA] dark:bg-white/[0.12] border border-slate-200 dark:border-white/25 text-sm text-[#101827] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-200/80 focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/30 transition-all';

const initialFormState = {
  name: '',
  phone: '',
  email: '',
  course: courseOptions[0],
  mode: learningModes[0],
};

export default function LeadFormSection() {
  const [form, setForm] = useState(initialFormState);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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
      await leadsApi.submit({ ...form, source: 'lead-form' });
      setSubmitted(true);
    } catch (err) {
      setError(
        err?.response?.data?.message || 'Unable to submit enquiry right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(initialFormState);
    setError('');
    setSubmitted(false);
  };

  return (
    <section
      id="lead-form"
      className="scroll-mt-24 py-6 lg:py-7 bg-[#F5F7FA] dark:bg-[#0B1221] border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl bg-white dark:bg-white/[0.08] dark:backdrop-blur-md border border-slate-200/90 dark:border-white/20 shadow-[0_16px_45px_-14px_rgba(16,24,39,0.14)] dark:shadow-[0_20px_55px_-12px_rgba(0,0,0,0.45)] overflow-hidden">
          <div
            className="h-1 w-full bg-gradient-to-r from-[#FF6B1A] via-[#14B8A6] to-[#FF6B1A]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* ── LEFT: Concise Counselling & Demo Summary ── */}
            <div className="lg:col-span-5 bg-slate-50/95 dark:bg-white/[0.05] p-4 sm:p-6 lg:p-7 flex flex-col justify-center gap-2 sm:gap-4 border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-white/15">
              <div className="inline-flex self-start items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#FF6B1A]/10 dark:bg-[#FF6B1A]/15 border border-[#FF6B1A]/25 dark:border-[#FF6B1A]/40 text-[10px] sm:text-[11px] font-extrabold tracking-wider uppercase text-[#EA580C] dark:text-[#FF8533]">
                <Sparkles className="w-3 h-3" />
                <span>Free Counselling</span>
              </div>

              <div className="space-y-1.5">
                <h2 className="text-lg sm:text-2xl font-black tracking-tight text-[#101827] dark:text-white leading-snug">
                  Get Course Details &amp;{' '}
                  <span className="text-[#FF6B1A]">2-Day Free Demo</span>
                </h2>
                <p className="hidden sm:block text-sm text-slate-600 dark:text-slate-200">
                  Receive syllabus, batch timings, and fee details for your chosen track.
                </p>
              </div>

              <ul className="hidden lg:block space-y-2 pt-1">
                {demoPerks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#101827] dark:text-slate-100"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#14B8A6] flex-shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── RIGHT: Clean 2-Column Compact Form ── */}
            <div className="lg:col-span-7 bg-white dark:bg-white/[0.03] p-4 sm:p-6 lg:p-7 flex flex-col justify-center">
              {submitted ? (
                <div className="py-4 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-up">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-[#14B8A6]/15 border border-teal-200 dark:border-[#14B8A6]/40 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-[#14B8A6]" />
                    </div>
                    <p className="text-sm text-[#101827] dark:text-slate-100">
                      Thank you, <strong>{form.name}</strong>! Your enquiry for{' '}
                      <span className="font-semibold text-[#FF6B1A]">{form.course}</span>{' '}
                      ({form.mode}) has been received.
                    </p>
                  </div>
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto">
                    <a
                      href={getWhatsAppHref(
                        `Hi TSO, I am ${form.name}. I just submitted an enquiry for ${form.course} (${form.mode} mode).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-bold whitespace-nowrap transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-[#101827] dark:bg-[#14B8A6] text-white text-xs font-bold whitespace-nowrap hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                  {/* Row 1 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                        className={`${inputBaseClass} pl-10 pr-3.5 py-3`}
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
                        className={`${inputBaseClass} pl-10 pr-3.5 py-3`}
                      />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative flex items-center">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        name="email"
                        type="email"
                        aria-label="Email Address (Optional)"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Email Address (Optional)"
                        className={`${inputBaseClass} pl-10 pr-3.5 py-3`}
                      />
                    </div>

                    <div className="relative flex items-center">
                      <BookOpen className="w-4 h-4 text-[#FF6B1A] absolute left-3.5 pointer-events-none" />
                      <select
                        name="course"
                        aria-label="Interested Course"
                        value={form.course}
                        onChange={handleChange}
                        className={`${inputBaseClass} pl-10 pr-3.5 py-3 font-medium dark:[color-scheme:dark]`}
                      >
                        {courseOptions.map((c) => (
                          <option
                            key={c}
                            value={c}
                            className="bg-white text-[#101827] dark:bg-[#151F32] dark:text-white"
                          >
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Mode Toggle + Submit CTA */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-0.5">
                    <div
                      className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#F5F7FA] dark:bg-white/[0.12] border border-slate-200 dark:border-white/25 sm:w-56 flex-shrink-0"
                      role="group"
                      aria-label="Preferred Class Mode"
                    >
                      {learningModes.map((mode) => {
                        const active = form.mode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, mode }))}
                            className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                              active
                                ? 'bg-[#101827] dark:bg-[#14B8A6] text-white shadow-xs'
                                : 'text-slate-600 dark:text-slate-200 hover:text-[#101827] dark:hover:text-white'
                            }`}
                          >
                            {mode}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#14B8A6] to-[#0D9488] hover:opacity-95 disabled:opacity-60 text-white font-bold text-sm shadow-md shadow-teal-500/20 active:scale-[0.99] transition-all duration-200 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? 'Submitting...' : 'Request Callback'}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-semibold text-rose-600 dark:text-rose-400"
                    >
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
