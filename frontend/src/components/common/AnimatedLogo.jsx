import React from 'react';

/**
 * Displays the official Talent Shaper's Orbit (TSO) logo (/tso-logo.jpg)
 * cleanly aligned on Light & Dark backgrounds, with an expanding
 * Orange-to-Teal orbital accent line on hover.
 */
export default function AnimatedLogo({
  forceLight = false,
  className = '',
  imgClassName = 'h-11',
}) {
  return (
    <div
      className={`group/logo relative inline-flex items-center select-none ${className}`}
      aria-label="Talent Shaper's Orbit"
    >
      <img
        src="/tso-logo.jpg"
        alt="Talent Shaper's Orbit (TSO)"
        className={`${imgClassName} w-auto object-contain transition-transform duration-300 group-hover/logo:scale-[1.03] ${
          forceLight
            ? 'invert hue-rotate-180 mix-blend-screen brightness-110'
            : 'mix-blend-multiply dark:invert dark:hue-rotate-180 dark:mix-blend-screen dark:brightness-110'
        }`}
        loading="eager"
        decoding="async"
      />
      {/* Sleek Expanding Brand Accent Line on Hover */}
      <span
        className="absolute -bottom-1.5 left-0 h-[2px] w-0 group-hover/logo:w-full bg-gradient-to-r from-[#F97316] via-[#14B8A6] to-transparent rounded-full transition-all duration-300"
        aria-hidden="true"
      />
    </div>
  );
}
