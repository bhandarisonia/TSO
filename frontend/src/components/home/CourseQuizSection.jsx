import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bot,
  Briefcase,
  Check,
  Clock,
  Code2,
  Compass,
  Globe2,
  HelpCircle,
  Layers,
  Monitor,
  Palette,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { coursesCatalog } from '../../data/coursesData';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

const QUIZ_QUESTIONS = [
  {
    id: 'interest',
    stepLabel: 'Your Interest',
    question: 'Which area interests you the most?',
    options: [
      { value: 'ai', label: 'AI & Automation', icon: Bot },
      { value: 'coding', label: 'Software & Web Dev', icon: Code2 },
      { value: 'basics', label: 'Computer & Office', icon: Monitor },
      { value: 'marketing', label: 'Digital Marketing', icon: TrendingUp },
      { value: 'creative', label: 'Design & Video Editing', icon: Palette },
      { value: 'languages', label: 'English, French & German', icon: Globe2 },
    ],
  },
  {
    id: 'level',
    stepLabel: 'Skill Level',
    question: 'What is your current skill level?',
    options: [
      { value: 'beginner', label: 'Complete Beginner — Starting fresh', icon: Compass },
      { value: 'familiar', label: 'Know Basics — Ready to specialize', icon: Layers },
      { value: 'intermediate', label: 'Intermediate — Want real projects', icon: Zap },
    ],
  },
  {
    id: 'goal',
    stepLabel: 'Main Goal',
    question: 'What is your primary goal?',
    options: [
      { value: 'job', label: 'Prepare for a Job or Career Growth', icon: Briefcase },
      { value: 'productivity', label: 'Boost Study or Office Productivity', icon: Sparkles },
      { value: 'freelance', label: 'Freelancing or Brand Creation', icon: TrendingUp },
      { value: 'global', label: 'Global Communication or Study Abroad', icon: Globe2 },
    ],
  },
];

const INTEREST_WEIGHTS = {
  ai: { 'ai-tools': 58, 'software-development': 22, 'digital-marketing': 16 },
  coding: { 'software-development': 58, 'ai-tools': 24, 'basic-computer': 12 },
  basics: { 'basic-computer': 58, 'ai-tools': 22, 'english-language': 15 },
  marketing: { 'digital-marketing': 58, 'graphic-video-design': 24, 'ai-tools': 20 },
  creative: { 'graphic-video-design': 58, 'digital-marketing': 22, 'ai-tools': 18 },
  languages: { 'english-language': 54, 'french-language': 52, 'german-language': 52 },
};

const LEVEL_WEIGHTS = {
  beginner: {
    'basic-computer': 22,
    'ai-tools': 18,
    'english-language': 18,
    'digital-marketing': 14,
    'french-language': 14,
    'german-language': 14,
  },
  familiar: {
    'ai-tools': 20,
    'digital-marketing': 20,
    'graphic-video-design': 18,
    'software-development': 16,
    'english-language': 16,
  },
  intermediate: {
    'software-development': 24,
    'graphic-video-design': 20,
    'digital-marketing': 20,
    'ai-tools': 18,
    'french-language': 14,
    'german-language': 14,
  },
};

const GOAL_WEIGHTS = {
  job: {
    'software-development': 20,
    'digital-marketing': 18,
    'basic-computer': 18,
    'english-language': 18,
    'graphic-video-design': 16,
  },
  productivity: { 'ai-tools': 22, 'basic-computer': 20, 'english-language': 12 },
  freelance: {
    'digital-marketing': 20,
    'graphic-video-design': 22,
    'ai-tools': 18,
    'software-development': 14,
  },
  global: { 'german-language': 24, 'french-language': 24, 'english-language': 20 },
};

