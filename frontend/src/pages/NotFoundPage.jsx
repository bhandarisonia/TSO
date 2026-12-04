import React from 'react';
import { ArrowRight, Compass, Home } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';

const quickLinks = [
  { label: 'All Courses', href: '/courses' },
  { label: 'Resources Hub', href: '/resources' },
  { label: 'Career Guidance', href: '/career-guidance' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
];

export default function NotFoundPage() {
  useSeo({
    title: "Page Not Found | Talent Shaper's Orbit",
    description: "The requested page could not be found at Talent Shaper's Orbit.",
    robots: 'noindex, nofollow',
  });

  return (
    <section className="min-h-[65vh] flex items-center justify-center bg-[#F5F7FA] dark:bg-[#0B1221] px-4 py-14 transition-colors duration-300">
      <div className="max-w-xl w-full rounded-3xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 p-8 sm:p-10 text-center space-y-6 shadow-sm">
        <div className="w-14 h-14 rounded-2xl bg-[#14B8A6]/12 text-[#14B8A6] flex items-center justify-center mx-auto">
          <Compass className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#F97316]">
            404 • Page Not Found
          </p>
          <h1 className="text-2xl sm:text-3xl font-black text-[#101827] dark:text-white">
            We Couldn&apos;t Find That Page
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            The link may have moved or been mistyped. Jump back home or open one of the main sections below.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {quickLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#101827] dark:text-slate-200 hover:border-[#14B8A6] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white text-sm font-bold transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Homepage</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
