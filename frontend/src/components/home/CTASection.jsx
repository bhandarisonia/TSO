import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function CTASection() {
  const [ref, inView] = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`relative py-12 lg:py-16 bg-[#0B1221] text-white border-t border-slate-800/80 overflow-hidden transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Background Decorative Glows & Subtle Grid */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-15 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F97316 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-15 blur-3xl"
          style={{ background: 'radial-gradient(circle, #14B8A6 0%, transparent 70%)' }}
        />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#14B8A6]/40 bg-[#14B8A6]/10 text-xs font-bold tracking-widest uppercase text-[#14B8A6]">
          <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
          Begin Your Learning Journey
        </div>

        <h2 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight leading-[1.15]">
          Your Next Chapter Starts With<br />
          <span className="text-[#F97316]">What You Learn Today.</span>
        </h2>

        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Take the first step towards building practical skills for tomorrow.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2">
          <a
            href="/courses"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#14B8A6] to-[#0D9488] hover:opacity-95 text-white font-bold text-sm shadow-xl shadow-teal-500/25 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
          >
            <span>Explore Courses</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#lead-form"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/25 hover:border-[#F97316] text-white hover:bg-white/5 font-bold text-sm hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
          >
            Contact TSO
          </a>
        </div>
      </div>
    </section>
  );
}
