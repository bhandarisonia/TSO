import { useLayoutEffect } from 'react';
import { CANONICAL_ORIGIN } from '../data/seoData';

function upsertMetaTag(selector, attrName, attrValue, content) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content || '');
}

function removeMetaTag(selector) {
  document.head.querySelectorAll(selector).forEach((tag) => tag.remove());
}

function removeLinkTag(rel) {
  document.head.querySelectorAll(`link[rel="${rel}"]`).forEach((tag) => tag.remove());
}

function upsertLinkTag(rel, href) {
  const existing = Array.from(document.head.querySelectorAll(`link[rel="${rel}"]`));
  const tag = existing[0] || document.createElement('link');
  existing.slice(1).forEach((dup) => dup.remove());
  if (!existing[0]) {
    tag.setAttribute('rel', rel);
    document.head.appendChild(tag);
  }
  tag.setAttribute('href', href);
}

export function normalizeCanonicalPath(rawPath) {
  const pathOnly = String(rawPath || '').split('#')[0].split('?')[0].trim();
  if (!pathOnly || pathOnly === '/' || pathOnly === '/index.html') {
    return '/';
  }
  const withLeadingSlash = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
  return withLeadingSlash.replace(/\/+$/, '') || '/';
}

export function buildCanonicalUrl(canonicalPath) {
  return `${CANONICAL_ORIGIN}${normalizeCanonicalPath(canonicalPath)}`;
}

/**
 * Updates document title, meta description, keywords, robots, canonical URL,
 * Open Graph / Twitter tags, and JSON-LD structured data.
 */
export function useSeo({
  title,
  description,
  keywords,
  canonicalPath,
  image,
  type = 'website',
  robots = 'index, follow',
  structuredData = null,
}) {
  useLayoutEffect(() => {
    const baseTitle = "Talent Shaper's Orbit";
    const fullTitle = title
      ? title.includes(baseTitle) || /\bTSO\b/.test(title)
        ? title
        : `${title} | ${baseTitle}`
      : baseTitle;
    document.title = fullTitle;

    const desc =
      description ||
      "Talent Shaper's Orbit is an IT & Computer Training Institute in Greater Noida West & Noida for spoken English, web development, digital marketing, computer & AI tools.";

    const isNoindex = String(robots || '').toLowerCase().includes('noindex');
    const resolvedPath = canonicalPath || window.location.pathname;
    const canonicalUrl = buildCanonicalUrl(resolvedPath);

    const ogImage = image
      ? /^https?:\/\//i.test(image)
        ? image
        : `${CANONICAL_ORIGIN}${image.startsWith('/') ? image : `/${image}`}`
      : `${CANONICAL_ORIGIN}/tso-logo.jpg`;

    upsertMetaTag('meta[name="description"]', 'name', 'description', desc);
    if (keywords) {
      upsertMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    } else {
      removeMetaTag('meta[name="keywords"]');
    }
    upsertMetaTag('meta[name="robots"]', 'name', 'robots', robots);

    upsertMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', baseTitle);
    upsertMetaTag('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN');
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', desc);
    upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);

    upsertMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', desc);
    upsertMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    if (isNoindex) {
      removeLinkTag('canonical');
      removeMetaTag('meta[property="og:url"]');
    } else {
      upsertLinkTag('canonical', canonicalUrl);
      upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    }

    const jsonLdId = 'tso-dynamic-structured-data';
    const existingScript = document.getElementById(jsonLdId);
    if (structuredData && !isNoindex) {
      const script = existingScript || document.createElement('script');
      script.id = jsonLdId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, keywords, canonicalPath, image, type, robots, structuredData]);
}
