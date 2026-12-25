import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { ArtosLogo } from './ArtosLogo';
import { MagneticButton } from './MagneticButton';
import { CONTACT_PHONE, buildWhatsAppUrl } from '../data/siteData';
import { soundEngine } from '../utils/sound';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.querySelector(link.href);
        if (!el) return { id: link.href.slice(1), top: Infinity };
        return { id: link.href.slice(1), top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveSection(offsets[0].id);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundEngine.enabled = next;
    if (next) soundEngine.playClick();
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? 'py-3 px-4 md:px-8'
            : 'py-5 px-5 md:px-10'
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1440px] items-center justify-between transition-all duration-500 ${
            scrolled
              ? 'glass-panel rounded-full px-5 py-2.5 md:px-7 shadow-[0_20px_50px_rgba(0,0,0,0.55)]'
              : 'bg-transparent px-1 py-1'
          }`}
        >
          <a
            href="#home"
            aria-label="ARTOS DESIGNS CREATIVE Home"
            onClick={() => soundEngine.playClick()}
            className="focus:outline-none focus-visible:ring-1 focus-visible:ring-[#91A88F]"
          >
            <ArtosLogo compact={scrolled} />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => soundEngine.playHover()}
                  onClick={() => soundEngine.playClick()}
                  className={`group relative py-1 font-mono text-[11px] uppercase tracking-[0.22em] transition-colors ${
                    isActive ? 'text-[#F5F3EE]' : 'text-[#A6AAA5] hover:text-[#F5F3EE]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] bg-[#91A88F] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? 'Disable subtle hover sound' : 'Enable subtle hover sound'}
              title={soundOn ? 'Mute UI sound' : 'Enable subtle UI sound'}
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F3EE]/15 text-[#A6AAA5] transition-colors hover:border-[#91A88F]/60 hover:text-[#F5F3EE] cursor-pointer"
            >
              {soundOn ? <Volume2 className="h-3.5 w-3.5 text-[#91A88F]" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>

            <div className="hidden md:block">
              <MagneticButton
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-[#91A88F]/45 bg-[#233D32]/55 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F3EE] backdrop-blur-md transition-all duration-300 hover:border-[#91A88F] hover:bg-[#91A88F] hover:text-[#080A09]"
              >
                <span>Let&apos;s Build Your Vision</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMenuOpen(true);
              }}
              aria-label="Open navigation menu"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#F5F3EE]/20 bg-[#080A09]/50 text-[#F5F3EE] backdrop-blur-md cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile / Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[150] flex flex-col justify-between bg-[#080A09]/98 p-6 sm:p-10 arch-grid overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <ArtosLogo compact />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#91A88F]/35 text-[#F5F3EE] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-10 flex flex-col gap-4" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => {
                    soundEngine.playClick();
                    setMenuOpen(false);
                  }}
                  className="group flex items-baseline gap-4 border-b border-[#F5F3EE]/10 pb-3.5"
                >
                  <span className="font-mono text-xs text-[#91A88F]">0{idx + 1}</span>
                  <span className="font-display text-3xl sm:text-5xl font-light tracking-tight text-[#F5F3EE] transition-transform duration-300 group-hover:translate-x-2">
                    {link.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-[#F5F3EE]/10 pt-6"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#91A88F]">
                  Direct Studio Line
                </p>
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="font-display text-xl text-[#F5F3EE] tracking-wide"
                >
                  {CONTACT_PHONE}
                </a>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={toggleSound}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EE]/20 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6AAA5]"
                >
                  {soundOn ? <Volume2 className="h-3.5 w-3.5 text-[#91A88F]" /> : <VolumeX className="h-3.5 w-3.5" />}
                  {soundOn ? 'Sound On' : 'Sound Off'}
                </button>
                <a
                  href={buildWhatsAppUrl('Hello ARTOS DESIGNS CREATIVE, I would like to discuss an architectural project.')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#91A88F] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#080A09] font-medium"
                >
                  Chat on WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
