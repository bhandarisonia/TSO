import React from 'react';
import { Monitor, Bot, Palette, Globe2 } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const experiences = [
  {
    icon: Monitor, label: 'Technology Learning',
    description: 'Hands-on computer science and software development sessions with real tools.',
    accent: '#14B8A6',
    items: ['Python', 'Web Dev', 'MS Office', 'Cloud Basics'],
  },
  {
    icon: Bot, label: 'AI Tool Demos',
    description: 'Live demonstrations of leading AI platforms applied to real professional tasks.',
    accent: '#60A5FA',
    items: ['ChatGPT', 'Canva AI', 'Gemini', 'Automation'],
  },
  {
    icon: Palette, label: 'Creative & Design',
    description: 'Visual storytelling through graphic design, branding and video editing tools.',
    accent: '#F97316',
    items: ['Photoshop', 'Canva', 'Premiere', 'Figma'],
  },
  {
    icon: Globe2, label: 'Language Practice',
    description: 'Interactive English, French and German speaking and writing exercises.',
    accent: '#A78BFA',
    items: ['English', 'French', 'German', 'Speaking'],
  },
];

export default function ExperienceSection() {
  const [ref, inView] = useScrollReveal();

  return (
    <section
      id="experience"
      ref={ref}
      className={`hidden sm:block py-12 lg:py-16 bg-white dark:bg-[#101827] transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-black tracking-widest uppercase text-[#14B8A6] mb-3">
              <span className="w-8 h-0.5 bg-[#14B8A6]" /> The TSO Experience
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#101827] dark:text-white leading-[1.12]">
              Learn Something Today.{' '}
              <span className="text-[#14B8A6]">Create Something Tomorrow.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-sm lg:text-right">
            Explore a learning environment where technology, creativity and communication come together.
          </p>
        </div>

        {/* Clean 4-Column Static Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {experiences.map(({ icon: Icon, label, description, accent, items }) => (
            <div
              key={label}
              className="group relative overflow-hidden rounded-2xl bg-[#0F172A] dark:bg-[#151F32] border border-slate-800/90 dark:border-slate-700/80 hover:border-slate-600 flex flex-col cursor-default hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />

              <div className="flex flex-col flex-1 p-5 gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center border group-hover:scale-105 transition-transform duration-300"
                  style={{ borderColor: `${accent}35`, background: `${accent}1A` }}>
                  <Icon className="w-6 h-6" style={{ color: accent }} />
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-black text-white leading-tight">{label}</h3>
                  <p className="text-xs text-slate-300/85 leading-relaxed">{description}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {items.map((item) => (
                    <span key={item} className="text-[10px] font-bold px-2 py-1 rounded-lg border"
                      style={{ borderColor: `${accent}35`, color: accent, background: `${accent}14` }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-60 transition-opacity"
                style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
