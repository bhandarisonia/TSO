import React from 'react';
import {
  Bot,
  Code2,
  Monitor,
  TrendingUp,
  Palette,
  Globe2,
  Languages,
  BookOpen,
  ArrowRight,
} from 'lucide-react';
import { coursesData } from './navigationData';
import { useCourses } from '../../hooks/useCourses';

const iconMap = {
  Bot,
  Code2,
  Monitor,
  TrendingUp,
  Palette,
  Globe2,
  Languages,
  BookOpen,
};

export default function CoursesMegaMenu({ isOpen, onClose, cardRef, onCardLeave }) {
  const { menuCategories } = useCourses();
  if (!isOpen) return null;

  const categories = menuCategories.length > 0 ? menuCategories : coursesData.categories;

  return (
    <div
      className="pointer-events-none absolute top-full left-0 right-0 w-full z-50"
      role="region"
      aria-label="Courses Mega Menu"
    >
      <div className="max-w-4xl mx-auto px-4 pointer-events-none">
        <div
          ref={cardRef}
          onMouseLeave={onCardLeave}
          className="pointer-events-auto pt-2"
        >
          <div className="bg-white dark:bg-[#151F32] rounded-xl shadow-[0_16px_40px_rgba(16,24,39,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-200/90 dark:border-slate-700/80 overflow-hidden">
          <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-5">
            {categories.map((category) => (
              <div key={category.title} className="space-y-2.5">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#101827] dark:text-slate-200 pb-1.5 border-b border-slate-100 dark:border-slate-700/70 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                  {category.title}
                </h3>

                <div className="space-y-1">
                  {category.items.map((item) => {
                    const IconComponent = iconMap[item.icon] || Code2;
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={onClose}
                        className="group flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors duration-150"
                      >
                        <div className="p-1.5 rounded-md bg-teal-50 dark:bg-[#14B8A6]/15 text-[#14B8A6] group-hover:bg-[#14B8A6] group-hover:text-white transition-colors flex-shrink-0 mt-0.5">
                          <IconComponent className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs font-semibold text-[#101827] dark:text-white group-hover:text-[#14B8A6] transition-colors leading-snug">
                            {item.name}
                          </h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-50/90 dark:bg-[#101827]/80 px-5 py-2.5 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between">
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Practical training in Tech, Creative Skills & Languages
            </span>
            <a
              href={coursesData.footer.ctaHref}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14B8A6] hover:text-[#0D9488] group transition-colors"
            >
              <span>{coursesData.footer.ctaText}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
