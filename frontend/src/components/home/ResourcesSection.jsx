import React from 'react';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const articles = [
  {
    id: 1, category: 'AI & Technology',
    title: 'How AI Tools Are Changing the Way We Work',
    excerpt: 'Artificial intelligence is no longer distant. Learn how modern AI tools are transforming professional tasks — from writing and design to coding and analysis.',
    href: '/resources/blogs/ai-tools-changing-work',
    readTime: '5 min read', accent: '#14B8A6',
    num: '01',
  },
  {
    id: 2, category: 'Digital Skills',
    title: 'Essential Digital Skills to Learn in 2027',
    excerpt: 'The digital landscape evolves fast. Explore the most important skills every professional should develop to stay relevant and competitive in the years ahead.',
    href: '/resources/blogs/digital-skills-2027',
    readTime: '4 min read', accent: '#60A5FA',
    num: '02',
  },
  {
    id: 3, category: 'Career Guidance',
    title: "Beginner's Guide to Starting a Career in Digital Marketing",
    excerpt: 'Digital marketing offers one of the most accessible entry points into a thriving tech-adjacent career. Discover where to start, what to learn and how to grow.',
    href: '/resources/blogs/digital-marketing-career',
    readTime: '6 min read', accent: '#F97316',
    num: '03',
  },
];

export default function ResourcesSection() {
  const [ref, inView] = useScrollReveal();

  return (
    <section
      id="resources"
      ref={ref}
      className={`py-10 lg:py-12 bg-[#F5F7FA] dark:bg-[#0B1221] transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-black tracking-widest uppercase text-[#14B8A6] mb-2.5">
              <span className="w-8 h-0.5 bg-[#14B8A6]" /> Explore and Discover
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#101827] dark:text-white leading-[1.12]">
              Knowledge That Keeps You Ahead.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-lg">
              Discover useful ideas, tutorials and insights to support your learning journey.
            </p>
          </div>
          <a
            href="/resources"
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-[#101827] dark:border-slate-600 text-[#101827] dark:text-white hover:bg-[#101827] dark:hover:bg-[#14B8A6] hover:text-white font-bold text-xs sm:text-sm transition-all duration-200 group whitespace-nowrap"
          >
            All Resources <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* Article cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {articles.map(({ id, category, title, excerpt, href, readTime, accent, num }) => (
            <a
              key={id}
              href={href}
              className="group flex flex-col rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-800 overflow-hidden hover:border-transparent hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Top visual strip */}
              <div className="relative h-32 flex items-end p-4 overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${accent}20 0%, #0B1221 100%)` }}>
                {/* Large number watermark */}
                <span className="absolute top-2 right-4 text-6xl font-black leading-none select-none pointer-events-none"
                  style={{ color: `${accent}18` }}>{num}</span>
                {/* Category badge */}
                <div className="relative z-10 flex items-center gap-2 px-3 py-1 rounded-lg border backdrop-blur-sm"
                  style={{ borderColor: `${accent}40`, background: `${accent}20` }}>
                  <Tag className="w-3 h-3" style={{ color: accent }} />
                  <span className="text-[11px] font-black uppercase tracking-wider" style={{ color: accent }}>{category}</span>
                </div>
              </div>

              {/* Card body */}
              <div className="flex flex-col flex-1 p-5 space-y-3">
                <h3 className="text-base font-black text-[#101827] dark:text-white group-hover:text-[#14B8A6] transition-colors leading-snug">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed flex-1">{excerpt}</p>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                  <span className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5" /> {readTime}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold group-hover:gap-2.5 transition-all"
                    style={{ color: accent }}>
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
