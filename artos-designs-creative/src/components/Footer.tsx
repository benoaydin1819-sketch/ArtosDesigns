import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Instagram, MessageCircle, Phone } from 'lucide-react';
import { ArtosLogo } from './ArtosLogo';
import { CONTACT_PHONE, buildWhatsAppUrl } from '../data/siteData';
import { soundEngine } from '../utils/sound';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    soundEngine.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#91A88F]/18 bg-[#080A09] pt-20 pb-10">
      {/* Animated architectural wireframe artwork background */}
      <svg
        viewBox="0 0 1440 340"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full opacity-[0.12]"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d="M0 290H240V180L380 90L520 180V290H720V140H960V210H1180V120L1320 60L1440 120V290"
          stroke="#91A88F"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <line x1="0" y1="290" x2="1440" y2="290" stroke="#F5F3EE" strokeWidth="0.8" />
        <line x1="380" y1="90" x2="380" y2="290" stroke="#91A88F" strokeDasharray="4 6" strokeWidth="0.8" />
        <line x1="960" y1="140" x2="960" y2="290" stroke="#91A88F" strokeDasharray="4 6" strokeWidth="0.8" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 pb-16 border-b border-[#F5F3EE]/10">
          <div className="md:col-span-5">
            <ArtosLogo />
            <p className="mt-6 font-serif italic text-2xl sm:text-3xl leading-snug text-[#F5F3EE]/90">
              Thoughtfully designed.
              <br />
              Creatively imagined.
              <br />
              <span className="text-[#91A88F]">Beautifully built.</span>
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#91A88F] mb-5">
              Navigation
            </p>
            <ul className="space-y-3 font-mono text-xs uppercase tracking-[0.18em] text-[#A6AAA5]">
              {['Home', 'About', 'Services', 'Projects', 'Contact'].map((label) => (
                <li key={label}>
                  <a
                    href={`#${label.toLowerCase()}`}
                    className="hover:text-[#F5F3EE] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#91A88F] mb-5">
              Connect
            </p>
            <div className="space-y-3">
              <a
                href={`tel:${CONTACT_PHONE}`}
                className="flex items-center gap-3 text-[#F5F3EE] hover:text-[#91A88F] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#91A88F]" />
                <span className="font-display text-xl tracking-wider">{CONTACT_PHONE}</span>
              </a>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl('Hello ARTOS DESIGNS CREATIVE, I would like to connect regarding a project.')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#91A88F]/40 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F3EE] hover:bg-[#91A88F] hover:text-[#080A09] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <a
                  href="#contact"
                  title="Instagram profile link placeholder — update with verified URL"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EE]/18 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6AAA5] hover:border-[#91A88F] hover:text-[#F5F3EE] transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  Instagram
                </a>
              </div>
              <p className="font-mono text-[9px] text-[#A6AAA5]/60">
                Instagram handle placeholder — ready for verified studio profile URL.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6AAA5]">
            © {new Date().getFullYear()} ARTOS DESIGNS CREATIVE. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2.5 self-start sm:self-auto rounded-full border border-[#F5F3EE]/18 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F3EE] transition-all hover:border-[#91A88F] hover:text-[#91A88F] cursor-pointer"
          >
            <span>Back To Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
