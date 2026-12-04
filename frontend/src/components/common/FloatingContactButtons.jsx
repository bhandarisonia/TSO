import React from 'react';
import { Phone } from 'lucide-react';
import { TSO_CONTACT, getWhatsAppHref } from '../../data/contactInfo';

export function WhatsAppIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 28.9l6.65-1.744a12.74 12.74 0 0 0 6.254 1.644h.006c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.634-3.75-9.052A12.72 12.72 0 0 0 16.004 3.2Zm7.454 18.084c-.314.884-1.842 1.69-2.55 1.796-.652.098-1.478.14-2.386-.15-.55-.176-1.258-.41-2.162-.8-3.804-1.642-6.288-5.474-6.478-5.728-.19-.254-1.546-2.058-1.546-3.926 0-1.868.978-2.786 1.326-3.166.348-.38.76-.474 1.014-.474.254 0 .506.002.728.014.234.012.548-.09.858.654.316.76 1.076 2.626 1.17 2.816.096.19.16.412.032.666-.126.254-.19.412-.38.634-.19.222-.4.496-.57.666-.19.19-.388.396-.166.776.222.38.986 1.628 2.118 2.636 1.454 1.296 2.68 1.698 3.06 1.888.38.19.602.158.824-.096.222-.254.95-1.108 1.204-1.488.254-.38.506-.316.854-.19.348.128 2.216 1.046 2.596 1.236.38.19.634.286.728.444.094.158.094.918-.22 1.802Z" />
    </svg>
  );
}

export default function FloatingContactButtons() {
  return (
    <div
      className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-30 flex flex-col items-center gap-2"
      aria-label="Quick Contact Actions"
    >
      {/* Top button: Green rounded-square WhatsApp inside subtle teal outline */}
      <a
        href={getWhatsAppHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp (${TSO_CONTACT.phoneDisplay})`}
        title={`WhatsApp: ${TSO_CONTACT.phoneDisplay}`}
        className="group p-1 rounded-[15px] border-2 border-[#14B8A6]/80 bg-[#0B1221]/25 dark:bg-[#0B1221]/45 backdrop-blur-sm shadow-[0_10px_28px_-6px_rgba(20,184,166,0.45)] hover:border-[#14B8A6] hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
      >
        <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-[10px] bg-[#22C55E] group-hover:bg-[#16A34A] text-white flex items-center justify-center shadow-inner transition-colors">
          <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6" />
        </span>
      </a>

      {/* Bottom button: Solid Orange circular Phone/Call button */}
      <a
        href={TSO_CONTACT.telHref}
        aria-label={`Call ${TSO_CONTACT.phoneDisplay}`}
        title={`Call: ${TSO_CONTACT.phoneDisplay}`}
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white flex items-center justify-center shadow-[0_12px_28px_-6px_rgba(249,115,22,0.55)] hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-[#0B1221]"
      >
        <Phone className="w-5 h-5" />
      </a>
    </div>
  );
}