function recommendCourses(answers) {
  const iMap = INTEREST_WEIGHTS[answers.interest] || {};
  const lMap = LEVEL_WEIGHTS[answers.level] || {};
  const gMap = GOAL_WEIGHTS[answers.goal] || {};

  return coursesCatalog
    .filter((c) => c.slug !== 'language')
    .map((course) => {
      const score = (iMap[course.slug] || 0) + (lMap[course.slug] || 0) + (gMap[course.slug] || 0);
      const matchPct = Math.min(98, Math.max(64, Math.round((score / 100) * 100)));
      return { course, score, matchPct };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

export default function CourseQuizSection() {
  const [ref, inView] = useScrollReveal();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({ interest: '', level: '', goal: '' });
  const [pickedOption, setPickedOption] = useState('');
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const currentQuestion = QUIZ_QUESTIONS[stepIndex];
  const answeredCount = Object.values(answers).filter(Boolean).length;
  const progressPct = completed
    ? 100
    : Math.max(12, Math.round((answeredCount / QUIZ_QUESTIONS.length) * 100));

  const results = useMemo(
    () => (completed ? recommendCourses(answers) : []),
    [completed, answers]
  );

  const handleChoose = (value) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setPickedOption(value);
    const nextAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(nextAnswers);

    timerRef.current = setTimeout(() => {
      setPickedOption('');
      if (stepIndex < QUIZ_QUESTIONS.length - 1) {
        setStepIndex((prev) => prev + 1);
      } else {
        setCompleted(true);
      }
    }, 180);
  };

  const handleBack = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setPickedOption('');
    if (completed) {
      setCompleted(false);
      setStepIndex(QUIZ_QUESTIONS.length - 1);
    } else if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setPickedOption('');
    setAnswers({ interest: '', level: '', goal: '' });
    setStepIndex(0);
    setCompleted(false);
  };

  const topResult = results[0];
  const runnerUps = results.slice(1);

  return (
    <section
      id="course-quiz"
      ref={ref}
      className={`relative py-6 sm:py-9 lg:py-12 bg-[#101827] text-white overflow-hidden border-t border-slate-800/80 transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F97316, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 w-80 h-80 rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #14B8A6, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-7 lg:gap-10 items-center">
          {/* Left Side (5 cols): Headline & Live 3-Step Tracker */}
          <div className="lg:col-span-5 space-y-3.5 sm:space-y-5">
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
                <HelpCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F97316]" />
                <span>Course Finder Quiz</span>
              </div>
              <h2 className="mt-1.5 sm:mt-2.5 text-2xl sm:text-4xl font-black tracking-tight text-white leading-[1.12]">
                Not Sure What <span className="text-[#F97316]">to Learn?</span>
              </h2>
              <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-base text-slate-300 leading-relaxed max-w-md mx-auto sm:mx-0">
                Pick your interest, skill level, and goal to get an instant course match.
              </p>
            </div>

            {/* Live 3-Step Progress (Compact horizontal stepper on mobile, rich vertical tracker on desktop) */}
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-1.5 sm:gap-2.5">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const chosenVal = answers[q.id];
                const chosenLabel = q.options.find((o) => o.value === chosenVal)?.label;
                const isCurrent = !completed && idx === stepIndex;
                const isDone = Boolean(chosenVal) && (completed || idx < stepIndex);

                return (
                  <button
                    key={q.id}
                    type="button"
                    disabled={!completed && idx > stepIndex && !chosenVal}
                    onClick={() => {
                      if (completed || idx <= stepIndex || chosenVal) {
                        setCompleted(false);
                        setStepIndex(idx);
                      }
                    }}
                    className={`w-full flex flex-col sm:flex-row items-center justify-center lg:justify-between gap-1 sm:gap-2.5 px-2 py-2 sm:px-3.5 sm:py-2.5 lg:px-4 lg:py-3 rounded-xl border text-center sm:text-left transition-all ${
                      isCurrent
                        ? 'bg-white/10 border-[#F97316] text-white cursor-pointer'
                        : isDone
                        ? 'bg-[#14B8A6]/10 border-[#14B8A6]/40 text-white cursor-pointer hover:bg-[#14B8A6]/15'
                        : 'bg-white/[0.03] border-white/10 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 min-w-0 w-full">
                      <span
                        className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full text-[10px] sm:text-xs font-extrabold flex items-center justify-center flex-shrink-0 ${
                          isCurrent
                            ? 'bg-[#F97316] text-white'
                            : isDone
                            ? 'bg-[#14B8A6] text-white'
                            : 'bg-white/10 text-slate-400'
                        }`}
                      >
                        {isDone ? <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : idx + 1}
                      </span>
                      <div className="min-w-0 w-full">
                        <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider opacity-85 truncate">
                          {q.stepLabel}
                        </p>
                        <p className="hidden lg:block text-xs sm:text-sm font-semibold truncate">
                          {chosenLabel || (isCurrent ? 'Choose an option →' : 'Waiting')}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side (7 cols): Elevated Crisp White/Dark Interactive Quiz Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white dark:bg-[#151F32] text-[#101827] dark:text-white border border-slate-200 dark:border-slate-700/80 shadow-2xl overflow-hidden">
              {/* Thin Progress Bar */}
              <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-[#F97316] to-[#14B8A6] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {!completed ? (
                <div className="p-4 sm:p-7 lg:p-8">
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-3 mb-2.5 sm:mb-4">
                    <span className="px-2.5 py-0.5 sm:py-1 rounded-md bg-teal-50 dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
                      Question {stepIndex + 1} of {QUIZ_QUESTIONS.length}
                    </span>

                    {stepIndex > 0 && (
                      <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#101827] dark:text-slate-400 dark:hover:text-white cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back</span>
                      </button>
                    )}
                  </div>

                  <h3 className="text-base sm:text-2xl font-extrabold text-[#101827] dark:text-white leading-snug">
                    {currentQuestion.question}
                  </h3>

                  {/* Compact Pill / 2-Col Tile Options on Mobile */}
                  <div
                    className={`mt-3 sm:mt-5 grid gap-2 sm:gap-2.5 ${
                      currentQuestion.options.length > 4
                        ? 'grid-cols-2'
                        : 'grid-cols-1'
                    }`}
                    role="radiogroup"
                    aria-label={currentQuestion.question}
                  >
                    {currentQuestion.options.map((opt, idx) => {
                      const Icon = opt.icon;
                      const active = (pickedOption || answers[currentQuestion.id]) === opt.value;
                      const isCompactGrid = currentQuestion.options.length > 4;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => handleChoose(opt.value)}
                          className={`group flex ${
                            isCompactGrid
                              ? 'flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 sm:gap-2.5 p-2.5 sm:px-3.5 sm:py-3'
                              : 'items-center justify-between gap-2.5 px-3 py-2.5 sm:px-3.5 sm:py-3'
                          } rounded-xl border-2 text-left transition-all duration-150 cursor-pointer ${
                            active
                              ? 'bg-[#F97316] border-[#F97316] text-white shadow-md'
                              : 'bg-[#F5F7FA] dark:bg-[#0B1221] border-slate-200/80 dark:border-slate-700/80 text-[#101827] dark:text-slate-200 hover:border-[#14B8A6] hover:bg-white dark:hover:bg-slate-800'
                          }`}
                        >
                          <div
                            className={`flex ${
                              isCompactGrid
                                ? 'flex-col sm:flex-row items-start sm:items-center gap-1.5 sm:gap-2.5 w-full'
                                : 'items-center gap-2.5'
                            } min-w-0`}
                          >
                            <div className="flex items-center justify-between w-full sm:w-auto gap-1.5">
                              <div className="flex items-center gap-1.5 sm:gap-2.5">
                                <span
                                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md text-[10px] sm:text-[11px] font-extrabold flex items-center justify-center flex-shrink-0 ${
                                    active
                                      ? 'bg-white text-[#F97316]'
                                      : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 group-hover:border-[#14B8A6] group-hover:text-[#14B8A6]'
                                  }`}
                                >
                                  {LETTERS[idx]}
                                </span>
                                <Icon
                                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 ${
                                    active ? 'text-white' : 'text-[#14B8A6]'
                                  }`}
                                />
                              </div>

                              {isCompactGrid && (
                                <Check
                                  className={`w-3.5 h-3.5 sm:hidden flex-shrink-0 ${
                                    active ? 'opacity-100' : 'opacity-0'
                                  }`}
                                />
                              )}
                            </div>

                            <span className="text-xs sm:text-sm font-bold leading-snug text-left">
                              {opt.label}
                            </span>
                          </div>

                          <Check
                            className={`w-4 h-4 flex-shrink-0 ${
                              isCompactGrid ? 'hidden sm:block' : ''
                            } ${active ? 'opacity-100' : 'opacity-0'}`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Compact Result Card */
                topResult && (
                  <div className="p-4 sm:p-7 space-y-4 sm:space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="px-3 py-1 rounded-full bg-[#F97316]/10 text-[#F97316] text-xs font-extrabold uppercase tracking-wider">
                        {topResult.matchPct}% Best Match
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleBack}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-[#14B8A6] cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Back</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#101827] dark:bg-[#14B8A6] text-white text-xs font-bold cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Retake</span>
                        </button>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200 dark:border-slate-700/80 overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                      {topResult.course.image && (
                        <div className="sm:col-span-5 h-32 sm:h-auto bg-slate-900 overflow-hidden">
                          <img
                            src={topResult.course.image}
                            alt={`${topResult.course.title} recommended program at Talent Shaper's Orbit, Greater Noida West`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="sm:col-span-7 p-5 space-y-3">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#14B8A6]">
                          {topResult.course.category}
                        </span>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#101827] dark:text-white">
                          {topResult.course.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                          {topResult.course.tagline}
                        </p>
                        <div className="flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1 font-semibold">
                            <Clock className="w-3.5 h-3.5 text-[#14B8A6]" />
                            {topResult.course.duration}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold">
                            <Award className="w-3.5 h-3.5 text-[#F97316]" />
                            {topResult.course.level}
                          </span>
                        </div>
                        <div className="pt-1 flex flex-wrap items-center gap-2.5">
                          <a
                            href={topResult.course.href}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F97316] hover:bg-[#ea580c] text-white text-xs font-bold"
                          >
                            <span>Explore Course</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                          <a
                            href="#lead-form"
                            className="text-xs font-bold text-[#101827] dark:text-slate-300 hover:text-[#14B8A6]"
                          >
                            Book Free Demo →
                          </a>
                        </div>
                      </div>
                    </div>

                    {runnerUps.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {runnerUps.map(({ course, matchPct }) => (
                          <a
                            key={course.slug}
                            href={course.href}
                            className="group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200 dark:border-slate-700/80 hover:border-[#14B8A6]"
                          >
                            <div className="min-w-0">
                              <span className="text-[10px] font-bold text-[#14B8A6]">
                                {matchPct}% Match • {course.duration}
                              </span>
                              <p className="text-xs font-bold text-[#101827] dark:text-white group-hover:text-[#F97316] truncate">
                                {course.title}
                              </p>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#14B8A6] flex-shrink-0" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
