import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { resourcesApi } from '../../services/api';
import {
  HUB_ICON_MAP,
  RESOURCE_HUBS,
  SAMPLE_FALLBACK_RESOURCES,
} from '../../data/resourcesConfig';
import ResourceCard from '../resources/ResourceCard';

const FILTER_TABS = [
  { id: 'all', label: 'Featured & Latest', mobileLabel: 'All' },
  { id: 'article', label: 'Articles', mobileLabel: 'Blogs' },
  { id: 'tutorial', label: 'Tutorials', mobileLabel: 'Tutorials' },
  { id: 'ai-tool', label: 'AI Tools', mobileLabel: 'AI Tools' },
  { id: 'guide', label: 'Guides', mobileLabel: 'Guides' },
  { id: 'practice', label: 'Practice', mobileLabel: 'Practice' },
];

export default function ResourcesSection() {
  const [ref, inView] = useScrollReveal();
  const [activeType, setActiveType] = useState('all');
  const [items, setItems] = useState(SAMPLE_FALLBACK_RESOURCES);
  const [statsByType, setStatsByType] = useState({});
  const [loading, setLoading] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    if (!inView || hasLoaded) return undefined;
    let active = true;
    setLoading(true);
    Promise.allSettled([
      resourcesApi.getAll({ limit: 36 }),
      resourcesApi.getStats(),
    ])
      .then(([resResult, statsResult]) => {
        if (!active) return;
        if (
          resResult.status === 'fulfilled' &&
          Array.isArray(resResult.value?.items) &&
          resResult.value.items.length > 0
        ) {
          setItems(resResult.value.items);
        }
        if (statsResult.status === 'fulfilled' && statsResult.value?.countsByType) {
          setStatsByType(statsResult.value.countsByType);
        }
        setHasLoaded(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [inView, hasLoaded]);

  const visibleItems = useMemo(() => {
    const filtered =
      activeType === 'all'
        ? items
        : items.filter((item) => item.resourceType === activeType);
    return filtered.slice(0, 3);
  }, [items, activeType]);

  return (
    <section
      id="resources"
      ref={ref}
      className={`py-8 sm:py-10 lg:py-12 bg-[#F5F7FA] dark:bg-[#0B1221] border-t border-slate-200/80 dark:border-slate-800 transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header + Explore All */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="max-w-2xl space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-black tracking-widest uppercase text-[#14B8A6]">
              <BookOpen className="w-4 h-4 text-[#F97316]" />
              <span>TSO Knowledge &amp; Resources Hub</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#101827] dark:text-white leading-[1.12]">
              Free Blogs, Tutorials &amp;{' '}
              <span className="text-[#F97316]">AI Tools.</span>
            </h2>
            <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300">
              Explore practical blogs, step-by-step tutorials, AI tools, and practice sheets from our{' '}
              <a href="/resources/knowledge-hub" className="font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline">
                Training Institute in Greater Noida West
              </a>{' '}
              &amp; Noida Knowledge Hub.
            </p>
          </div>

          <a
            href="/resources"
            className="self-center sm:self-start lg:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#101827] dark:bg-[#14B8A6] hover:opacity-95 text-white font-bold text-xs sm:text-sm shadow-sm transition-all group whitespace-nowrap"
          >
            <span>Explore Full Resources Hub</span>
            <ArrowRight className="w-4 h-4 text-[#F97316] dark:text-white group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* 6-Hub Quick Access Strip with Live Counts */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {RESOURCE_HUBS.map((hub) => {
            const Icon = HUB_ICON_MAP[hub.icon] || Sparkles;
            const count = statsByType[hub.resourceType];
            return (
              <a
                key={hub.hubSlug}
                href={hub.href}
                className="group flex items-center gap-2.5 p-3 rounded-xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 hover:border-[#14B8A6]/60 shadow-2xs hover:shadow-md transition-all"
              >
                <div className="w-9 h-9 rounded-lg bg-[#14B8A6]/12 text-[#14B8A6] group-hover:bg-[#14B8A6] group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[#101827] dark:text-white truncate group-hover:text-[#14B8A6] transition-colors">
                    {hub.title}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {typeof count === 'number' ? `${count} ${hub.shortLabel}s` : hub.shortLabel}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Interactive Type Filter Tabs */}
        <div className="flex flex-nowrap sm:flex-wrap items-center justify-between sm:justify-start gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-800 w-full sm:w-fit overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {FILTER_TABS.map((tab) => {
            const active = activeType === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveType(tab.id)}
                className={`flex-1 sm:flex-initial text-center px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#101827] dark:bg-[#14B8A6] text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#101827] dark:hover:text-white'
                }`}
              >
                <span className="sm:hidden">{tab.mobileLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Resource Cards */}
        {loading && visibleItems.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-72 rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-800 animate-pulse"
              />
            ))}
          </div>
        ) : visibleItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {visibleItems.map((resource) => (
              <ResourceCard key={resource._id || resource.slug} resource={resource} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-800 p-8 text-center">
            <p className="text-sm font-bold text-[#101827] dark:text-white">
              No resources in this category yet.
            </p>
            <a
              href="/resources"
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#14B8A6] hover:underline"
            >
              Browse all resources <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
