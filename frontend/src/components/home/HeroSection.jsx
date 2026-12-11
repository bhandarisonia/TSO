import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  Bot,
  Code2,
  TrendingUp,
  Palette,
  Globe2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { courseImagesBySlug } from '../../data/courseImages';

const courseSlides = [
  {
    id: 'ai-tools',
    shortName: 'AI Tools',
    courseTitle: 'AI Tools Training in Greater Noida West',
    altText: 'AI Tools Training in Greater Noida West and AI Tools Course in Noida at Talent Shaper’s Orbit',
    meta: '8 Weeks • Live Online & Classroom (Noida / Tech Zone 4)',
    headlineTop: 'Learn.',
    headlineAccent: 'Lead With AI.',
    description:
      'Practical IT & AI tools training in Greater Noida West and Noida for ChatGPT, Gemini, Claude, prompt engineering, and workflow automation.',
    ctaText: 'Explore AI Tools Course',
    ctaHref: '/courses/ai-tools',
    image: courseImagesBySlug['ai-tools'],
    icon: Bot,
    highlights: ['Prompt Engineering', 'AI Design & Video', 'Workflow Automation'],
  },
  {
    id: 'software-dev',
    shortName: 'IT & Dev',
    courseTitle: 'Web Development Course in Greater Noida West',
    altText: 'Web Development Course in Greater Noida West and Web Designing Course in Noida at TSO',
    meta: '24 Weeks • Full-Stack & Web Designing Track',
    headlineTop: 'Code Future.',
    headlineAccent: 'Build Apps.',
    description:
      'Hands-on IT & web development course in Greater Noida West & Noida covering React, JavaScript, Node.js, Python, and responsive web designing.',
    ctaText: 'Explore Web Dev Course',
    ctaHref: '/courses/software-development',
    image: courseImagesBySlug['software-development'],
    icon: Code2,
    highlights: ['Python, Java & JS', 'React & Web UI', 'Real-World Projects'],
  },
  {
    id: 'digital-marketing',
    shortName: 'Digital Marketing',
    mobileShortName: 'Marketing',
    courseTitle: 'Digital Marketing Course in Greater Noida West',
    altText: 'Digital Marketing Course in Greater Noida West and Digital Marketing Institute in Noida',
    meta: '12 Weeks • SEO, Google Ads & Analytics',
    headlineTop: 'Drive Growth.',
    headlineAccent: 'Win Online.',
    description:
      'Career-focused digital marketing training in Greater Noida West and Noida covering SEO, Google Ads, Meta Ads, content strategy, and GA4.',
    ctaText: 'Explore Marketing Course',
    ctaHref: '/courses/digital-marketing',
    image: courseImagesBySlug['digital-marketing'],
    icon: TrendingUp,
    highlights: ['SEO & Content', 'Google & Meta Ads', 'Growth Analytics'],
  },
  {
    id: 'creative-design',
    shortName: 'Design',
    courseTitle: 'Graphic Design & Video Editing in Greater Noida West',
    altText: 'Graphic Design and Video Editing Course in Greater Noida West & Noida at TSO',
    meta: '16 Weeks • Studio Portfolio Track',
    headlineTop: 'Craft Ideas.',
    headlineAccent: 'Design Bold.',
    description:
      'Creative graphic design, Figma UI designing, and Premiere Pro video editing training for students in Greater Noida West and Noida.',
    ctaText: 'Explore Design Course',
    ctaHref: '/courses/graphic-video-design',
    image: courseImagesBySlug['graphic-video-design'],
    icon: Palette,
    highlights: ['Photoshop & Illustrator', 'Figma Interface Design', 'Video & Motion'],
  },
  {
    id: 'languages',
    shortName: 'Languages',
    courseTitle: 'Spoken English, French & German Classes in Greater Noida West',
    altText: 'Spoken English Classes in Greater Noida West, French and German Language Course in Noida',
    meta: '10–12 Weeks • Spoken English, DELF & Goethe',
    headlineTop: 'Speak Free.',
    headlineAccent: 'Go Global.',
    description:
      'Interactive spoken English classes in Greater Noida West plus French and German language courses in Noida — online and Tech Zone 4 classroom.',
    ctaText: 'Explore Language Classes',
    ctaHref: '/courses/language',
    image: courseImagesBySlug.language,
    icon: Globe2,
    highlights: ['Spoken English', 'French (A1–B2)', 'German Prep'],
  },
];

