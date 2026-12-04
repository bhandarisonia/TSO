import React from 'react';
import { CircleUserRound } from 'lucide-react';
import { utilityLinks } from './navigationData';
import { SocialIcon } from '../common/SocialIcons';

export default function UtilityNavbar() {
  return (
    <header className="w-full bg-[#0B1221] text-slate-300 border-b border-slate-800/90 text-xs select-none">
      {/* Subtle Top Brand Accent Strip */}
      <div
        className="h-[2px] w-full bg-gradient-to-r from-[#F97316] via-[#14B8A6] to-[#F97316]"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-9 py-1.5 sm:py-0 sm:h-9 flex items-center justify-between gap-2">
        {/* Left Side: Welcome & Tagline Pill */}
        <div className="flex items-center space-x-2 sm:space-x-3 text-[11px] sm:text-[12px] tracking-wide min-w-0">
          <span className="hidden sm:inline font-medium text-slate-200 truncate">
            {utilityLinks.welcomeMessage}
          </span>

          <span className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#14B8A6] whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-pulse" />
            {utilityLinks.tagline}
          </span>
        </div>

        {/* Right Side: Quick Links & Social Badges */}
        <div className="flex items-center space-x-2.5 sm:space-x-5 text-[11px] sm:text-[12px] flex-shrink-0">
          <a
            href={utilityLinks.aboutUs.href}
            className="relative py-1 font-medium text-slate-300 hover:text-white transition-colors duration-200 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#14B8A6] hover:after:w-full after:transition-all after:duration-200"
          >
            {utilityLinks.aboutUs.label}
          </a>

          <a
            href={utilityLinks.contact.href}
            className="relative py-1 font-medium text-slate-300 hover:text-white transition-colors duration-200 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#14B8A6] hover:after:w-full after:transition-all after:duration-200"
          >
            {utilityLinks.contact.label}
          </a>

          <span className="h-3.5 w-px bg-slate-700/80" aria-hidden="true" />

          {/* Admin Login Pill */}
          <a
            href="/admin"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-md bg-[#009EE3] hover:bg-[#0284C7] text-white font-bold text-[11px] sm:text-xs shadow-xs transition-colors whitespace-nowrap"
          >
            <CircleUserRound className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Login</span>
          </a>

          <span className="h-3.5 w-px bg-slate-700/80 hidden md:block" aria-hidden="true" />

          {/* Social Icon Badges */}
          <div className="hidden md:flex items-center space-x-1.5 text-slate-400">
            {utilityLinks.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 rounded-md bg-white/5 hover:bg-[#F97316]/20 hover:text-[#F97316] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                aria-label={`TSO on ${social.name}`}
              >
                <SocialIcon name={social.name} className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
