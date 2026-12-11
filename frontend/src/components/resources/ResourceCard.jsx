import React from 'react';
import {
  ArrowRight,
  Bot,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  PlayCircle,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { resolveAssetUrl } from '../../services/api';
import { formatResourceDate, getResourceDetailHref } from '../../data/resourcesConfig';
import { courseImagesBySlug } from '../../data/courseImages';
import aiWorkflowsImg from '../../assets/resources/ai-workflows.webp';
import modernAiWorkImg from '../../assets/resources/modern-ai-work.webp';
import webCssDesignImg from '../../assets/resources/web-css-design.webp';
import videoEditingImg from '../../assets/resources/video-editing.webp';

const RESOURCE_IMAGE_POOL = [
  aiWorkflowsImg,
  modernAiWorkImg,
  webCssDesignImg,
  videoEditingImg,
  courseImagesBySlug['software-development'],
  courseImagesBySlug['digital-marketing'],
  courseImagesBySlug['graphic-video-design'],
  courseImagesBySlug['basic-computer'],
  courseImagesBySlug['english-language'],
  courseImagesBySlug['french-language'],
  courseImagesBySlug['german-language'],
];

function hashSlug(str = '') {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function getFallbackResourceImage(resource) {
  const slug = String(resource?.slug || '').toLowerCase();
  const text = `${slug} ${resource?.category || ''} ${resource?.title || ''}`.toLowerCase();

  if (slug.includes('structured-context') || text.includes('workflow') || text.includes('context')) {
    return aiWorkflowsImg;
  }
  if (slug.includes('ai-tools-changing-work') || text.includes('changing the way we work')) {
    return modernAiWorkImg;
  }
  if (
    resource?.resourceType === 'ai-tool' ||
    text.includes('chatgpt') ||
    text.includes('prompt')
  ) {
    return courseImagesBySlug['ai-tools'];
  }
  if (
    text.includes('css') ||
    text.includes('responsive') ||
    text.includes('html') ||
    /\bui\b/.test(text)
  ) {
    return webCssDesignImg;
  }
  if (text.includes('market') || text.includes('seo') || text.includes('ads') || text.includes('growth')) {
    return courseImagesBySlug['digital-marketing'];
  }
  if (text.includes('video') || text.includes('premiere') || text.includes('pacing') || text.includes('motion')) {
    return videoEditingImg;
  }
  if (text.includes('design') || text.includes('graphic') || text.includes('figma')) {
    return courseImagesBySlug['graphic-video-design'];
  }
  if (text.includes('english')) return courseImagesBySlug['english-language'];
  if (text.includes('french')) return courseImagesBySlug['french-language'];
  if (text.includes('german')) return courseImagesBySlug['german-language'];
  if (text.includes('computer') || text.includes('excel') || text.includes('office')) {
    return courseImagesBySlug['basic-computer'];
  }

  return RESOURCE_IMAGE_POOL[hashSlug(slug || text) % RESOURCE_IMAGE_POOL.length];
}

function TypePlaceholder({ resourceType, category }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#101827] to-[#1D2B44] flex flex-col justify-between p-5 text-white">
      <div className="flex items-center justify-between">
        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#14B8A6]/20 text-[#14B8A6] border border-[#14B8A6]/30">
          {category}
        </span>
        <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B1A]" />
      </div>
      <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
        TSO {resourceType?.replace('-', ' ')}
      </div>
    </div>
  );
}

