import React, { useEffect, useState } from 'react';
import { Bot, Paintbrush, Video, Layers, Code2, ArrowRight, Sparkles, ChevronRight } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const categories = [
  { icon: Bot,       label: 'AI Assistants',    color: '#14B8A6', tools: ['ChatGPT', 'Claude', 'Gemini', 'Perplexity'] },
  { icon: Paintbrush,label: 'AI Design Tools',  color: '#A78BFA', tools: ['Canva AI', 'Adobe Firefly', 'Midjourney', 'DALL·E'] },
  { icon: Video,     label: 'AI Video Tools',   color: '#F97316', tools: ['Runway', 'Pika Labs', 'HeyGen', 'Synthesia'] },
  { icon: Layers,    label: 'AI Productivity',  color: '#FBBF24', tools: ['Notion AI', 'Otter.ai', 'Grammarly AI', 'Jasper'] },
  { icon: Code2,     label: 'AI Dev Tools',     color: '#60A5FA', tools: ['GitHub Copilot', 'Cursor', 'Tabnine', 'Codeium'] },
];

export default function AITechSection() {
  const [ref, inView] = useScrollReveal();
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeCat = categories[active];

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % categories.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      ref={ref}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`relative py-10 lg:py-14 bg-[#0B1221] text-white overflow-hidden transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Background mesh */}
      <div className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to right, #14B8A6 1px, transparent 1px), linear-gradient(to bottom, #14B8A6 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }} />
      {/* Glow blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #14B8A6, transparent)' }} />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #60A5FA, transparent)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">

          {/* Left */}
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-black tracking-widest uppercase text-[#14B8A6] mb-3">
                <Sparkles className="w-3.5 h-3.5" /> The Future Is Already Here
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-[1.12]">
                Don&apos;t Just Learn Technology.{' '}
                <span className="text-[#14B8A6]">Learn to Use It.</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed max-w-lg">
                Understand how AI-powered tools can transform the way you work, create, communicate and solve everyday problems.
              </p>
            </div>

            {/* Category tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {categories.map((cat, idx) => {
                const Icon = cat.icon;
                const isActive = active === idx;
                return (
                  <button
                    key={cat.label}
                    type="button"
                    onClick={() => setActive(idx)}
                    className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'border-transparent shadow-lg'
                        : 'border-slate-800 hover:border-slate-600 bg-transparent'
                    }`}
                    style={isActive ? {
                      background: `linear-gradient(135deg, ${cat.color}20 0%, rgba(11,18,33,0.8) 100%)`,
                      borderColor: `${cat.color}40`,
                      boxShadow: `0 4px 24px ${cat.color}20`,
                    } : {}}
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-all"
                      style={{ background: isActive ? `${cat.color}25` : 'rgba(255,255,255,0.05)' }}>
                      <Icon className="w-4 h-4" style={{ color: isActive ? cat.color : '#64748b' }} />
                    </div>
                    <span className={`font-bold text-sm transition-colors ${isActive ? 'text-white' : 'text-slate-400'}`}>{cat.label}</span>
                    <ChevronRight className={`w-4 h-4 ml-auto transition-all ${isActive ? 'text-white translate-x-0.5' : 'text-slate-700'}`} />
                  </button>
                );
              })}
            </div>

            <a href="/courses/ai-tools"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white font-bold text-sm shadow-lg shadow-teal-500/25 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 group">
              Explore AI Learning
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right: Interactive tools display */}
          <div className="relative hidden lg:block">
            <div className="relative flex items-center justify-center h-[390px]">

              {/* Outer rings */}
              <div className="absolute w-72 h-72 rounded-full border border-dashed opacity-20 animate-orbit-slow"
                style={{ borderColor: activeCat.color }} />
              <div className="absolute w-52 h-52 rounded-full border opacity-15"
                style={{ borderColor: activeCat.color }} />

              {/* Core */}
              <div className="relative w-40 h-40 rounded-3xl flex flex-col items-center justify-center gap-2.5 z-10 shadow-2xl border"
                style={{
                  background: `linear-gradient(135deg, ${activeCat.color}25 0%, #0d1a2d 100%)`,
                  borderColor: `${activeCat.color}40`,
                  boxShadow: `0 0 60px ${activeCat.color}25`,
                }}>
                <activeCat.icon className="w-12 h-12 transition-all duration-500" style={{ color: activeCat.color }} />
                <p className="text-xs font-black text-center text-slate-300 leading-tight px-3">{activeCat.label}</p>
              </div>

              {/* Orbiting tool chips */}
              {activeCat.tools.map((tool, i) => {
                const angle = (i / activeCat.tools.length) * 2 * Math.PI - Math.PI / 2;
                const r = 152;
                const x = Math.cos(angle) * r;
                const y = Math.sin(angle) * r;
                return (
                  <div
                    key={tool}
                    className="absolute flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all duration-500"
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                      borderColor: `${activeCat.color}40`,
                      background: `linear-gradient(135deg, ${activeCat.color}18, rgba(13,26,45,0.95))`,
                      color: activeCat.color,
                      boxShadow: `0 4px 16px ${activeCat.color}20`,
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: activeCat.color }} />
                    {tool}
                  </div>
                );
              })}
            </div>

            <p className="text-center text-[11px] text-slate-500 mt-2 italic">
              * Example tools for illustration. TSO is not affiliated with these platforms.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
