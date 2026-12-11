import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import { resourcesApi } from '../../services/api';
import { useSeo } from '../../hooks/useSeo';
import { CANONICAL_ORIGIN, getResourceHubSeo, buildBreadcrumbSchema } from '../../data/seoData';
import {
  HUB_ICON_MAP,
  SAMPLE_FALLBACK_RESOURCES,
  getHubConfig,
} from '../../data/resourcesConfig';
import ResourceCard from '../../components/resources/ResourceCard';

export default function ResourceCategoryPage({ hubSlug }) {
  const hub = getHubConfig(hubSlug);
  const hubSeo = useMemo(() => getResourceHubSeo(hub), [hub]);
  const hubSchema = useMemo(
    () =>
      hub
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'CollectionPage',
                name: hubSeo.title,
                description: hubSeo.description,
                keywords: hubSeo.keywords,
                url: `${CANONICAL_ORIGIN}${hub.href}`,
                publisher: {
                  '@type': 'EducationalOrganization',
                  '@id': `${CANONICAL_ORIGIN}/#organization`,
                  name: "Talent Shaper's Orbit",
                  url: CANONICAL_ORIGIN,
                },
              },
              buildBreadcrumbSchema(
                [
                  { name: 'Home', path: '/' },
                  { name: 'Resources', path: '/resources' },
                  { name: hub.title, path: hub.href },
                ],
                CANONICAL_ORIGIN
              ),
            ],
          }
        : null,
    [hub, hubSeo]
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedFormat, setSelectedFormat] = useState('all');
  const [page, setPage] = useState(1);

  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [availableCategories, setAvailableCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useSeo({
    ...hubSeo,
    robots: hub ? 'index, follow' : 'noindex, nofollow',
    structuredData: hubSchema,
  });

  const loadCategoryResources = useCallback(async () => {
    if (!hub) return;
    setLoading(true);
    setError('');
    try {
      const params = { page, limit: 9 };
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (searchQuery.trim()) params.q = searchQuery.trim();
      if (selectedDifficulty !== 'all') params.difficulty = selectedDifficulty;
      if (selectedFormat !== 'all') params.format = selectedFormat;

      const res = await resourcesApi.getByType(hub.resourceType, params);
      const dbCategories = res.categories || [];
      setAvailableCategories(
        Array.from(new Set([...(hub.categories || []), ...dbCategories]))
      );

      if (
        (res.total || 0) === 0 &&
        selectedCategory === 'All' &&
        !searchQuery.trim() &&
        selectedDifficulty === 'all' &&
        selectedFormat === 'all'
      ) {
        const samples = SAMPLE_FALLBACK_RESOURCES.filter(
          (r) => r.resourceType === hub.resourceType
        );
        setItems(samples);
        setTotal(samples.length);
        setTotalPages(1);
      } else {
        setItems(res.items || []);
        setTotal(res.total || 0);
        setTotalPages(res.totalPages || 1);
      }
    } catch {
      setError('Unable to reach the server right now. Showing available sample previews.');
      const samples = SAMPLE_FALLBACK_RESOURCES.filter(
        (r) => r.resourceType === hub.resourceType
      );
      setItems(samples);
      setTotal(samples.length);
      setTotalPages(1);
      setAvailableCategories(hub.categories || []);
    } finally {
      setLoading(false);
    }
  }, [hub, page, selectedCategory, searchQuery, selectedDifficulty, selectedFormat]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadCategoryResources();
    }, 180);
    return () => clearTimeout(timer);
  }, [loadCategoryResources]);

  if (!hub) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#F5F7FA] dark:bg-[#0B1221] px-4 py-16">
        <div className="max-w-md w-full bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200 dark:border-slate-700 p-8 text-center">
          <h1 className="text-2xl font-extrabold text-[#101827] dark:text-white">
            Resource Category Not Found
          </h1>
          <a
            href="/resources"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF6B1A] text-white text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Knowledge Hub</span>
          </a>
        </div>
      </div>
    );
  }

  const Icon = HUB_ICON_MAP[hub.icon];
  const filterCategories = availableCategories.length > 0 ? availableCategories : hub.categories;
  const showDifficultyFilter = hub.resourceType === 'tutorial' || hub.resourceType === 'practice';
  const showFormatFilter = hub.resourceType === 'tutorial';

  return (
    <div className="min-h-screen bg-[#F5F7FA] dark:bg-[#0B1221] transition-colors duration-300">
      {/* Header */}
      <section className="bg-white dark:bg-[#101827] border-b border-slate-200/80 dark:border-slate-800 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-6" aria-label="Breadcrumb">
            <a href="/" className="hover:text-[#FF6B1A]">Home</a>
            <ChevronRight className="w-3.5 h-3.5" />
            <a href="/resources" className="hover:text-[#FF6B1A]">Resources</a>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#101827] dark:text-white font-semibold">{hub.title}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <div className="p-2.5 rounded-xl bg-[#14B8A6]/10 text-[#14B8A6]">
                  {Icon && <Icon className="w-6 h-6" />}
                </div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
                  TSO Resource Hub
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101827] dark:text-white">
                {hub.title}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#263244] dark:text-slate-300 leading-relaxed">
                {hub.description}{' '}
                <span className="text-sm text-slate-500 dark:text-slate-400 block sm:inline">
                  Curated by our{' '}
                  <a href="/about" className="font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline">
                    Computer &amp; IT Training Institute in Greater Noida West
                  </a>{' '}
                  serving Noida learners.
                </span>
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={`Search ${hub.title.toLowerCase()}...`}
                aria-label={`Search ${hub.title}`}
                className="w-full pl-10 pr-9 py-3 rounded-xl bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF6B1A]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setPage(1);
                  }}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Filters */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-6 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap gap-2">
              {['All', ...filterCategories].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setPage(1);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#FF6B1A] text-white'
                      : 'bg-[#F5F7FA] dark:bg-[#151F32] text-[#263244] dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#FF6B1A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {(showDifficultyFilter || showFormatFilter) && (
              <div className="flex flex-wrap items-center gap-2.5">
                {showDifficultyFilter && (
                  <select
                    value={selectedDifficulty}
                    onChange={(e) => {
                      setSelectedDifficulty(e.target.value);
                      setPage(1);
                    }}
                    aria-label="Filter by difficulty"
                    className="px-3 py-1.5 rounded-lg bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#101827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF6B1A]"
                  >
                    <option value="all">All Levels</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                )}

                {showFormatFilter && (
                  <select
                    value={selectedFormat}
                    onChange={(e) => {
                      setSelectedFormat(e.target.value);
                      setPage(1);
                    }}
                    aria-label="Filter by format"
                    className="px-3 py-1.5 rounded-lg bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#101827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF6B1A]"
                  >
                    <option value="all">All Formats</option>
                    <option value="Article">Article</option>
                    <option value="Video">Video</option>
                  </select>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Listing Body */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {error && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between gap-4">
            <span>{error}</span>
            <button
              type="button"
              onClick={loadCategoryResources}
              className="font-bold underline cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-slate-600 dark:text-slate-400">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#101827] dark:text-white">
              Browse {hub.title}
            </h2>
            <p className="mt-0.5">
              Showing <strong className="text-[#101827] dark:text-white">{items.length}</strong>{' '}
              {total > items.length ? `of ${total}` : ''} published resources
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/courses" className="text-xs font-bold text-[#14B8A6] hover:underline">
              Explore Courses
            </a>
            <a href="/resources" className="text-xs font-bold text-[#FF6B1A] hover:underline">
              ← All Resource Hubs
            </a>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-72 rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 p-6 animate-pulse space-y-4"
              >
                <div className="h-32 rounded-xl bg-slate-200 dark:bg-slate-800" />
                <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-3 w-full rounded bg-slate-100 dark:bg-slate-800/70" />
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          /* Empty State */
          <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200 dark:border-slate-700 p-12 text-center">
            <h2 className="text-xl font-extrabold text-[#101827] dark:text-white">
              No resources match these filters
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedDifficulty('all');
                setSelectedFormat('all');
                setPage(1);
              }}
              className="mt-5 px-5 py-2.5 rounded-xl bg-[#FF6B1A] hover:bg-[#e55a0e] text-white text-sm font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <ResourceCard key={item._id || item.slug} resource={item} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-white dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#101827] dark:text-white disabled:opacity-40 hover:border-[#FF6B1A] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <span className="px-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-white dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#101827] dark:text-white disabled:opacity-40 hover:border-[#FF6B1A] cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Bottom Internal Links Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-700/80 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-[#101827] dark:text-white">
              Turn Learning Into Practical Career Skills
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              Explore mentor-led training programs and free career guidance at Talent Shaper&apos;s Orbit, Greater Noida West.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <a
              href="/career-guidance"
              className="px-4 py-2 rounded-xl border border-[#14B8A6] text-xs font-bold text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#14B8A6] hover:text-white transition-colors"
            >
              Career Guidance
            </a>
            <a
              href="/courses"
              className="px-4 py-2 rounded-xl bg-[#FF6B1A] hover:bg-[#e55a0e] text-white text-xs font-bold transition-colors"
            >
              Explore Courses
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
