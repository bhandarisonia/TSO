import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Layers,
  List,
  PlayCircle,
  Share2,
  User,
} from 'lucide-react';
import { resourcesApi, resolveAssetUrl } from '../../services/api';
import { useSeo } from '../../hooks/useSeo';
import {
  SAMPLE_FALLBACK_RESOURCES,
  TYPE_TO_HUB,
  extractHeadings,
  formatResourceDate,
  getResourceDetailHref,
} from '../../data/resourcesConfig';
import MarkdownContent from '../../components/resources/MarkdownContent';
import ResourceCard from '../../components/resources/ResourceCard';

function ShareBar({ title }) {
  const [copied, setCopied] = useState(false);
  const currentUrl = window.location.href;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(title || 'TSO Resource');

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 mr-1">
        <Share2 className="w-3.5 h-3.5 text-[#14B8A6]" />
        Share:
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F7FA] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#101827] dark:text-slate-200 hover:border-[#FF6B1A] cursor-pointer"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-[#14B8A6]" /> : <Copy className="w-3.5 h-3.5" />}
        <span>{copied ? 'Copied' : 'Copy Link'}</span>
      </button>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 rounded-lg bg-[#F5F7FA] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#101827] dark:text-slate-200 hover:border-[#FF6B1A]"
      >
        LinkedIn
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 rounded-lg bg-[#F5F7FA] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#101827] dark:text-slate-200 hover:border-[#FF6B1A]"
      >
        X / Twitter
      </a>
      <a
        href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 rounded-lg bg-[#F5F7FA] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#101827] dark:text-slate-200 hover:border-[#FF6B1A]"
      >
        WhatsApp
      </a>
    </div>
  );
}

export default function ResourceDetailPage({ slug }) {
  const [resource, setResource] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setNotFound(false);
      try {
        const res = await resourcesApi.getBySlug(slug);
        if (!mounted) return;
        setResource(res.resource);
        setRelated(res.related || []);
      } catch {
        if (!mounted) return;
        const sample = SAMPLE_FALLBACK_RESOURCES.find((r) => r.slug === slug);
        if (sample) {
          setResource(sample);
          setRelated([]);
        } else {
          setNotFound(true);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [slug]);

  const hub = resource ? TYPE_TO_HUB[resource.resourceType] : null;
  const headings = useMemo(
    () => extractHeadings(resource?.content || ''),
    [resource?.content]
  );

  const structuredData = useMemo(() => {
    if (!resource) return null;
    const isArticleLike = ['article', 'update', 'tutorial'].includes(resource.resourceType);
    return {
      '@context': 'https://schema.org',
      '@type': isArticleLike ? 'Article' : 'LearningResource',
      headline: resource.seoTitle || resource.title,
      name: resource.title,
      description: resource.seoDescription || resource.description,
      datePublished: resource.publishedAt || resource.createdAt,
      dateModified: resource.updatedAt || resource.publishedAt,
      author: {
        '@type': 'Organization',
        name: resource.author || "Talent Shaper's Orbit",
      },
    };
  }, [resource]);

  useSeo({
    title: resource ? resource.seoTitle || resource.title : 'Resource Details',
    description: resource ? resource.seoDescription || resource.description : '',
    canonicalPath: resource ? getResourceDetailHref(resource) : `/resources/${slug}`,
    image: resource?.featuredImage || resource?.thumbnail,
    type: resource?.resourceType === 'article' ? 'article' : 'website',
    structuredData,
  });

  if (loading) {
    return (
      <div className="min-h-[65vh] bg-[#F5F7FA] dark:bg-[#0B1221] py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
          <div className="h-6 w-48 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-12 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-72 w-full rounded-2xl bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    );
  }

  if (notFound || !resource) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center bg-[#F5F7FA] dark:bg-[#0B1221] px-4 py-16">
        <div className="max-w-md w-full bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200 dark:border-slate-700 p-8 text-center">
          <h1 className="text-2xl font-extrabold text-[#101827] dark:text-white">
            Resource Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            This resource may have been moved or is not yet published.
          </p>
          <a
            href="/resources"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF6B1A] text-white text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Resources</span>
          </a>
        </div>
      </div>
    );
  }

  const heroImage = resolveAssetUrl(resource.featuredImage || resource.thumbnail);
  const logoSrc = resolveAssetUrl(resource.logoUrl);
  const fileHref = resolveAssetUrl(resource.fileUrl);
  const dateStr = formatResourceDate(resource.publishedAt || resource.createdAt);

  // ── AI TOOL DETAIL VIEW ──
  if (resource.resourceType === 'ai-tool') {
    return (
      <div className="min-h-screen bg-[#F5F7FA] dark:bg-[#0B1221]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-6" aria-label="Breadcrumb">
            <a href="/" className="hover:text-[#FF6B1A]">Home</a>
            <ChevronRight className="w-3.5 h-3.5" />
            <a href="/resources" className="hover:text-[#FF6B1A]">Resources</a>
            <ChevronRight className="w-3.5 h-3.5" />
            <a href="/resources/ai-discovery" className="hover:text-[#FF6B1A]">AI Discovery</a>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#101827] dark:text-white font-semibold">{resource.title}</span>
          </nav>

          <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-10 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-start gap-4">
                {logoSrc ? (
                  <img
                    src={logoSrc}
                    alt={`${resource.title} logo`}
                    decoding="async"
                    className="w-16 h-16 rounded-2xl object-contain bg-slate-50 dark:bg-slate-800 p-2 border border-slate-200 dark:border-slate-700"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-[#14B8A6]/10 text-[#14B8A6] flex items-center justify-center flex-shrink-0">
                    <Bot className="w-8 h-8" />
                  </div>
                )}
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#14B8A6]/10 text-[#0D9488] dark:text-[#14B8A6]">
                    {resource.category}
                  </span>
                  <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#101827] dark:text-white">
                    {resource.title}
                  </h1>
                  {resource.pricingType && (
                    <p className="mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Pricing: {resource.pricingType}
                    </p>
                  )}
                </div>
              </div>

              {resource.externalUrl && (
                <a
                  href={resource.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF6B1A] hover:bg-[#e55a0e] text-white font-bold text-sm shadow-sm flex-shrink-0"
                >
                  <span>Visit Official Website</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>

            <div className="py-8 space-y-8">
              <div>
                <h2 className="text-lg font-extrabold text-[#101827] dark:text-white mb-2">
                  Overview
                </h2>
                <p className="text-base text-[#263244] dark:text-slate-300 leading-relaxed">
                  {resource.description}
                </p>
                {resource.content && (
                  <div className="mt-4">
                    <MarkdownContent content={resource.content} />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {resource.features?.length > 0 && (
                  <div className="rounded-xl bg-[#F5F7FA] dark:bg-[#0F172A] p-6 border border-slate-200/70 dark:border-slate-800">
                    <h2 className="text-base font-extrabold text-[#101827] dark:text-white mb-4">
                      Key Capabilities
                    </h2>
                    <ul className="space-y-2.5">
                      {resource.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-[#263244] dark:text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-[#14B8A6] flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {resource.useCases?.length > 0 && (
                  <div className="rounded-xl bg-[#F5F7FA] dark:bg-[#0F172A] p-6 border border-slate-200/70 dark:border-slate-800">
                    <h2 className="text-base font-extrabold text-[#101827] dark:text-white mb-4">
                      Common Learning &amp; Work Use Cases
                    </h2>
                    <ul className="space-y-2.5">
                      {resource.useCases.map((uc) => (
                        <li key={uc} className="flex items-start gap-2.5 text-sm text-[#263244] dark:text-slate-300">
                          <ArrowRight className="w-4 h-4 text-[#FF6B1A] flex-shrink-0 mt-0.5" />
                          <span>{uc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-extrabold text-[#101827] dark:text-white mb-6">
                More AI Tools to Explore
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((item) => (
                  <ResourceCard key={item._id || item.slug} resource={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── GUIDE & PRACTICE DETAIL VIEW ──
  if (resource.resourceType === 'guide' || resource.resourceType === 'practice') {
    return (
      <div className="min-h-screen bg-[#F5F7FA] dark:bg-[#0B1221]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-6" aria-label="Breadcrumb">
            <a href="/" className="hover:text-[#FF6B1A]">Home</a>
            <ChevronRight className="w-3.5 h-3.5" />
            <a href="/resources" className="hover:text-[#FF6B1A]">Resources</a>
            <ChevronRight className="w-3.5 h-3.5" />
            {hub && (
              <>
                <a href={hub.href} className="hover:text-[#FF6B1A]">{hub.title}</a>
                <ChevronRight className="w-3.5 h-3.5" />
              </>
            )}
            <span className="text-[#101827] dark:text-white font-semibold">{resource.title}</span>
          </nav>

          <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
            {heroImage && (
              <div className="h-56 sm:h-72 bg-slate-900 overflow-hidden">
                <img
                  src={heroImage}
                  alt={resource.title}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#14B8A6]/10 text-[#0D9488] dark:text-[#14B8A6]">
                  {resource.category}
                </span>
                {resource.fileType && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-[#101827] dark:text-slate-200">
                    Format: {resource.fileType}
                    {resource.fileSize ? ` (${resource.fileSize})` : ''}
                  </span>
                )}
                {resource.difficulty && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {resource.difficulty}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101827] dark:text-white">
                {resource.title}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#263244] dark:text-slate-300 leading-relaxed">
                {resource.description}
              </p>

              {fileHref && (
                <div className="mt-6 p-5 rounded-xl bg-[#F5F7FA] dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#14B8A6]/10 text-[#14B8A6]">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#101827] dark:text-white">
                        Ready to Download ({resource.fileType || 'File'})
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {resource.fileSize ? `File size: ${resource.fileSize}` : 'Verified educational file'}
                      </p>
                    </div>
                  </div>
                  <a
                    href={fileHref}
                    download
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#FF6B1A] hover:bg-[#e55a0e] text-white text-sm font-bold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resource</span>
                  </a>
                </div>
              )}

              {resource.content && (
                <div className="mt-8">
                  <MarkdownContent content={resource.content} />
                </div>
              )}

              {resource.steps?.length > 0 && (
                <div className="mt-8 space-y-4">
                  <h2 className="text-xl font-extrabold text-[#101827] dark:text-white">
                    Exercise Tasks
                  </h2>
                  {resource.steps.map((step, idx) => (
                    <div
                      key={step.title}
                      className="p-5 rounded-xl bg-[#F5F7FA] dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800"
                    >
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF6B1A]">
                        Task {idx + 1}
                      </span>
                      <h3 className="mt-1 text-base font-bold text-[#101827] dark:text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#263244] dark:text-slate-300">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-extrabold text-[#101827] dark:text-white mb-6">
                Related {hub?.title || 'Resources'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((item) => (
                  <ResourceCard key={item._id || item.slug} resource={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── ARTICLE, TUTORIAL, & DIGITAL PULSE DETAIL VIEW ──
  const isTutorial = resource.resourceType === 'tutorial';

  return (
    <div className="min-h-screen bg-[#F5F7FA] dark:bg-[#0B1221]">
      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <nav className="flex items-center flex-wrap gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-6" aria-label="Breadcrumb">
          <a href="/" className="hover:text-[#FF6B1A]">Home</a>
          <ChevronRight className="w-3.5 h-3.5" />
          <a href="/resources" className="hover:text-[#FF6B1A]">Resources</a>
          <ChevronRight className="w-3.5 h-3.5" />
          {hub && (
            <>
              <a href={hub.href} className="hover:text-[#FF6B1A]">{hub.title}</a>
              <ChevronRight className="w-3.5 h-3.5" />
            </>
          )}
          <span className="text-[#101827] dark:text-white font-semibold line-clamp-1">{resource.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Content */}
          <div className="lg:col-span-8 bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
            {heroImage && (
              <div className="h-60 sm:h-80 bg-slate-900 overflow-hidden">
                <img
                  src={heroImage}
                  alt={resource.title}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#14B8A6]/10 text-[#0D9488] dark:text-[#14B8A6]">
                  {resource.category}
                </span>
                {isTutorial && resource.tutorialFormat && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#FF6B1A]/10 text-[#FF6B1A]">
                    <PlayCircle className="w-3.5 h-3.5" />
                    {resource.tutorialFormat}
                  </span>
                )}
                {resource.difficulty && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-[#101827] dark:text-slate-200">
                    <Layers className="w-3.5 h-3.5 text-[#14B8A6]" />
                    {resource.difficulty}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101827] dark:text-white leading-tight">
                {resource.title}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {resource.description}
              </p>

              {/* Metadata row */}
              <div className="mt-6 pb-6 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                  {resource.author && (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#101827] dark:text-slate-200">
                      <User className="w-3.5 h-3.5 text-[#14B8A6]" />
                      {resource.author}
                    </span>
                  )}
                  {dateStr && (
                    <time dateTime={resource.publishedAt || resource.createdAt} className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#14B8A6]" />
                      {dateStr}
                    </time>
                  )}
                  {(resource.duration || resource.readingTime) && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#14B8A6]" />
                      {resource.duration || resource.readingTime}
                    </span>
                  )}
                </div>

                <ShareBar title={resource.title} />
              </div>

              {/* Optional Video Embed for Video Tutorials */}
              {isTutorial && resource.videoUrl && (
                <div className="mt-8 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-black aspect-video">
                  <iframe
                    src={resource.videoUrl}
                    title={resource.title}
                    className="w-full h-full"
                    allowFullScreen
                  />
                </div>
              )}

              {/* Article / Update Body */}
              {resource.content && (
                <div className="mt-8">
                  <MarkdownContent content={resource.content} />
                </div>
              )}

              {/* Tutorial Step-by-Step Content */}
              {isTutorial && resource.steps?.length > 0 && (
                <div className="mt-10 space-y-5">
                  <h2 className="text-2xl font-extrabold text-[#101827] dark:text-white">
                    Step-by-Step Walkthrough
                  </h2>
                  {resource.steps.map((step, idx) => (
                    <div
                      key={step.title}
                      className="rounded-xl bg-[#F5F7FA] dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 p-6"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="w-7 h-7 rounded-full bg-[#FF6B1A] text-white text-xs font-extrabold flex items-center justify-center flex-shrink-0">
                          {idx + 1}
                        </span>
                        <h3 className="text-lg font-bold text-[#101827] dark:text-white">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm sm:text-base text-[#263244] dark:text-slate-300 leading-relaxed pl-10">
                        {step.description}
                      </p>
                      {step.codeSnippet && (
                        <pre className="mt-4 ml-10 p-4 rounded-xl bg-[#101827] text-slate-100 text-xs sm:text-sm font-mono overflow-x-auto">
                          <code>{step.codeSnippet}</code>
                        </pre>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {resource.tags?.length > 0 && (
                <div className="mt-10 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
                  {resource.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#F5F7FA] dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar: Table of Contents & Related Hub CTA */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            {headings.length > 0 && (
              <div className="bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <List className="w-4 h-4 text-[#14B8A6]" />
                  <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#101827] dark:text-white">
                    Table of Contents
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm">
                  {headings.map((h) => (
                    <li key={h.id} className={h.level === 3 ? 'pl-4' : ''}>
                      <a
                        href={`#${h.id}`}
                        className="text-[#263244] dark:text-slate-300 hover:text-[#FF6B1A] transition-colors block leading-snug"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-[#101827] text-white rounded-2xl p-6 border border-slate-800">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#14B8A6]">
                Build Practical Skills
              </span>
              <h3 className="mt-2 text-lg font-extrabold">
                Want Guided Training With TSO Mentors?
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Explore hands-on courses in AI Tools, Software Development, Digital Marketing, Design, and Languages.
              </p>
              <a
                href="/courses"
                className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF6B1A] hover:bg-[#e55a0e] text-white text-xs font-bold transition-colors"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </aside>
        </div>

        {/* Related Resources */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl font-extrabold text-[#101827] dark:text-white mb-6">
              Related {hub?.title || 'Resources'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <ResourceCard key={item._id || item.slug} resource={item} />
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
