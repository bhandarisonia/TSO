import React, { Suspense, lazy, useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, ArrowRight, Sun, Moon } from 'lucide-react';
import AnimatedLogo from '../common/AnimatedLogo';
import { useTheme } from '../../hooks/useTheme';

const CoursesMegaMenu = lazy(() => import('./CoursesMegaMenu'));
const ResourcesMegaMenu = lazy(() => import('./ResourcesMegaMenu'));

export default function MainNavbar({
  currentPath = '/',
  isScrolled = false,
  onMobileMenuOpen,
}) {
  const [activeMenu, setActiveMenu] = useState(null); // 'courses' | 'resources' | null
  const navContainerRef = useRef(null);
  const coursesTriggerRef = useRef(null);
  const resourcesTriggerRef = useRef(null);
  const megaCardRef = useRef(null);
  const { theme, setThemeMode } = useTheme();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navContainerRef.current && !navContainerRef.current.contains(event.target)) {
        setActiveMenu(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleMouseEnter = (menuName) => {
    setActiveMenu(menuName);
  };

  const handleTriggerLeave = (menuName, event) => {
    const next = event.relatedTarget instanceof Node ? event.relatedTarget : null;
    const triggerEl =
      menuName === 'courses' ? coursesTriggerRef.current : resourcesTriggerRef.current;
    if (next && (triggerEl?.contains(next) || megaCardRef.current?.contains(next))) {
      return;
    }
    setActiveMenu((prev) => (prev === menuName ? null : prev));
  };

  const handleCardLeave = (event) => {
    const next = event.relatedTarget instanceof Node ? event.relatedTarget : null;
    const activeTrigger =
      activeMenu === 'courses'
        ? coursesTriggerRef.current
        : activeMenu === 'resources'
        ? resourcesTriggerRef.current
        : null;
    if (next && (megaCardRef.current?.contains(next) || activeTrigger?.contains(next))) {
      return;
    }
    setActiveMenu(null);
  };

  const handleToggleClick = (menuName) => {
    setActiveMenu((prev) => (prev === menuName ? null : menuName));
  };

  const isHomeActive = currentPath === '/';
  const isCoursesActive = currentPath.startsWith('/courses') || activeMenu === 'courses';
  const isResourcesActive = currentPath.startsWith('/resources') || activeMenu === 'resources';
  const isCareerActive = currentPath.startsWith('/career-guidance');

  return (
    <nav
      ref={navContainerRef}
      className={`relative w-full bg-white dark:bg-[#101827] transition-all duration-300 ${
        isScrolled
          ? 'shadow-[0_4px_25px_-5px_rgba(16,24,39,0.08)] dark:shadow-[0_4px_25px_-5px_rgba(0,0,0,0.5)] border-b border-slate-200/90 dark:border-slate-800'
          : 'border-b border-slate-100 dark:border-slate-800/80'
      }`}
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-14 sm:h-16 lg:h-[68px] flex items-center justify-between gap-2">

          {/* Left: Brand Identity */}
          <div className="flex items-center flex-shrink-0">
            <a
              href="/"
              className="group flex items-center py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] rounded-lg"
              aria-label="Talent Shaper's Orbit Home"
            >
              <AnimatedLogo imgClassName="h-9 sm:h-11 lg:h-12" />
            </a>
          </div>

          {/* Center: Main Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2 h-full">
            <a
              href="/"
              className={`relative px-4 py-2.5 rounded-lg text-[15px] font-semibold transition-colors duration-200 ${
                isHomeActive
                  ? 'text-[#101827] dark:text-white'
                  : 'text-[#263244] dark:text-slate-300 hover:text-[#101827] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
              }`}
            >
              <span>Home</span>
              {isHomeActive && (
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-[#14B8A6] rounded-full" />
              )}
            </a>

            <div
              ref={coursesTriggerRef}
              className="h-full flex items-center"
              onMouseEnter={() => handleMouseEnter('courses')}
              onMouseLeave={(e) => handleTriggerLeave('courses', e)}
            >
              <button
                type="button"
                onClick={() => handleToggleClick('courses')}
                aria-expanded={activeMenu === 'courses'}
                aria-haspopup="true"
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[15px] font-semibold transition-all duration-200 ${
                  isCoursesActive
                    ? 'text-[#101827] dark:text-white bg-slate-50/80 dark:bg-slate-800/70'
                    : 'text-[#263244] dark:text-slate-300 hover:text-[#101827] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <span>Courses</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    activeMenu === 'courses' ? 'rotate-180 text-[#14B8A6]' : ''
                  }`}
                />
              </button>
            </div>

            <div
              ref={resourcesTriggerRef}
              className="h-full flex items-center"
              onMouseEnter={() => handleMouseEnter('resources')}
              onMouseLeave={(e) => handleTriggerLeave('resources', e)}
            >
              <button
                type="button"
                onClick={() => handleToggleClick('resources')}
                aria-expanded={activeMenu === 'resources'}
                aria-haspopup="true"
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[15px] font-semibold transition-all duration-200 ${
                  isResourcesActive
                    ? 'text-[#101827] dark:text-white bg-slate-50/80 dark:bg-slate-800/70'
                    : 'text-[#263244] dark:text-slate-300 hover:text-[#101827] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    activeMenu === 'resources' ? 'rotate-180 text-[#14B8A6]' : ''
                  }`}
                />
              </button>
            </div>

            <a
              href="/career-guidance"
              className={`relative px-4 py-2.5 rounded-lg text-[15px] font-semibold transition-colors duration-200 ${
                isCareerActive
                  ? 'text-[#101827] dark:text-white'
                  : 'text-[#263244] dark:text-slate-300 hover:text-[#101827] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
              }`}
            >
              <span>Career Guidance</span>
              {isCareerActive && (
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-[#14B8A6] rounded-full" />
              )}
            </a>
          </div>

          {/* Right Side: Theme Toggle, CTA & Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3.5 flex-shrink-0">
            {/* Primary Dark / Secondary Light Theme Switcher */}
            <div
              className="inline-flex items-center p-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/90"
              role="group"
              aria-label="Theme switcher"
            >
              <button
                type="button"
                onClick={() => setThemeMode('dark')}
                aria-pressed={theme === 'dark'}
                title="Dark Theme (Primary)"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-[#101827] text-white shadow-xs ring-1 ring-[#14B8A6]/50'
                    : 'text-slate-500 hover:text-[#101827]'
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-[#14B8A6]" />
                <span className="hidden sm:inline">Dark</span>
              </button>
              <button
                type="button"
                onClick={() => setThemeMode('light')}
                aria-pressed={theme === 'light'}
                title="Light Theme (Secondary)"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  theme === 'light'
                    ? 'bg-white text-[#101827] shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </button>
            </div>

            {/* Primary CTA: "Get Started" */}
            <a
              href="/#lead-form"
              className="hidden sm:inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white text-sm sm:text-[15px] font-bold shadow-sm hover:shadow-md hover:shadow-teal-500/20 active:scale-[0.98] transition-all duration-200 group"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={onMobileMenuOpen}
              className="lg:hidden p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

        </div>
      </div>

      {/* Mega Menus Container (loaded on demand) */}
      {activeMenu === 'courses' && (
        <Suspense fallback={null}>
          <CoursesMegaMenu
            isOpen
            onClose={() => setActiveMenu(null)}
            cardRef={megaCardRef}
            onCardLeave={handleCardLeave}
          />
        </Suspense>
      )}
      {activeMenu === 'resources' && (
        <Suspense fallback={null}>
          <ResourcesMegaMenu
            isOpen
            onClose={() => setActiveMenu(null)}
            cardRef={megaCardRef}
            onCardLeave={handleCardLeave}
          />
        </Suspense>
      )}
    </nav>
  );
}