export default function ResourceCard({ resource }) {
  const detailHref = getResourceDetailHref(resource);
  const rawImage = resource.featuredImage || resource.thumbnail;
  const isCustomImage =
    Boolean(rawImage) &&
    !rawImage.startsWith('/uploads/images/') &&
    !rawImage.toLowerCase().endsWith('.svg');
  const imageSrc = isCustomImage ? resolveAssetUrl(rawImage) : getFallbackResourceImage(resource);
  const logoSrc = resolveAssetUrl(resource.logoUrl);
  const fileHref = resolveAssetUrl(resource.fileUrl);
  const dateStr = formatResourceDate(resource.publishedAt || resource.createdAt);

  // ── AI Tool Card Layout ──
  if (resource.resourceType === 'ai-tool') {
    return (
      <article className="group flex flex-col bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 hover:border-[#FF6B1A]/50 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden">
        <a href={detailHref} className="relative block h-44 overflow-hidden bg-slate-100 dark:bg-slate-900">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={`${resource.title} — ${resource.focusKeyword || resource.category} | Talent Shaper's Orbit`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
          ) : (
            <TypePlaceholder resourceType={resource.resourceType} category={resource.category} />
          )}

          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 dark:bg-[#101827]/90 text-[#101827] dark:text-white shadow-sm">
              {resource.category}
            </span>
            {resource.isSample && (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 shadow-sm">
                Sample
              </span>
            )}
          </div>
        </a>

        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center gap-3 min-w-0 mb-3">
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={`${resource.title} logo`}
                loading="lazy"
                decoding="async"
                className="w-10 h-10 rounded-xl object-contain bg-slate-50 dark:bg-slate-800 p-1.5 border border-slate-200 dark:border-slate-700 flex-shrink-0"
              />
            ) : (
              <div className="w-10 h-10 rounded-xl bg-[#14B8A6]/10 dark:bg-[#14B8A6]/15 text-[#14B8A6] flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5" />
              </div>
            )}
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#14B8A6] block truncate">
                {resource.category}
              </span>
              <h3 className="text-lg font-extrabold text-[#101827] dark:text-white group-hover:text-[#FF6B1A] transition-colors truncate">
                <a href={detailHref}>{resource.title}</a>
              </h3>
            </div>
          </div>

          <p className="text-sm text-[#263244] dark:text-slate-300 leading-relaxed flex-1">
            {resource.description}
          </p>

          {resource.pricingType && (
            <div className="mt-4">
              <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-[#263244] dark:text-slate-300">
                {resource.pricingType}
              </span>
            </div>
          )}

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between gap-3">
            <a
              href={detailHref}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101827] dark:text-slate-200 hover:text-[#FF6B1A] transition-colors"
            >
              <span>Tool Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            {resource.externalUrl && (
              <a
                href={resource.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FF6B1A] hover:bg-[#e55a0e] text-white text-xs font-bold transition-colors"
              >
                <span>Official Site</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  // ── Guide & Practice Card Layout ──
  if (resource.resourceType === 'guide' || resource.resourceType === 'practice') {
    const isGuide = resource.resourceType === 'guide';
    return (
      <article className="group flex flex-col bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 hover:border-[#FF6B1A]/50 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden">
        {imageSrc && (
          <a href={detailHref} className="block h-44 overflow-hidden bg-slate-100 dark:bg-slate-900">
            <img
              src={imageSrc}
              alt={`${resource.title} — ${resource.focusKeyword || resource.category} | Talent Shaper's Orbit`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
          </a>
        )}
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-[#14B8A6]/10 text-[#14B8A6]">
                {isGuide ? <BookOpen className="w-4 h-4" /> : <FolderOpen className="w-4 h-4" />}
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#14B8A6]">
                {resource.category}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {resource.fileType && (
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-[#101827] dark:text-slate-200">
                  {resource.fileType}
                </span>
              )}
              {resource.isSample && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                  Sample
                </span>
              )}
            </div>
          </div>

          <h3 className="text-lg font-extrabold text-[#101827] dark:text-white group-hover:text-[#FF6B1A] transition-colors">
            <a href={detailHref}>{resource.title}</a>
          </h3>

          <p className="mt-2 text-sm text-[#263244] dark:text-slate-300 leading-relaxed flex-1">
            {resource.description}
          </p>

          {(resource.difficulty || resource.duration) && (
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
              {resource.difficulty && (
                <span className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 font-medium">
                  {resource.difficulty}
                </span>
              )}
              {resource.duration && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#14B8A6]" />
                  {resource.duration}
                </span>
              )}
            </div>
          )}

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between gap-3">
            <a
              href={detailHref}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101827] dark:text-slate-200 hover:text-[#FF6B1A] transition-colors"
            >
              <span>{isGuide ? 'View Guide' : 'View Material'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            {fileHref && (
              <a
                href={fileHref}
                download
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FF6B1A] hover:bg-[#e55a0e] text-white text-xs font-bold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download{resource.fileType ? ` ${resource.fileType}` : ''}</span>
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  // ── Article, Tutorial, & Digital Pulse Update Card Layout ──
  return (
    <article className="group flex flex-col bg-white dark:bg-[#151F32] rounded-2xl border border-slate-200/90 dark:border-slate-700/80 hover:border-[#FF6B1A]/50 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden">
      <a href={detailHref} className="relative block h-44 overflow-hidden bg-slate-100 dark:bg-slate-900">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={`${resource.title} — ${resource.focusKeyword || resource.category} | Talent Shaper's Orbit`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        ) : (
          <TypePlaceholder resourceType={resource.resourceType} category={resource.category} />
        )}

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 dark:bg-[#101827]/90 text-[#101827] dark:text-white shadow-sm">
            {resource.category}
          </span>
          {resource.isFeatured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FF6B1A] text-white shadow-sm">
              <Sparkles className="w-3 h-3" />
              Featured
            </span>
          )}
          {resource.isSample && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">
              Sample
            </span>
          )}
        </div>

        {resource.resourceType === 'tutorial' && resource.tutorialFormat && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#101827]/85 text-white text-[11px] font-bold">
            {resource.tutorialFormat === 'Video' ? (
              <PlayCircle className="w-3.5 h-3.5 text-[#FF6B1A]" />
            ) : (
              <FileText className="w-3.5 h-3.5 text-[#14B8A6]" />
            )}
            {resource.tutorialFormat}
          </span>
        )}
      </a>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-2.5">
          {dateStr && (
            <time dateTime={resource.publishedAt || resource.createdAt} className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#14B8A6]" />
              {dateStr}
            </time>
          )}
          {(resource.readingTime || resource.duration) && (
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#14B8A6]" />
              {resource.duration || resource.readingTime}
            </span>
          )}
          {resource.difficulty && (
            <span className="px-2 py-0.5 rounded bg-teal-50 dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] font-semibold">
              {resource.difficulty}
            </span>
          )}
        </div>

        <h3 className="text-lg font-extrabold text-[#101827] dark:text-white group-hover:text-[#FF6B1A] transition-colors leading-snug">
          <a href={detailHref}>{resource.title}</a>
        </h3>

        <p className="mt-2.5 text-sm text-[#263244] dark:text-slate-300 leading-relaxed flex-1 line-clamp-3">
          {resource.description}
        </p>

        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between">
          <a
            href={detailHref}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6B1A] hover:text-[#e55a0e] group-hover:gap-2 transition-all"
          >
            <span>
              {resource.resourceType === 'tutorial' ? 'View Tutorial' : 'Read More'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          {resource.author && (
            <span className="text-[11px] font-medium text-slate-400 truncate max-w-[140px]">
              {resource.author}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