function HeroAnimatedNetwork({ mouse, isDark }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef(mouse);
  const darkRef = useRef(isDark);

  useEffect(() => {
    mouseRef.current = mouse;
  }, [mouse]);

  useEffect(() => {
    darkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (
      window.innerWidth < 768 ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const ctx = canvas.getContext('2d');

    let animId = 0;
    let isVisible = true;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);

    const count = 36;
    const nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 1.3,
      isOrange: i % 2 === 0,
    }));

    const handleResize = () => {
      if (!canvas) return;
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const draw = () => {
      if (!isVisible || document.hidden) {
        animId = 0;
        return;
      }
      ctx.clearRect(0, 0, w, h);
      const dark = darkRef.current;
      const mx = (mouseRef.current.x + 0.5) * w;
      const my = (mouseRef.current.y + 0.5) * h;

      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        const dx = n.x - mx;
        const dy = n.y - my;
        const distMouse = Math.hypot(dx, dy);
        if (distMouse < 110 && distMouse > 1) {
          n.x += (dx / distMouse) * 0.4;
          n.y += (dy / distMouse) * 0.4;
        }
      });

      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * (dark ? 0.34 : 0.24);
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = nodes[i].isOrange
              ? `rgba(249, 115, 22, ${alpha})`
              : `rgba(20, 184, 166, ${alpha})`;
            ctx.lineWidth = 1.15;
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 0.4, 0, Math.PI * 2);
        ctx.fillStyle = n.isOrange
          ? `rgba(249, 115, 22, ${dark ? 0.72 : 0.56})`
          : `rgba(20, 184, 166, ${dark ? 0.72 : 0.56})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (!animId && isVisible && !document.hidden) {
        animId = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
      },
      { threshold: 0 }
    );
    observer.observe(canvas);
    document.addEventListener('visibilitychange', startLoop);

    draw();
    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', startLoop);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

/**
 * Layered architectural grid, vector wave ribbons, and rotating orbital motif
 * giving the Hero backdrop clear visual depth in both light and dark themes.
 */
function HeroBackgroundGraphics({ mouse, isDark }) {
  const px = mouse.x * 18;
  const py = mouse.y * 14;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Soft architectural grid masked smoothly */}
      <div
        className="absolute inset-0"
        style={{
          opacity: isDark ? 0.22 : 0.45,
          backgroundImage: isDark
            ? 'linear-gradient(to right, rgba(20,184,166,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,184,166,0.28) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.22) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(ellipse 85% 80% at 62% 48%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 80% at 62% 48%, black 35%, transparent 100%)',
        }}
      />

      {/* Ambient teal & warm orange aurora glows */}
      <div
        className="absolute -top-28 -right-16 w-[520px] h-[520px] rounded-full blur-3xl transition-transform duration-300"
        style={{
          opacity: isDark ? 0.24 : 0.28,
          transform: `translate3d(${px * 0.7}px, ${py * 0.7}px, 0)`,
          background: 'radial-gradient(circle, #F97316 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full blur-3xl transition-transform duration-300"
        style={{
          opacity: isDark ? 0.22 : 0.24,
          transform: `translate3d(${-px * 0.6}px, ${-py * 0.6}px, 0)`,
          background: 'radial-gradient(circle, #14B8A6 0%, transparent 70%)',
        }}
      />

      {/* Flowing geometric wave ribbons */}
      <svg
        className="absolute inset-0 w-full h-full opacity-75 dark:opacity-55 animate-wave-slow"
        viewBox="0 0 1440 620"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="tsoWaveA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#14B8A6" stopOpacity="0" />
            <stop offset="48%" stopColor="#14B8A6" stopOpacity={isDark ? '0.28' : '0.22'} />
            <stop offset="100%" stopColor="#F97316" stopOpacity={isDark ? '0.24' : '0.18'} />
          </linearGradient>
          <linearGradient id="tsoWaveB" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F97316" stopOpacity={isDark ? '0.22' : '0.16'} />
            <stop offset="55%" stopColor="#14B8A6" stopOpacity={isDark ? '0.24' : '0.18'} />
            <stop offset="100%" stopColor="#14B8A6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60 470 C 260 350, 560 540, 920 390 C 1180 280, 1340 160, 1520 210"
          stroke="url(#tsoWaveA)"
          strokeWidth="2.5"
        />
        <path
          d="M-40 520 C 310 410, 610 580, 970 430 C 1210 330, 1370 210, 1540 260"
          stroke="url(#tsoWaveB)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
      </svg>

      {/* Concentric orbital motif framing the right showcase */}
      <div
        className="hidden lg:flex items-center justify-center absolute right-[4%] top-1/2 -translate-y-1/2 w-[420px] h-[420px] xl:w-[470px] xl:h-[470px] 2xl:w-[540px] 2xl:h-[540px] transition-transform duration-300"
        style={{
          transform: `translate3d(${px}px, calc(-50% + ${py}px), 0)`,
        }}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="w-[390px] h-[390px] xl:w-[440px] xl:h-[440px] 2xl:w-[500px] 2xl:h-[500px] rounded-full border border-dashed border-[#14B8A6]/30 dark:border-[#14B8A6]/25 animate-orbit-slow">
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#14B8A6] shadow-md shadow-teal-500/40" />
          </div>
          <div className="absolute w-[290px] h-[290px] xl:w-[330px] xl:h-[330px] 2xl:w-[375px] 2xl:h-[375px] rounded-full border border-[#F97316]/25 dark:border-[#F97316]/20 animate-orbit-reverse">
            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#F97316] shadow-md shadow-orange-500/40" />
          </div>
        </div>
      </div>

      {/* Crisp geometric dot-matrix accent top-left */}
      <div
        className="hidden sm:block absolute top-8 left-6 w-36 h-24 opacity-45 dark:opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(249,115,22,0.55) 1.5px, transparent 1.5px)',
          backgroundSize: '14px 14px',
        }}
      />

      <HeroAnimatedNetwork mouse={mouse} isDark={isDark} />
    </div>
  );
}

export default function HeroSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const current = courseSlides[activeIndex];
  const CurrentIcon = current.icon;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % courseSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleMouseMove = (e) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#EEFDFB] via-[#F8FAFC] to-[#FFF4E8] dark:from-[#070D1A] dark:via-[#0B1221] dark:to-[#131C2E] py-3 sm:py-5 lg:py-6 xl:py-7 2xl:py-10 flex items-center border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-300"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouse({ x: 0, y: 0 })}
    >
      {/* ══ LAYERED ANIMATED BACKGROUND GRAPHICS ══ */}
      <HeroBackgroundGraphics mouse={mouse} isDark={isDark} />

      {/* ══ MAIN HERO CONTAINER ══ */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-7 xl:gap-8 2xl:gap-10 items-center">
          {/* ── LEFT COLUMN (6 cols on lg, 5 cols on xl+) ── */}
          <div className="lg:col-span-6 xl:col-span-5 space-y-2.5 sm:space-y-4 2xl:space-y-5">
            <div key={current.id} className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-2 sm:space-y-3.5 2xl:space-y-4 animate-fade-up">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border border-orange-200 dark:border-orange-500/30 bg-orange-50/90 dark:bg-orange-500/10 text-[10px] sm:text-[11px] font-bold tracking-[0.06em] sm:tracking-[0.12em] uppercase text-[#EA580C] dark:text-[#F97316]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-pulse" />
                IT &amp; Computer Training Institute • Noida &amp; Tech Zone 4
              </div>

              <h1 className="text-[clamp(1.5rem,6.3vw,2.05rem)] sm:text-4xl lg:text-[2.5rem] xl:text-[2.95rem] font-extrabold tracking-tight leading-[1.12] sm:leading-[1.08] text-[#101827] dark:text-white">
                Training Institute in{' '}
                <span className="relative inline-block text-[#F97316]">
                  Greater Noida West
                  <svg
                    className="absolute -bottom-1 sm:-bottom-1.5 left-0 w-full h-2 sm:h-3 text-[#14B8A6]/45"
                    viewBox="0 0 220 12"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 9C60 2 140 2 218 8"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="text-sm sm:text-lg font-extrabold tracking-tight text-[#0D9488] dark:text-[#14B8A6]">
                {current.headlineTop} {current.headlineAccent}
              </p>

              <p className="hidden sm:block text-sm sm:text-base 2xl:text-lg text-[#263244]/85 dark:text-slate-300 leading-relaxed max-w-xl 2xl:max-w-2xl">
                {current.description}
              </p>

              {/* Highlight Chips */}
              <div className="hidden sm:flex flex-wrap gap-1.5 2xl:gap-2">
                {current.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 px-2 xl:px-2.5 py-1 rounded-lg bg-white/95 dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 text-[11px] 2xl:text-xs font-semibold text-[#263244] dark:text-slate-200 shadow-2xs whitespace-nowrap"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#14B8A6] flex-shrink-0" />
                    {item}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-2.5 pt-0.5">
                <a
                  href={current.ctaHref}
                  className="group inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-4 sm:py-2 rounded-md sm:rounded-lg bg-[#101827] dark:bg-[#F97316] hover:bg-[#1e293b] dark:hover:bg-[#EA580C] text-white font-bold text-[10px] sm:text-xs shadow-md shadow-slate-900/15 dark:shadow-orange-500/20 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
                >
                  <span>{current.ctaText}</span>
                  <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#F97316] dark:text-white group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href="/courses"
                  className="inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-4 sm:py-2 rounded-md sm:rounded-lg bg-white/90 dark:bg-transparent border border-[#14B8A6] text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#14B8A6] hover:text-white dark:hover:text-white font-bold text-[10px] sm:text-xs hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
                >
                  All Programs
                </a>
              </div>
            </div>

            {/* Course Switcher */}
            <div
              className="pt-0.5 sm:pt-1"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="flex flex-nowrap sm:inline-flex items-center justify-between sm:justify-start gap-0.5 sm:gap-1 p-1 rounded-xl bg-white/90 dark:bg-[#151F32]/90 backdrop-blur-md border border-slate-200/90 dark:border-slate-700/80 shadow-sm w-full sm:w-auto overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {courseSlides.map((slide, idx) => {
                  const Icon = slide.icon;
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-[11px] font-bold whitespace-nowrap transition-all duration-200 cursor-pointer flex-1 sm:flex-initial ${active
                        ? 'bg-[#101827] dark:bg-[#14B8A6] text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-[#101827] dark:hover:text-white'
                        }`}
                    >
                      <Icon
                        className={`hidden sm:block w-3 h-3 ${active ? 'text-[#F97316] dark:text-white' : 'text-slate-400'
                          }`}
                      />
                      {slide.mobileShortName ? (
                        <>
                          <span className="sm:hidden">{slide.mobileShortName}</span>
                          <span className="hidden sm:inline">{slide.shortName}</span>
                        </>
                      ) : (
                        <span>{slide.shortName}</span>
                      )}
                    </button>
                  );
                })}

                <div className="hidden sm:flex items-center gap-0.5 pl-1 border-l border-slate-200 dark:border-slate-700 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + courseSlides.length) % courseSlides.length
                      )
                    }
                    aria-label="Previous course slide"
                    className="p-1 rounded-md text-slate-400 hover:text-[#101827] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % courseSlides.length)
                    }
                    aria-label="Next course slide"
                    className="p-1 rounded-md text-slate-400 hover:text-[#101827] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN (6 cols on lg, 7 cols on xl+): Clean Editorial Course Photo Frame ── */}
          <div
            className="lg:col-span-6 xl:col-span-7 flex items-center justify-center lg:justify-end"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative w-full max-w-[540px] lg:max-w-none">
              {/* Tilted Architectural Graphic Backdrop Frame */}
              <div
                className="pointer-events-none absolute -inset-1.5 sm:-inset-2.5 rounded-2xl sm:rounded-[26px] -rotate-2 bg-gradient-to-tr from-[#14B8A6]/22 via-transparent to-[#F97316]/22 border border-[#14B8A6]/30 dark:border-[#14B8A6]/25"
                aria-hidden="true"
              />
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white dark:bg-[#151F32] border border-slate-200/90 dark:border-slate-700/80 shadow-[0_24px_60px_-15px_rgba(16,24,39,0.18)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]">
              {/* Clean Uncluttered Editorial Photo */}
              <div className="relative h-36 sm:h-auto sm:aspect-[16/10] lg:aspect-auto lg:h-[295px] xl:h-[330px] 2xl:h-[420px] w-full overflow-hidden bg-slate-900">
                <img
                  key={current.id}
                  src={current.image}
                  alt={current.altText || `${current.courseTitle} at Talent Shaper's Orbit`}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover animate-fade-up"
                />
              </div>

              {/* Clean Minimal Caption & Slide Controls Footer */}
              <div className="px-3 sm:px-4 py-2 sm:py-3 flex items-center justify-between gap-2.5 sm:gap-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#14B8A6]/12 text-[#14B8A6] flex items-center justify-center flex-shrink-0">
                    <CurrentIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-base font-extrabold text-[#101827] dark:text-white truncate">
                      {current.courseTitle}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">
                      {current.meta}
                    </p>
                  </div>
                </div>

                <a
                  href={current.ctaHref}
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg sm:rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors flex-shrink-0"
                >
                  <span>View</span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </a>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
