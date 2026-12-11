import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ArrowRight,
  Calendar,
  Loader2,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { resourcesApi } from '../../services/api';
import { useSeo } from '../../hooks/useSeo';
import {
  RESOURCES_LANDING_SEO,
  CANONICAL_ORIGIN,
  buildBreadcrumbSchema,
} from '../../data/seoData';
import {
  HUB_ICON_MAP,
  RESOURCE_HUBS,
  SAMPLE_FALLBACK_RESOURCES,
  formatResourceDate,
  getResourceDetailHref,
} from '../../data/resourcesConfig';
import ResourceCard from '../../components/resources/ResourceCard';

const ARTICLE_FILTERS = [
  'All',
  'Artificial Intelligence',
  'Technology',
  'Development',
  'Digital Marketing',
  'Design & Creativity',
  'Computer Education',
  'Languages',
  'Career & Learning',
];

const AI_TOOL_FILTERS = [
  'All',
  'AI Writing & Assistants',
  'AI Image & Design',
  'AI Video',
  'AI Coding',
  'AI Research',
  'AI Productivity',
];

const TUTORIAL_FILTERS = [
  'All',
  'AI Tools',
  'Website Development',
  'Computer Education',
  'Digital Marketing',
  'Graphic Design',
  'Video Editing',
  'Language Learning',
];

