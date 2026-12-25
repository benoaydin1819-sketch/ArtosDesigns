import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { SERVICES, ServiceItem, buildWhatsAppUrl } from '../data/siteData';
import { soundEngine } from '../utils/sound';
import { MagneticButton } from './MagneticButton';

export const ServicesSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const activeService = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedService]);

  return (
    <section
      id="services"
      className="relative bg-[#080A09] py-24 md:py-36 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-20" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#91A88F]">
                02 — Disciplines &amp; Services
              </span>
              <span className="h-[1px] w-12 bg-[#91A88F]/50" />
            </div>
            <h2 className="font-display text-3xl sm:text-5xl md:text-[3.5rem] font-medium uppercase leading-[1.03] tracking-[-0.02em] text-[#F5F3EE]">
              Crafted Across Every{' '}
              <span className="font-serif italic font-normal normal-case text-[#91A88F]">
                Discipline.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base font-light leading-relaxed text-[#A6AAA5]">
            Hover or tap any architectural service to preview its visual character, and select a
            discipline to inspect deliverables and consultancy scope.
          </p>
        </div>

        {/* Interactive Split Architectural Showcase */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Numbered Interactive Service Index */}
          <div className="lg:col-span-7 divide-y divide-[#F5F3EE]/12 border-y border-[#F5F3EE]/12">
            {SERVICES.map((service) => {
              const isActive = service.id === activeId;
              return (
                <motion.button
                  key={service.id}
                  type="button"
                  onMouseEnter={() => {
                    setActiveId(service.id);
                    soundEngine.playHover();
                  }}
                  onFocus={() => setActiveId(service.id)}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedService(service);
                  }}
                  data-cursor="VIEW"
                  className="group relative flex w-full items-center justify-between gap-4 py-6 md:py-7 text-left transition-colors duration-300 cursor-pointer"
                >
                  {/* Hover/active background highlight */}
                  <span
                    className={`pointer-events-none absolute inset-y-0 -inset-x-4 rounded-sm transition-opacity duration-400 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#233D32]/30 via-[#151916]/45 to-transparent opacity-100'
                        : 'opacity-0'
                    }`}
                  />

                  <div className="relative z-10 flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-6">
                    <span
                      className={`font-mono text-xs tracking-[0.22em] transition-colors ${
                        isActive ? 'text-[#91A88F]' : 'text-[#A6AAA5]/60'
                      }`}
                    >
                      {service.number}
                    </span>
                    <div>
                      <h3
                        className={`font-display text-lg sm:text-2xl font-medium uppercase tracking-tight transition-all duration-300 ${
                          isActive
                            ? 'text-[#F5F3EE] translate-x-1'
                            : 'text-[#F5F3EE]/72 group-hover:text-[#F5F3EE]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-1 max-w-lg text-xs sm:text-sm font-light leading-relaxed text-[#A6AAA5]">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center gap-3 shrink-0">
                    <span className="hidden xl:inline-block font-mono text-[9px] uppercase tracking-[0.22em] text-[#91A88F]/80">
                      {service.phaseTag}
                    </span>
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'border-[#91A88F] bg-[#91A88F] text-[#080A09] rotate-12'
                          : 'border-[#F5F3EE]/20 text-[#F5F3EE] group-hover:border-[#91A88F]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Sticky Cinematic Preview Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="overflow-hidden border border-[#91A88F]/22 bg-[#151916] shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeService.id}
                    src={activeService.image}
                    alt={`${activeService.title} architectural showcase`}
                    initial={{ opacity: 0.15, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.15, scale: 1.04 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A09] via-[#080A09]/20 to-transparent" />
                <div className="absolute top-4 left-4 rounded-full bg-[#080A09]/75 px-3.5 py-1 font-mono text-[9px] uppercase tracking-[0.24em] text-[#91A88F] backdrop-blur-md">
                  {activeService.number} · {activeService.phaseTag}
                </div>
              </div>

              <div className="p-6 md:p-7">
                <h4 className="font-display text-xl md:text-2xl font-medium uppercase text-[#F5F3EE]">
                  {activeService.title}
                </h4>
                <p className="mt-3 text-sm font-light leading-relaxed text-[#A6AAA5]">
                  {activeService.fullDescription}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[#F5F3EE]/10 pt-5">
                  {activeService.deliverables.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs font-light text-[#F5F3EE]/88"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#91A88F] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedService(activeService)}
                    className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] hover:text-[#F5F3EE] transition-colors cursor-pointer"
                  >
                    Inspect Full Scope
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ARTOS DESIGNS CREATIVE, I would like to enquire about ${activeService.title}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#91A88F]/40 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[#F5F3EE] hover:bg-[#91A88F] hover:text-[#080A09] transition-colors"
                  >
                    Enquire Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Service Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[180] flex items-center justify-center bg-[#080A09]/88 p-4 md:p-8 backdrop-blur-lg"
            onClick={() => setSelectedService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#91A88F]/30 bg-[#151916] shadow-[0_40px_100px_rgba(0,0,0,0.8)]"
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#080A09]/80 text-[#F5F3EE] border border-[#F5F3EE]/20 hover:border-[#91A88F] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/8] w-full overflow-hidden">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151916] via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#91A88F]">
                    Service {selectedService.number} · {selectedService.phaseTag}
                  </span>
                  <h3
                    id="service-modal-title"
                    className="mt-1 font-display text-2xl sm:text-4xl font-medium uppercase text-[#F5F3EE]"
                  >
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 md:p-9 space-y-6">
                <p className="text-base font-light leading-relaxed text-[#A6AAA5]">
                  {selectedService.fullDescription}
                </p>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 border-y border-[#F5F3EE]/10 py-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#91A88F] mb-3">
                      Key Deliverables
                    </p>
                    <ul className="space-y-2.5">
                      {selectedService.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-sm font-light text-[#F5F3EE]/90">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#91A88F] shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#91A88F] mb-3">
                      Ideal For
                    </p>
                    <p className="text-sm font-light leading-relaxed text-[#A6AAA5]">
                      {selectedService.idealFor}
                    </p>
                    <p className="mt-4 font-mono text-[10px] leading-relaxed text-[#A6AAA5]/70">
                      Scope and drawing formats are tailored individually after reviewing your plot
                      details and project objectives.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <MagneticButton
                    href={buildWhatsAppUrl(
                      `Hello ARTOS DESIGNS CREATIVE, I would like to discuss ${selectedService.title} for my upcoming project.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#91A88F] px-6 py-3 font-mono text-[10px] uppercase tracking-[0.22em] font-medium text-[#080A09] hover:bg-[#F5F3EE] transition-colors"
                  >
                    Discuss on WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedService(null);
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EE]/25 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F3EE] hover:border-[#91A88F] transition-colors cursor-pointer"
                  >
                    Send Project Brief
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
