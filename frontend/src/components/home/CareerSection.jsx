import React from 'react';
import { ArrowRight, Compass, BookOpen, TrendingUp } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const paths = [
  {
    icon: Compass,
    title: 'Explore Career Paths',
    body: 'Understand the landscape of tech, creative and communication careers and find your direction.',
    accent: 'from-teal-500 to-teal-700',
    num: '01',
  },
  {
    icon: BookOpen,
    title: 'Build Relevant Skills',
    body: 'Identify and develop the skills most valued in your chosen industry and future-proof your profile.',
    accent: 'from-blue-500 to-blue-700',
    num: '02',
  },
  {
    icon: TrendingUp,
    title: 'Prepare for Professional Growth',
    body: 'Take purposeful steps towards your goals with informed learning choices and skill development.',
    accent: 'from-violet-500 to-violet-700',
    num: '03',
  },
];

export default function CareerSection() {
  const [ref, inView] = useScrollReveal();

  return (
    <section
      id="career-guidance"
      ref={ref}
      className={`py-10 lg:py-14 bg-white dark:bg-[#101827] transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">

          {/* Left: Text */}
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#14B8A6]">
              <span className="w-6 h-px bg-[#14B8A6]" />
              Your Next Step
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101827] dark:text-white leading-[1.15]">
              Your Skills.{' '}
              <span className="text-[#14B8A6]">Your Next Opportunity.</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
              Discover learning paths, understand the skills required in different industries and take informed steps towards your professional goals.
            </p>

            <div className="p-4 rounded-xl bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 space-y-1 text-sm text-slate-600 dark:text-slate-300">
              <p className="font-semibold text-[#101827] dark:text-white text-xs sm:text-sm">A note from TSO</p>
              <p className="leading-relaxed text-xs">
                Career guidance at TSO focuses on skill development and informed decision-making. We do not make placement or employment guarantees.
              </p>
            </div>

            <a
              href="/career-guidance"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white font-bold text-sm shadow-md shadow-teal-500/20 active:scale-[0.98] transition-all duration-200 group"
            >
              Explore Career Guidance
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Right: Path Cards */}
          <div className="space-y-4">
            {paths.map(({ icon: Icon, title, body, accent, num }) => (
              <div
                key={title}
                className="group flex gap-4 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-md bg-white dark:bg-[#151F32] transition-all duration-300"
              >
                <div className={`w-12 h-12 flex-shrink-0 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-extrabold text-[#101827] dark:text-white">{title}</h3>
                    <span className="text-2xl font-black text-slate-100 dark:text-slate-800 group-hover:text-slate-200 dark:group-hover:text-slate-700 transition-colors select-none">{num}</span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
