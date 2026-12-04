import React, { useState, useEffect } from 'react';
import { 
  X, 
  ChevronDown, 
  ChevronRight, 
  Sparkles, 
  ArrowRight,
  Bot, 
  Code2, 
  Monitor, 
  TrendingUp, 
  Palette, 
  Globe2, 
  Languages, 
  BookOpen, 
  Newspaper,
  GraduationCap,
  FolderOpen,
  Zap,
  FileText,
  Sun,
  Moon
} from 'lucide-react';
import { coursesData, resourcesData, utilityLinks } from './navigationData';
import { useCourses } from '../../hooks/useCourses';
import AnimatedLogo from '../common/AnimatedLogo';
import { SocialIcon } from '../common/SocialIcons';
import { useTheme } from '../../hooks/useTheme';

const iconMap = {
  Bot, Code2, Monitor, TrendingUp, Palette, Globe2, Languages, BookOpen,
  Newspaper, GraduationCap, Zap, FolderOpen, FileText
};

export default function MobileNavigation({ isOpen, onClose }) {
  const { menuCategories } = useCourses();
  const dynamicCategories = menuCategories.length > 0 ? menuCategories : coursesData.categories;
  const [coursesExpanded, setCoursesExpanded] = useState(false);
  const [resourcesExpanded, setResourcesExpanded] = useState(false);
  const [activeCourseCategory, setActiveCourseCategory] = useState(0);
  const { theme, setThemeMode } = useTheme();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#101827]/60 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full w-full sm:w-[420px] bg-white dark:bg-[#101827] shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        
        {/* Header Bar inside Drawer */}
        <div className="h-16 sm:h-20 px-4 sm:px-6 flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-[#101827]">
          <a href="/" onClick={onClose} className="flex items-center flex-shrink-0">
            <AnimatedLogo imgClassName="h-9 sm:h-11" />
          </a>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div
              className="inline-flex items-center p-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800"
              role="group"
              aria-label="Theme switcher"
            >
              <button
                type="button"
                onClick={() => setThemeMode('dark')}
                aria-pressed={theme === 'dark'}
                aria-label="Dark theme"
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-[#101827] text-white'
                    : 'text-slate-500 hover:text-[#101827]'
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-[#14B8A6]" />
                <span className="hidden min-[380px]:inline">Dark</span>
              </button>
              <button
                type="button"
                onClick={() => setThemeMode('light')}
                aria-pressed={theme === 'light'}
                aria-label="Light theme"
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                  theme === 'light'
                    ? 'bg-white text-[#101827] shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden min-[380px]:inline">Light</span>
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Scrollable Navigation Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 custom-scrollbar">
          
          {/* Main Links */}
          <nav className="space-y-1">
            {/* Home */}
            <a
              href="/"
              onClick={onClose}
              className="flex items-center justify-between py-3 px-3.5 rounded-xl text-base font-semibold text-[#101827] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-[#14B8A6] transition-colors"
            >
              <span>Home</span>
            </a>

            {/* Courses Accordion */}
            <div className="rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setCoursesExpanded(!coursesExpanded)}
                className="w-full flex items-center justify-between py-3.5 px-3.5 text-base font-semibold text-[#101827] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors text-left"
                aria-expanded={coursesExpanded}
              >
                <div className="flex items-center gap-2">
                  <span>Courses</span>
                  <span className="text-[10px] font-bold text-[#14B8A6] bg-teal-50 dark:bg-[#14B8A6]/15 px-2 py-0.5 rounded-full border border-teal-100 dark:border-[#14B8A6]/30">
                    Programs
                  </span>
                </div>
                <ChevronDown 
                  className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                    coursesExpanded ? 'rotate-180 text-[#14B8A6]' : ''
                  }`} 
                />
              </button>

              {coursesExpanded && (
                <div className="bg-slate-50/70 dark:bg-[#0B1221] p-3 pt-1 border-t border-slate-100 dark:border-slate-800 space-y-4">
                  {/* Category switcher */}
                  <div className="flex gap-1.5 overflow-x-auto pb-1.5 border-b border-slate-200/60 dark:border-slate-800 text-xs [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                    {dynamicCategories.map((cat, idx) => (
                      <button
                        key={cat.title}
                        type="button"
                        onClick={() => setActiveCourseCategory(idx)}
                        className={`px-2.5 py-1.5 rounded-md font-medium whitespace-nowrap transition-colors ${
                          activeCourseCategory === idx 
                            ? 'bg-[#101827] dark:bg-[#14B8A6] text-white shadow-xs' 
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-[#151F32]'
                        }`}
                      >
                        {cat.title}
                      </button>
                    ))}
                  </div>

                  {/* Course items for selected category */}
                  <div className="space-y-2">
                    {dynamicCategories[activeCourseCategory]?.items.map((item) => {
                      const IconComponent = iconMap[item.icon] || Code2;
                      return (
                        <a
                          key={item.name}
                          href={item.href}
                          onClick={onClose}
                          className="flex items-start gap-3 p-2.5 rounded-lg bg-white dark:bg-[#151F32] border border-slate-200/50 dark:border-slate-800 hover:border-teal-300 dark:hover:border-[#14B8A6] transition-colors"
                        >
                          <div className="p-2 rounded bg-teal-50 dark:bg-[#14B8A6]/15 text-[#14B8A6] flex-shrink-0 mt-0.5">
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#101827] dark:text-white">{item.name}</p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">{item.description}</p>
                          </div>
                        </a>
                      );
                    })}
                  </div>

                  {/* Explore All link */}
                  <a
                    href={coursesData.footer.ctaHref}
                    onClick={onClose}
                    className="flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-bold text-[#14B8A6] bg-white dark:bg-[#151F32] rounded-lg border border-teal-200 dark:border-[#14B8A6]/30 text-center hover:bg-teal-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <span>View All Training Programs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Resources Accordion */}
            <div className="rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setResourcesExpanded(!resourcesExpanded)}
                className="w-full flex items-center justify-between py-3.5 px-3.5 text-base font-semibold text-[#101827] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors text-left"
                aria-expanded={resourcesExpanded}
              >
                <span>Resources</span>
                <ChevronDown 
                  className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                    resourcesExpanded ? 'rotate-180 text-[#14B8A6]' : ''
                  }`} 
                />
              </button>

              {resourcesExpanded && (
                <div className="bg-slate-50/70 dark:bg-[#0B1221] p-3 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  {resourcesData.columns.map((item) => {
                    const IconComponent = iconMap[item.icon] || Newspaper;
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={onClose}
                        className="flex items-center gap-3 p-2.5 rounded-lg bg-white dark:bg-[#151F32] border border-slate-200/50 dark:border-slate-800 hover:border-[#FF6B1A]/50 transition-colors group"
                      >
                        <div className="p-2 rounded bg-teal-50 dark:bg-[#14B8A6]/15 text-[#14B8A6] group-hover:bg-[#FF6B1A] group-hover:text-white transition-colors flex-shrink-0">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-[#101827] dark:text-white group-hover:text-[#FF6B1A] transition-colors">{item.name}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">{item.description}</p>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF6B1A]" />
                      </a>
                    );
                  })}
                  <a
                    href={resourcesData.footerBanner.linkHref}
                    onClick={onClose}
                    className="flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-bold text-[#FF6B1A] bg-white dark:bg-[#151F32] rounded-lg border border-orange-200 dark:border-[#FF6B1A]/30 text-center hover:bg-orange-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <span>{resourcesData.footerBanner.linkText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Career Guidance */}
            <a
              href="/career-guidance"
              onClick={onClose}
              className="flex items-center justify-between py-3 px-3.5 rounded-xl text-base font-semibold text-[#101827] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-[#14B8A6] transition-colors"
            >
              <span>Career Guidance</span>
            </a>
          </nav>

          {/* Utility Links Section */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2 text-sm">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3">
              Institutional Links
            </p>
            <a
              href={utilityLinks.aboutUs.href}
              onClick={onClose}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg text-slate-600 dark:text-slate-300 hover:text-[#101827] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
            >
              <span>{utilityLinks.aboutUs.label}</span>
            </a>
            <a
              href={utilityLinks.contact.href}
              onClick={onClose}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg text-slate-600 dark:text-slate-300 hover:text-[#101827] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
            >
              <span>{utilityLinks.contact.label}</span>
            </a>
            <a
              href="/admin"
              onClick={onClose}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg font-bold text-[#009EE3] hover:bg-sky-50 dark:hover:bg-sky-500/10 transition-colors"
            >
              <span>Admin Login</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Bottom CTA Drawer Footer */}
        <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-[#101827] space-y-3">
          <a
            href="/#lead-form"
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white font-semibold text-sm shadow-md shadow-teal-500/20 active:scale-[0.98] transition-all duration-200"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="flex items-center justify-center gap-2.5 pt-1">
            {utilityLinks.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-[#14B8A6] hover:border-[#14B8A6] hover:text-white flex items-center justify-center transition-colors"
                aria-label={`TSO on ${social.name}`}
              >
                <SocialIcon name={social.name} className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
          <p className="text-center text-[11px] text-slate-400">
            Tech Zone 4, Greater Noida • ISO Certified Training
          </p>
        </div>

      </div>
    </div>
  );
}