export default function ResourcesLandingPage() {
  const resourcesSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: RESOURCES_LANDING_SEO.title,
          description: RESOURCES_LANDING_SEO.description,
          keywords: RESOURCES_LANDING_SEO.keywords,
          url: `${CANONICAL_ORIGIN}/resources`,
          audience: {
            '@type': 'EducationalAudience',
            educationalRole: 'student',
          },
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
          ],
          CANONICAL_ORIGIN
        ),
      ],
    }),
    []
  );

  useSeo({
    ...RESOURCES_LANDING_SEO,
    structuredData: resourcesSchema,
  });

  // Global search state
  const [heroSearch, setHeroSearch] = useState('');
  const [activeSearchQuery, setActiveSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);

  // Stats & featured
  const [stats, setStats] = useState(null);
  const [featured, setFeatured] = useState([]);
  const [usingSampleFallback, setUsingSampleFallback] = useState(false);

  // Latest Knowledge (Articles) with category filter + Load More
  const [articleFilter, setArticleFilter] = useState('All');
  const [articles, setArticles] = useState([]);
  const [articlesPage, setArticlesPage] = useState(1);
  const [articlesHasMore, setArticlesHasMore] = useState(false);
  const [articlesLoading, setArticlesLoading] = useState(true);

  // AI Discovery with search & category filter
  const [aiSearch, setAiSearch] = useState('');
  const [aiFilter, setAiFilter] = useState('All');
  const [aiTools, setAiTools] = useState([]);
  const [aiLoading, setAiLoading] = useState(true);

  // Learning Lab tutorials
  const [tutorialFilter, setTutorialFilter] = useState('All');
  const [tutorials, setTutorials] = useState([]);

  // Skill Guides, Digital Pulse, Practice Zone
  const [guides, setGuides] = useState([]);
  const [updates, setUpdates] = useState([]);
  const [practices, setPractices] = useState([]);
  const [initialLoading, setInitialLoading] = useState(true);

  // Load initial hub sections from Express/MongoDB API
  useEffect(() => {
    let mounted = true;

    async function loadInitial() {
      setInitialLoading(true);
      try {
        const [statsRes, featRes, tutRes, guideRes, updateRes, practiceRes] =
          await Promise.all([
            resourcesApi.getStats(),
            resourcesApi.getFeatured(6),
            resourcesApi.getByType('tutorial', { limit: 6 }),
            resourcesApi.getByType('guide', { limit: 6 }),
            resourcesApi.getByType('update', { limit: 6 }),
            resourcesApi.getByType('practice', { limit: 6 }),
          ]);

        if (!mounted) return;

        const hasDbContent = (statsRes?.totalPublished || 0) > 0;
        setStats(statsRes);
        setUsingSampleFallback(!hasDbContent);

        if (hasDbContent) {
          setFeatured(featRes.items || []);
          setTutorials(tutRes.items || []);
          setGuides(guideRes.items || []);
          setUpdates(updateRes.items || []);
          setPractices(practiceRes.items || []);
        } else {
          setFeatured(SAMPLE_FALLBACK_RESOURCES.filter((r) => r.isFeatured));
          setTutorials(SAMPLE_FALLBACK_RESOURCES.filter((r) => r.resourceType === 'tutorial'));
          setGuides(SAMPLE_FALLBACK_RESOURCES.filter((r) => r.resourceType === 'guide'));
          setUpdates(SAMPLE_FALLBACK_RESOURCES.filter((r) => r.resourceType === 'update'));
          setPractices(SAMPLE_FALLBACK_RESOURCES.filter((r) => r.resourceType === 'practice'));
        }
      } catch {
        if (!mounted) return;
        setUsingSampleFallback(true);
        setFeatured(SAMPLE_FALLBACK_RESOURCES.filter((r) => r.isFeatured));
        setTutorials(SAMPLE_FALLBACK_RESOURCES.filter((r) => r.resourceType === 'tutorial'));
        setGuides(SAMPLE_FALLBACK_RESOURCES.filter((r) => r.resourceType === 'guide'));
        setUpdates(SAMPLE_FALLBACK_RESOURCES.filter((r) => r.resourceType === 'update'));
        setPractices(SAMPLE_FALLBACK_RESOURCES.filter((r) => r.resourceType === 'practice'));
      } finally {
        if (mounted) setInitialLoading(false);
      }
    }

    loadInitial();
    return () => {
      mounted = false;
    };
  }, []);

  // Load Latest Knowledge articles when filter/page changes
  const fetchArticles = useCallback(async (category, pageNum, append) => {
    setArticlesLoading(true);
    try {
      const params = { page: pageNum, limit: 3 };
      if (category && category !== 'All') {
        params.category = category;
      }
      const res = await resourcesApi.getByType('article', params);
      if ((res.total || 0) === 0 && !append && category === 'All') {
        setArticles(SAMPLE_FALLBACK_RESOURCES.filter((r) => r.resourceType === 'article'));
        setArticlesHasMore(false);
      } else {
        setArticles((prev) => (append ? [...prev, ...(res.items || [])] : res.items || []));
        setArticlesHasMore(Boolean(res.hasMore));
      }
    } catch {
      if (!append && category === 'All') {
        setArticles(SAMPLE_FALLBACK_RESOURCES.filter((r) => r.resourceType === 'article'));
      } else if (!append) {
        setArticles([]);
      }
      setArticlesHasMore(false);
    } finally {
      setArticlesLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles(articleFilter, 1, false);
  }, [articleFilter, fetchArticles]);

  // Load AI Tools when search or category filter changes
  useEffect(() => {
    let mounted = true;
    const timer = setTimeout(async () => {
      setAiLoading(true);
      try {
        const params = { limit: 9 };
        if (aiFilter !== 'All') params.category = aiFilter;
        if (aiSearch.trim()) params.q = aiSearch.trim();
        const res = await resourcesApi.getByType('ai-tool', params);
        if (!mounted) return;
        if ((res.total || 0) === 0 && aiFilter === 'All' && !aiSearch.trim()) {
          setAiTools(SAMPLE_FALLBACK_RESOURCES.filter((r) => r.resourceType === 'ai-tool'));
        } else {
          setAiTools(res.items || []);
        }
      } catch {
        if (!mounted) return;
        setAiTools(
          aiFilter === 'All' && !aiSearch.trim()
            ? SAMPLE_FALLBACK_RESOURCES.filter((r) => r.resourceType === 'ai-tool')
            : []
        );
      } finally {
        if (mounted) setAiLoading(false);
      }
    }, 200);

    return () => {
      mounted = false;
      clearTimeout(timer);
    };
  }, [aiFilter, aiSearch]);

  // Load Learning Lab tutorials when topic filter changes
  useEffect(() => {
    let mounted = true;
    async function loadTutorials() {
      try {
        const params = { limit: 6 };
        if (tutorialFilter !== 'All') params.category = tutorialFilter;
        const res = await resourcesApi.getByType('tutorial', params);
        if (!mounted) return;
        if ((res.total || 0) === 0 && tutorialFilter === 'All') {
          setTutorials(SAMPLE_FALLBACK_RESOURCES.filter((r) => r.resourceType === 'tutorial'));
        } else {
          setTutorials(res.items || []);
        }
      } catch {
        if (!mounted) return;
        setTutorials([]);
      }
    }
    loadTutorials();
    return () => {
      mounted = false;
    };
  }, [tutorialFilter]);

  const handleHeroSearchSubmit = async (e) => {
    e.preventDefault();
    const query = heroSearch.trim();
    if (!query) {
      setActiveSearchQuery('');
      setSearchResults([]);
      return;
    }
    setActiveSearchQuery(query);
    setSearchLoading(true);
    try {
      const res = await resourcesApi.search(query, { limit: 12 });
      setSearchResults(res.items || []);
    } catch {
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  const clearHeroSearch = () => {
    setHeroSearch('');
    setActiveSearchQuery('');
    setSearchResults([]);
  };

  const handleLoadMoreArticles = () => {
    const nextPage = articlesPage + 1;
    setArticlesPage(nextPage);
    fetchArticles(articleFilter, nextPage, true);
  };

  return (
    <div className="bg-white dark:bg-[#0B1221] text-[#263244] dark:text-slate-200">
      {/* ── SECTION 1: HERO ── */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0B1221] border-b border-slate-200/80 dark:border-slate-800 py-16 lg:py-24">
        {/* Subtle geometric background accents */}
        <div
          className="absolute inset-0 pointer-events-none opacity-60 dark:opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 88% 18%, rgba(255, 107, 26, 0.10) 0%, transparent 38%), radial-gradient(circle at 12% 82%, rgba(20, 184, 166, 0.11) 0%, transparent 40%)',
          }}
          aria-hidden="true"
        />
        <svg
          className="absolute right-0 top-0 h-full w-1/2 opacity-[0.04] dark:opacity-[0.06] pointer-events-none"
          viewBox="0 0 400 400"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="280" cy="120" r="110" stroke="#101827" strokeWidth="1.5" />
          <circle cx="280" cy="120" r="165" stroke="#14B8A6" strokeWidth="1" strokeDasharray="6 6" />
          <rect x="110" y="210" width="90" height="90" rx="16" stroke="#FF6B1A" strokeWidth="1.5" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#14B8A6]/10 border border-[#14B8A6]/25 text-[11px] font-extrabold uppercase tracking-widest text-[#0D9488] dark:text-[#14B8A6]">
              THE TSO KNOWLEDGE HUB
            </span>

            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#101827] dark:text-white leading-[1.1]">
              Learning Resources for{' '}
              <span className="text-[#FF6B1A]">Students.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#263244] dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Free student study guides, step-by-step tutorials, curated AI tools, blogs, and practice sheets from our{' '}
              <a href="/courses" className="font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline">
                Training Institute in Greater Noida West
              </a>{' '}
              &amp; Noida covering{' '}
              <a href="/courses/english-language" className="font-semibold text-[#FF6B1A] hover:underline">
                Spoken English
              </a>
              ,{' '}
              <a href="/courses/basic-computer" className="font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline">
                Computer Education
              </a>
              , coding, AI, and marketing.
            </p>

            {/* Functional Search Bar */}
            <form
              onSubmit={handleHeroSearchSubmit}
              className="mt-8 max-w-2xl mx-auto flex flex-col sm:flex-row gap-3"
              role="search"
              aria-label="Search TSO Knowledge Hub"
            >
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-[#14B8A6] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search articles, tutorials, tools and learning resources..."
                  aria-label="Search articles, tutorials, tools and learning resources"
                  className="w-full pl-12 pr-10 py-3.5 rounded-xl bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 text-sm sm:text-base text-[#101827] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF6B1A] focus:bg-white dark:focus:bg-[#151F32] transition-all"
                />
                {heroSearch && (
                  <button
                    type="button"
                    onClick={clearHeroSearch}
                    aria-label="Clear search query"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#101827] dark:hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-[#FF6B1A] hover:bg-[#e55a0e] text-white font-bold text-sm shadow-sm hover:shadow-md transition-all cursor-pointer whitespace-nowrap"
              >
                Search Hub
              </button>
            </form>

            {/* Quick Navigation Links */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
              <a
                href="/resources/knowledge-hub"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-700 font-semibold text-[#101827] dark:text-slate-200 hover:border-[#FF6B1A] hover:text-[#FF6B1A] transition-colors"
              >
                <span>Explore Knowledge Hub</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="/resources/ai-discovery"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-700 font-semibold text-[#101827] dark:text-slate-200 hover:border-[#FF6B1A] hover:text-[#FF6B1A] transition-colors"
              >
                <span>Discover AI Tools</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="/resources/learning-lab"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200/80 dark:border-slate-700 font-semibold text-[#101827] dark:text-slate-200 hover:border-[#FF6B1A] hover:text-[#FF6B1A] transition-colors"
              >
                <span>Visit Learning Lab</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Search Results Panel (shown when a search query is submitted) */}
          {activeSearchQuery && (
            <div className="mt-10 rounded-2xl bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <h2 className="text-lg font-extrabold text-[#101827] dark:text-white">
                  Search results for &ldquo;{activeSearchQuery}&rdquo;
                  {!searchLoading && (
                    <span className="ml-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                      ({searchResults.length} found)
                    </span>
                  )}
                </h2>
                <button
                  type="button"
                  onClick={clearHeroSearch}
                  className="text-xs font-bold text-[#FF6B1A] hover:underline cursor-pointer"
                >
                  Close search
                </button>
              </div>

              {searchLoading ? (
                <div className="py-8 flex items-center justify-center gap-2 text-sm text-slate-500">
                  <Loader2 className="w-4 h-4 animate-spin text-[#14B8A6]" />
                  <span>Searching resources...</span>
                </div>
              ) : searchResults.length === 0 ? (
                <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  No published resources matched &ldquo;{activeSearchQuery}&rdquo;. Try another keyword or browse a category below.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {searchResults.map((item) => (
                    <ResourceCard key={item._id || item.slug} resource={item} />
                  ))}
                </div>
              )}
            </div>
          )}

          {usingSampleFallback && !initialLoading && (
            <div className="mt-8 max-w-3xl mx-auto px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-xs sm:text-sm text-amber-900 dark:text-amber-200 text-center">
              Showing clearly marked <strong>Sample Preview</strong> resources because no published records were found in the database yet.
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION 2: EXPLORE RESOURCE CATEGORIES ── */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] dark:bg-[#0F172A] border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
              Resource Categories
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#101827] dark:text-white">
              Everything You Need to Keep Learning.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESOURCE_HUBS.map((hub) => {
              const Icon = HUB_ICON_MAP[hub.icon];
              const dbCount = stats?.countsByType?.[hub.resourceType];
              return (
                <a
                  key={hub.hubSlug}
                  href={hub.href}
                  className="group flex flex-col bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 hover:border-[#FF6B1A]/60 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-[#14B8A6]/10 text-[#14B8A6] group-hover:bg-[#FF6B1A] group-hover:text-white transition-colors">
                      {Icon && <Icon className="w-6 h-6" />}
                    </div>

                    {typeof dbCount === 'number' && dbCount > 0 && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#F5F7FA] dark:bg-slate-800 text-[#101827] dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                        {dbCount} {dbCount === 1 ? 'resource' : 'resources'}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-extrabold text-[#101827] dark:text-white group-hover:text-[#FF6B1A] transition-colors">
                    {hub.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#263244] dark:text-slate-300 leading-relaxed flex-1">
                    {hub.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/70 inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6B1A]">
                    <span>Explore {hub.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: FEATURED RESOURCES ── */}
      {featured.length > 0 && (
        <section className="py-16 lg:py-20 bg-white dark:bg-[#0B1221] border-b border-slate-200/70 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#FF6B1A]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Featured Selection
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#101827] dark:text-white">
                  Handpicked for Curious Minds.
                </h2>
              </div>
              <a
                href="/resources/knowledge-hub"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF6B1A] hover:text-[#e55a0e]"
              >
                <span>View Knowledge Hub</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((item) => (
                <ResourceCard key={item._id || item.slug} resource={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── SECTION 4: LATEST KNOWLEDGE ── */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] dark:bg-[#0F172A] border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
                Knowledge Hub
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#101827] dark:text-white">
                Fresh Ideas. Useful Insights.
              </h2>
            </div>
            <a
              href="/resources/knowledge-hub"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF6B1A] hover:underline"
            >
              <span>All Articles</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {ARTICLE_FILTERS.map((cat) => {
              const active = articleFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setArticleFilter(cat);
                    setArticlesPage(1);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#FF6B1A] text-white shadow-sm'
                      : 'bg-white dark:bg-[#151F32] text-[#263244] dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#FF6B1A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {articlesLoading && articles.length === 0 ? (
            <div className="py-12 flex justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-[#14B8A6]" />
            </div>
          ) : articles.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 p-10 text-center">
              <p className="font-bold text-[#101827] dark:text-white">
                No articles published under {articleFilter} yet.
              </p>
              <button
                type="button"
                onClick={() => setArticleFilter('All')}
                className="mt-4 px-4 py-2 rounded-lg bg-[#FF6B1A] text-white text-xs font-bold cursor-pointer"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((item) => (
                  <ResourceCard key={item._id || item.slug} resource={item} />
                ))}
              </div>

              {articlesHasMore && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={handleLoadMoreArticles}
                    disabled={articlesLoading}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#101827] hover:bg-[#1E293B] dark:bg-[#14B8A6] dark:hover:bg-[#0D9488] text-white text-sm font-bold transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {articlesLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Loading...</span>
                      </>
                    ) : (
                      <span>Load More Articles</span>
                    )}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ── SECTION 5: AI DISCOVERY ── */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#0B1221] border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
                AI Discovery
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#101827] dark:text-white">
                Discover Tools That Expand Your Possibilities.
              </h2>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={aiSearch}
                onChange={(e) => setAiSearch(e.target.value)}
                placeholder="Search AI tools..."
                aria-label="Search AI tools"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF6B1A]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {AI_TOOL_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setAiFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  aiFilter === cat
                    ? 'bg-[#101827] dark:bg-[#14B8A6] text-white'
                    : 'bg-[#F5F7FA] dark:bg-[#151F32] text-[#263244] dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#FF6B1A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {aiLoading ? (
            <div className="py-10 flex justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-[#14B8A6]" />
            </div>
          ) : aiTools.length === 0 ? (
            <div className="rounded-2xl bg-[#F5F7FA] dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 p-8 text-center text-sm text-slate-500">
              No AI tools matched your current filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aiTools.map((tool) => (
                <ResourceCard key={tool._id || tool.slug} resource={tool} />
              ))}
            </div>
          )}

          <div className="mt-8 text-right">
            <a
              href="/resources/ai-discovery"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF6B1A] hover:underline"
            >
              <span>Browse Full AI Discovery Directory</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: LEARNING LAB ── */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] dark:bg-[#0F172A] border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
                Learning Lab
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#101827] dark:text-white">
                Learn Something New, Step by Step.
              </h2>
            </div>
            <a
              href="/resources/learning-lab"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF6B1A] hover:underline"
            >
              <span>Explore All Tutorials</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {TUTORIAL_FILTERS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setTutorialFilter(topic)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  tutorialFilter === topic
                    ? 'bg-[#FF6B1A] text-white'
                    : 'bg-white dark:bg-[#151F32] text-[#263244] dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#FF6B1A]'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

          {tutorials.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200 dark:border-slate-700 p-8 text-center text-sm text-slate-500">
              No tutorials published under {tutorialFilter} yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tutorials.map((tut) => (
                <ResourceCard key={tut._id || tut.slug} resource={tut} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION 7: SKILL GUIDES ── */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#0B1221] border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
                Skill Guides
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#101827] dark:text-white">
                Your Next Skill Starts Here.
              </h2>
            </div>
            <a
              href="/resources/skill-guides"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF6B1A] hover:underline"
            >
              <span>All Skill Guides</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide) => (
              <ResourceCard key={guide._id || guide.slug} resource={guide} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: DIGITAL PULSE ── */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] dark:bg-[#0F172A] border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
                Digital Pulse
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#101827] dark:text-white">
                Stay Connected With What&apos;s Next.
              </h2>
            </div>
            <a
              href="/resources/digital-pulse"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF6B1A] hover:underline"
            >
              <span>All Industry Updates</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {updates.map((upd) => (
              <a
                key={upd._id || upd.slug}
                href={getResourceDetailHref(upd)}
                className="group bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 hover:border-[#FF6B1A]/60 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#14B8A6]/10 text-[#0D9488] dark:text-[#14B8A6]">
                    {upd.category}
                  </span>
                  {upd.publishedAt && (
                    <time
                      dateTime={upd.publishedAt}
                      className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#14B8A6]" />
                      {formatResourceDate(upd.publishedAt)}
                    </time>
                  )}
                </div>
                <h3 className="text-lg font-extrabold text-[#101827] dark:text-white group-hover:text-[#FF6B1A] transition-colors">
                  {upd.title}
                </h3>
                <p className="mt-2 text-sm text-[#263244] dark:text-slate-300 leading-relaxed flex-1">
                  {upd.description}
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/70 inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6B1A]">
                  <span>Read Update</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 9: PRACTICE ZONE ── */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#0B1221] border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
                Practice Zone
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#101827] dark:text-white">
                Knowledge Becomes Powerful When You Practice.
              </h2>
            </div>
            <a
              href="/resources/practice-zone"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF6B1A] hover:underline"
            >
              <span>All Practice Materials</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practices.map((practice) => (
              <ResourceCard key={practice._id || practice.slug} resource={practice} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 10: FINAL CTA ── */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] dark:bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#101827] text-white p-8 sm:p-12 lg:p-14 border border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Ready to Build Your Next Skill?
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
                Explore TSO learning programs and turn your curiosity into practical skills.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 flex-shrink-0">
              <a
                href="/courses"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF6B1A] hover:bg-[#e55a0e] text-white font-bold text-sm shadow-sm transition-colors"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/#lead-form"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm transition-colors"
              >
                <span>Contact TSO</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
