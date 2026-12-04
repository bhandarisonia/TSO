import React from 'react';
import { CheckCircle2, ArrowRight, Layers, Zap, TrendingUp, Shield } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const highlights = [
  { icon: Layers,     title: 'Practical Learning',  body: 'Learn through real activities, guided exercises and practical applications.' },
  { icon: Zap,        title: 'Future-Ready Skills',  body: 'Explore skills that matter in an evolving digital and professional world.' },
  { icon: TrendingUp, title: 'Continuous Growth',    body: 'Build knowledge and develop new capabilities at every stage.' },
];

export default function AboutSection() {
  const [ref, inView] = useScrollReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`py-24 lg:py-32 bg-[#F5F7FA] dark:bg-[#0B1221] transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: Rich visual composition */}
          <div className="relative order-2 lg:order-1">
            {/* Main dark panel */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-[#0B1221] shadow-2xl">

              {/* Grid pattern overlay */}
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: 'linear-gradient(to right, #14B8A6 1px, transparent 1px), linear-gradient(to bottom, #14B8A6 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }} />

              {/* Radial glow */}
              <div className="absolute inset-0"
                style={{ background: 'radial-gradient(ellipse 60% 60% at 40% 40%, rgba(20,184,166,0.15) 0%, transparent 70%)' }} />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-8">
                <img
                  src="/tso-logo.jpg"
                  alt="Talent Shaper's Orbit"
                  className="w-36 h-auto object-contain invert hue-rotate-180 mix-blend-screen brightness-110"
                />

                <div className="w-full max-w-xs space-y-2.5">
                  {['AI & Technology', 'Digital Marketing', 'Language Training', 'Creative Design'].map((item, i) => (
                    <div key={item} className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 border border-white/10">
                      <div className="w-1.5 h-5 rounded-sm bg-[#14B8A6]" style={{ opacity: 1 - i * 0.2 }} />
                      <span className="text-xs text-slate-300 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom bar accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#14B8A6] to-transparent opacity-60" />
            </div>

            {/* Floating stats card */}
            <div className="absolute -bottom-5 -right-4 sm:-right-6 bg-white rounded-2xl shadow-2xl px-5 py-4 border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#14B8A6] flex items-center justify-center shadow-lg shadow-teal-500/30">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-black text-[#101827]">Skill-First Approach</p>
                <p className="text-xs text-slate-500 mt-0.5">Practical • Relevant • Purposeful</p>
              </div>
            </div>

            {/* Top-left accent dot */}
            <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full border-4 border-teal-200 opacity-40" />
          </div>

          {/* Right: Text */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 text-xs font-black tracking-widest uppercase text-[#14B8A6]">
              <span className="w-8 h-0.5 bg-[#14B8A6]" />
              About Talent Shaper's Orbit
            </div>

            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-[#101827] dark:text-white leading-[1.1]">
              Learning That<br />
              <span className="relative">
                Moves You
                <span className="absolute -bottom-1 left-0 w-full h-1 bg-teal-200 dark:bg-teal-500/40 rounded-full" />
              </span>
              {' '}Forward.
            </h2>

            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
              Talent Shaper's Orbit is a learning and skill development institute focused on helping learners build practical knowledge for today's digital and professional world.
            </p>

            {/* Highlights */}
            <div className="space-y-3">
              {highlights.map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="group flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-[#151F32] border border-slate-100 dark:border-slate-800 hover:border-teal-300 dark:hover:border-teal-500/40 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-[#14B8A6]/15 text-[#14B8A6] flex-shrink-0 group-hover:bg-[#14B8A6] group-hover:text-white transition-colors duration-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-[#101827] dark:text-white">{title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{body}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#101827] hover:bg-[#1e293b] text-white font-bold text-sm shadow-lg hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 group"
            >
              Discover TSO
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
