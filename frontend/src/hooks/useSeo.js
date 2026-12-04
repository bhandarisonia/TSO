import { useEffect } from 'react';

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
  const tag = document.head.querySelector(selector);
  if (tag) tag.remove();
}

function upsertLinkTag(rel, href) {
  let tag = document.head.querySelector(`link[rel="${rel}"]`);
  if (!tag) {
    tag = document.createElement('link');
    tag.setAttribute('rel', rel);
    document.head.appendChild(tag);
  }
  tag.setAttribute('href', href);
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
  useEffect(() => {
    const baseTitle = "Talent Shaper's Orbit";
    const fullTitle = title
      ? title.includes(baseTitle)
        ? title
        : `${title} | ${baseTitle}`
      : baseTitle;
    document.title = fullTitle;

    const desc =
      description ||
      "Talent Shaper's Orbit is a practical computer institute in Greater Noida West offering training in AI tools, web development, digital marketing, basic computers, graphic design, and languages.";

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${canonicalPath || window.location.pathname}`;
    const ogImage = image
      ? /^https?:\/\//i.test(image)
        ? image
        : `${origin}${image}`
      : `${origin}/tso-logo.jpg`;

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
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);

    upsertMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', desc);
    upsertMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    upsertLinkTag('canonical', canonicalUrl);

    const jsonLdId = 'tso-dynamic-structured-data';
    const existingScript = document.getElementById(jsonLdId);
    if (structuredData) {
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
