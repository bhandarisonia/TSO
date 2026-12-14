import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import AnimatedLogo from '../common/AnimatedLogo';
import { WhatsAppIcon } from '../common/FloatingContactButtons';
import { SocialIcon } from '../common/SocialIcons';
import { TSO_CONTACT, TSO_SOCIALS, getWhatsAppHref } from '../../data/contactInfo';

const footerLinks = [
  {
    heading: 'Navigate',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Courses', href: '/courses' },
      { label: 'Digital Marketing', href: '/digital-marketing-course-greater-noida' },
      { label: 'Career Guidance', href: '/career-guidance' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'All Resources', href: '/resources' },
      { label: 'Knowledge Hub', href: '/resources/knowledge-hub' },
      { label: 'Learning Lab', href: '/resources/learning-lab' },
      { label: 'AI Discovery', href: '/resources/ai-discovery' },
      { label: 'Skill Guides', href: '/resources/skill-guides' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#101827] text-slate-400 border-t border-slate-800">
      
      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11 lg:py-12 grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-7 lg:gap-8 xl:gap-10">

        {/* Col 1: Brand */}
        <div className="col-span-2 lg:col-span-4 space-y-3.5 sm:space-y-4">
          <a href="/" className="inline-block">
            <AnimatedLogo forceLight imgClassName="h-10 sm:h-11" />
          </a>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
            A practical IT &amp; computer training institute in Greater Noida West serving Noida students with spoken English, coding, digital marketing, and AI tools skills.
          </p>
          {/* Socials */}
          <div className="flex items-center gap-2.5 sm:gap-3 pt-0.5">
            {TSO_SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center hover:bg-[#14B8A6] hover:border-[#14B8A6] hover:text-white transition-all duration-200"
                aria-label={`TSO on ${social.name}`}
                title={`${social.name}: ${social.handle}`}
              >
                <SocialIcon name={social.name} className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Col 2 & 3: Link Groups (Side-by-side 2 cols on mobile, 2 cols each on desktop) */}
        {footerLinks.map(({ heading, links }) => (
          <div key={heading} className="col-span-1 lg:col-span-2 space-y-3 sm:space-y-4">
            <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-slate-200">{heading}</h3>
            <ul className="space-y-2 sm:space-y-2.5">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-xs sm:text-sm hover:text-[#14B8A6] hover:pl-1 transition-all duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Col 4: Contact */}
        <div className="col-span-2 lg:col-span-4 space-y-3 sm:space-y-4 pt-2 border-t border-slate-800/80 lg:pt-0 lg:border-t-0 pr-12 sm:pr-0">
          <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-slate-200">Contact</h3>
          <ul className="space-y-2.5 text-xs sm:text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#14B8A6] flex-shrink-0 mt-0.5" />
              <span className="leading-relaxed">{TSO_CONTACT.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#14B8A6] flex-shrink-0" />
              <a href={`mailto:${TSO_CONTACT.email}`} className="hover:text-[#14B8A6] transition-colors break-all">
                {TSO_CONTACT.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#F97316] flex-shrink-0" />
              <a href={TSO_CONTACT.telHref} className="hover:text-[#14B8A6] transition-colors">
                {TSO_CONTACT.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <WhatsAppIcon className="w-4 h-4 text-[#22C55E] flex-shrink-0" />
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#22C55E] transition-colors"
              >
                WhatsApp: {TSO_CONTACT.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 pr-16 sm:pr-6 lg:pr-8 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[11px] sm:text-xs text-slate-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Talent Shaper's Orbit. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-slate-300 transition-colors">
              Terms
            </a>
            <span>•</span>
            <a href="https://talentshapersorbit.com/" className="hover:text-slate-300 transition-colors">
              talentshapersorbit.com
            </a>
          </div>
        </div>
      </div>

    </footer>
  );
}
