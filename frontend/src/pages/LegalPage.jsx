import React from 'react';
import { ArrowRight, FileText, Mail, ShieldCheck } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { TSO_CONTACT } from '../data/contactInfo';

const LEGAL_DOCS = {
  privacy: {
    path: '/privacy-policy',
    badge: 'Privacy Policy',
    title: 'How TSO Handles Your Information',
    summary:
      'Talent Shaper’s Orbit collects enquiry information solely to share course syllabi, batch timings, demo access, and academic guidance.',
    sections: [
      {
        heading: '1. Information You Share',
        body: 'When you fill out a demo booking, career counselling, or contact form, we collect your name, phone or WhatsApp number, optional email address, and selected program interest.',
      },
      {
        heading: '2. How We Use Information',
        body: 'Details submitted through website forms are used only to respond to your course enquiry, coordinate 2-day free demo classes, and provide relevant academic counselling.',
      },
      {
        heading: '3. Browser Preferences',
        body: 'We store lightweight local browser preferences (such as your Dark or Light theme selection) locally on your device without cross-site ad tracking.',
      },
      {
        heading: '4. Updating or Removing Details',
        body: `You may request updates or deletion of your enquiry information anytime by writing to ${TSO_CONTACT.email}.`,
      },
    ],
  },
  terms: {
    path: '/terms',
    badge: 'Terms & Conditions',
    title: 'Website & Program Terms',
    summary:
      'Guidelines covering course information, free Knowledge Hub materials, 2-day demo access, and transparent career guidance expectations.',
    sections: [
      {
        heading: '1. Program Information & Schedules',
        body: 'Course modules, project tracks, and batch timings listed on Talent Shaper’s Orbit are periodically updated to keep tools and curricula relevant for learners.',
      },
      {
        heading: '2. 2-Day Free Demo Sessions',
        body: 'Prospective learners may attend two live demo classes—online or in Tech Zone 4, Greater Noida West classroom labs—to review teaching quality before choosing to enroll.',
      },
      {
        heading: '3. Career Guidance Policy',
        body: 'Career guidance and interview preparation at TSO focus on practical skill building and portfolio development. We do not make placement or job guarantees.',
      },
      {
        heading: '4. Educational Content',
        body: 'Downloadable study guides, practice sheets, and Knowledge Hub tutorials are provided for personal learning and revision.',
      },
    ],
  },
};

export default function LegalPage({ docKey = 'privacy' }) {
  const doc = LEGAL_DOCS[docKey] || LEGAL_DOCS.privacy;

  useSeo({
    title: `${doc.badge} | Talent Shaper's Orbit`,
    description: doc.summary,
    keywords: `${doc.badge}, Talent Shaper's Orbit Policies, Computer Institute Greater Noida West`,
    canonicalPath: doc.path,
  });

  return (
    <div className="bg-[#F5F7FA] dark:bg-[#0B1221] min-h-screen py-10 lg:py-14 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="rounded-3xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14B8A6]/12 text-xs font-bold text-[#0D9488] dark:text-[#14B8A6]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{doc.badge}</span>
            </span>

            <div className="inline-flex items-center gap-2 text-xs font-bold">
              <a
                href="/privacy-policy"
                className={`px-3 py-1.5 rounded-lg border transition-colors ${
                  docKey === 'privacy'
                    ? 'bg-[#101827] dark:bg-[#14B8A6] text-white border-transparent'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className={`px-3 py-1.5 rounded-lg border transition-colors ${
                  docKey === 'terms'
                    ? 'bg-[#101827] dark:bg-[#14B8A6] text-white border-transparent'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                Terms
              </a>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#101827] dark:text-white">
            {doc.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {doc.summary}
          </p>
        </div>

        <div className="space-y-4">
          {doc.sections.map((section) => (
            <div
              key={section.heading}
              className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-2"
            >
              <h2 className="flex items-center gap-2 text-base font-extrabold text-[#101827] dark:text-white">
                <FileText className="w-4 h-4 text-[#14B8A6]" />
                <span>{section.heading}</span>
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-[#101827] dark:bg-[#151F32] border border-slate-800 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
          <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
            <Mail className="w-4 h-4 text-[#14B8A6] flex-shrink-0" />
            <span>
              Questions? Email{' '}
              <a href={`mailto:${TSO_CONTACT.email}`} className="underline hover:text-[#14B8A6]">
                {TSO_CONTACT.email}
              </a>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/courses"
              className="text-xs sm:text-sm font-bold text-slate-300 hover:text-[#F97316] transition-colors"
            >
              Browse Courses
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#14B8A6] hover:text-[#F97316] transition-colors"
            >
              <span>Go to Contact Page</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
