import React, { useRef } from 'react';
import {
  Newspaper,
  GraduationCap,
  Bot,
  BookOpen,
  Zap,
  FolderOpen,
  ArrowRight,
} from 'lucide-react';
import { resourcesData } from './navigationData';

const iconMap = {
  Newspaper,
  GraduationCap,
  Bot,
  BookOpen,
  Zap,
  FolderOpen,
};

function MegaMenuItem({ resource, onClose, itemRef, onKeyDown }) {
  const IconComponent = iconMap[resource.icon] || Newspaper;
  return (
    <a
      ref={itemRef}
      href={resource.href}
      onClick={onClose}
      onKeyDown={onKeyDown}
      role="menuitem"
      className="group flex items-start gap-3.5 p-3 rounded-xl border border-transparent hover:border-[#FF6B1A]/25 hover:bg-[#FF6B1A]/[0.04] dark:hover:bg-[#FF6B1A]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] transition-all duration-150"
    >
      <div className="p-2.5 rounded-lg bg-[#14B8A6]/10 dark:bg-[#14B8A6]/15 text-[#14B8A6] group-hover:bg-[#FF6B1A] group-hover:text-white transition-colors duration-150 flex-shrink-0 mt-0.5">
        <IconComponent className="w-4 h-4" />
      </div>
      <div className="min-w-0">
        <h4 className="text-[13px] font-bold text-[#101827] dark:text-white group-hover:text-[#FF6B1A] transition-colors leading-snug">
          {resource.name}
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 leading-relaxed">
          {resource.description}
        </p>
      </div>
    </a>
  );
}

export default function ResourcesMegaMenu({ isOpen, onClose, cardRef, onCardLeave }) {
  const itemRefs = useRef([]);

  if (!isOpen) return null;

  const totalItems = resourcesData.column1.length + resourcesData.column2.length;

  const handleItemKeyDown = (index, event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (index + 1) % totalItems;
      itemRefs.current[next]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = (index - 1 + totalItems) % totalItems;
      itemRefs.current[prev]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      itemRefs.current[totalItems - 1]?.focus();
    } else if (event.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div
      className="pointer-events-none absolute top-full left-0 right-0 w-full z-50"
      role="region"
      aria-label="Resources Mega Menu"
    >
      <div className="max-w-4xl mx-auto px-4 pointer-events-none">
        <div
          ref={cardRef}
          onMouseLeave={onCardLeave}
          className="pointer-events-auto pt-2"
        >
          <div
            className="bg-white dark:bg-[#151F32] rounded-2xl shadow-[0_18px_45px_rgba(16,24,39,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-200/90 dark:border-slate-700/80 overflow-hidden"
            role="menu"
          >
          {/* Two-column layout */}
          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5">
            {/* Column 1 */}
            <div className="space-y-1.5">
              {resourcesData.column1.map((resource, idx) => (
                <MegaMenuItem
                  key={resource.name}
                  resource={resource}
                  onClose={onClose}
                  itemRef={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onKeyDown={(e) => handleItemKeyDown(idx, e)}
                />
              ))}
            </div>

            {/* Column 2 */}
            <div className="space-y-1.5">
              {resourcesData.column2.map((resource, idx) => {
                const flatIndex = resourcesData.column1.length + idx;
                return (
                  <MegaMenuItem
                    key={resource.name}
                    resource={resource}
                    onClose={onClose}
                    itemRef={(el) => {
                      itemRefs.current[flatIndex] = el;
                    }}
                    onKeyDown={(e) => handleItemKeyDown(flatIndex, e)}
                  />
                );
              })}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="bg-[#F5F7FA] dark:bg-[#101827]/90 px-6 py-3.5 border-t border-slate-200/70 dark:border-slate-700/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <span className="text-xs font-medium text-[#263244] dark:text-slate-300">
              {resourcesData.footerBanner.headline}
            </span>
            <a
              href={resourcesData.footerBanner.linkHref}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6B1A] hover:text-[#e55a0e] group transition-colors"
            >
              <span>{resourcesData.footerBanner.linkText}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
