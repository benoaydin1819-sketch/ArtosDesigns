import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Palette } from 'lucide-react';
import { IMAGES, buildWhatsAppUrl } from '../data/siteData';
import { soundEngine } from '../utils/sound';

const STYLES = [
  {
    id: 'Modern',
    label: 'Modern',
    desc: 'Cantilevered concrete slabs, deep glass apertures, and crisp horizontal lines.',
    image: IMAGES.heroVilla,
  },
  {
    id: 'Minimalist',
    label: 'Minimalist',
    desc: 'Monolithic calm forms, restrained detailing, and serene daylight shadow play.',
    image: IMAGES.aboutStudio,
  },
  {
    id: 'Luxury',
    label: 'Luxury',
    desc: 'Double-height volumes, fluted natural oak, travertine, and dramatic warm illumination.',
    image: IMAGES.interiorLiving,
  },
  {
    id: 'Traditional',
    label: 'Traditional',
    desc: 'Timeless courtyard-centered planning, generous overhangs, and grounded local character.',
    image: IMAGES.landscapeGarden,
  },
  {
    id: 'Contemporary',
    label: 'Contemporary',
    desc: 'Sculptural louver facades, integrated planters, and climate-responsive geometry.',
    image: IMAGES.commercialFacade,
  },
];

const EXTERIORS = ['Board-Formed Concrete', 'Warm Timber & Plaster', 'Stone & Matte Steel', 'Stucco & Glass Louvers'];
const FLOOR_OPTIONS = ['Single Level', 'Duplex (G+1)', 'Triplex (G+2)', 'Custom Multi-Level'];
const INTERIORS = ['Warm Quiet Luxury', 'Dark Moody Minimal', 'Biophilic & Airy', 'Classic Contemporary'];
const LANDSCAPES = ['Courtyard Reflecting Pond', 'Minimal Tropical Garden', 'Rooftop Sky Terrace', 'Stone Deck & Pergola'];
const PALETTES = [
  { name: 'Obsidian & Sage', swatches: ['#080A09', '#233D32', '#91A88F', '#F5F3EE'] },
  { name: 'Warm Travertine', swatches: ['#1F1B17', '#6E5A46', '#C9B9A6', '#F4EFE8'] },
  { name: 'Monolith Concrete', swatches: ['#141615', '#474B48', '#A6AAA5', '#EAEBE8'] },
  { name: 'Forest Bronze', swatches: ['#0E1410', '#2E3B2E', '#7A5E42', '#EFECE6'] },
];

interface VisionBuilderProps {
  onDiscussVision: (visionSummary: string) => void;
}

export const VisionBuilder: React.FC<VisionBuilderProps> = ({ onDiscussVision }) => {
  const [selectedStyle, setSelectedStyle] = useState(STYLES[0]);
  const [exterior, setExterior] = useState(EXTERIORS[0]);
  const [floors, setFloors] = useState(FLOOR_OPTIONS[1]);
  const [interior, setInterior] = useState(INTERIORS[0]);
  const [landscape, setLandscape] = useState(LANDSCAPES[0]);
  const [palette, setPalette] = useState(PALETTES[0]);

  const summary = `My ARTOS Vision Brief\n• Architectural Style: ${selectedStyle.label}\n• Exterior Material Direction: ${exterior}\n• Floors: ${floors}\n• Interior Mood: ${interior}\n• Color Palette: ${palette.name}\n• Landscape Preference: ${landscape}`;

  return (
    <section
      id="vision-builder"
      className="relative overflow-hidden border-t border-[#F5F3EE]/8 bg-[#0b0e0c] py-24 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-20" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#91A88F]">
              07 — Interactive Design Direction
            </span>
            <span className="h-[1px] w-12 bg-[#91A88F]/50" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl md:text-[3.5rem] font-medium uppercase leading-[1.03] tracking-[-0.02em] text-[#F5F3EE]">
            Build Your{' '}
            <span className="font-serif italic font-normal normal-case text-[#91A88F]">
              Vision.
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm md:text-base font-light leading-relaxed text-[#A6AAA5]">
            Compose your preferred architectural language, materiality, interior atmosphere, color
            palette, and landscape setting to share a crystal-clear design brief with ARTOS.
          </p>
        </div>

        {/* Architectural Style Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {STYLES.map((style) => {
            const active = selectedStyle.id === style.id;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedStyle(style);
                }}
                className={`rounded-full border px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] transition-all cursor-pointer ${
                  active
                    ? 'border-[#91A88F] bg-[#91A88F] text-[#080A09] font-medium'
                    : 'border-[#F5F3EE]/15 text-[#A6AAA5] hover:border-[#91A88F]/60 hover:text-[#F5F3EE]'
                }`}
              >
                {style.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Dynamic Preview Visual */}
          <div className="lg:col-span-6 overflow-hidden border border-[#91A88F]/25 bg-[#151916]">
            <div className="relative aspect-[16/11] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedStyle.id}
                  src={selectedStyle.image}
                  alt={`${selectedStyle.label} architectural style inspiration`}
                  initial={{ opacity: 0.15, scale: 1.07 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.15, scale: 1.03 }}
                  transition={{ duration: 0.55 }}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A09] via-[#080A09]/25 to-transparent" />
              <div className="absolute top-4 left-4 rounded-full bg-[#080A09]/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#91A88F] backdrop-blur-md">
                Direction Preview · {selectedStyle.label}
              </div>
              <div className="absolute bottom-5 left-5 right-5">
                <h3 className="font-display text-2xl sm:text-3xl font-medium uppercase text-[#F5F3EE]">
                  {selectedStyle.label} Architecture
                </h3>
                <p className="mt-1.5 text-sm font-light text-[#A6AAA5]">{selectedStyle.desc}</p>
                {/* Live swatch strip */}
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex overflow-hidden rounded-full border border-[#F5F3EE]/25">
                    {palette.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="h-5 w-8"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F3EE]/85">
                    {palette.name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Preference Controls & Personalized Summary */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 border border-[#F5F3EE]/12 bg-[#151916]/80 p-6 md:p-8">
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                    Exterior Style
                  </label>
                  <select
                    value={exterior}
                    onChange={(e) => setExterior(e.target.value)}
                    className="w-full border border-[#F5F3EE]/15 bg-[#080A09] px-3.5 py-2.5 text-sm text-[#F5F3EE] focus:border-[#91A88F] focus:outline-none"
                  >
                    {EXTERIORS.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                    Number of Floors
                  </label>
                  <select
                    value={floors}
                    onChange={(e) => setFloors(e.target.value)}
                    className="w-full border border-[#F5F3EE]/15 bg-[#080A09] px-3.5 py-2.5 text-sm text-[#F5F3EE] focus:border-[#91A88F] focus:outline-none"
                  >
                    {FLOOR_OPTIONS.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                    Interior Preference
                  </label>
                  <select
                    value={interior}
                    onChange={(e) => setInterior(e.target.value)}
                    className="w-full border border-[#F5F3EE]/15 bg-[#080A09] px-3.5 py-2.5 text-sm text-[#F5F3EE] focus:border-[#91A88F] focus:outline-none"
                  >
                    {INTERIORS.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                    Landscape Preference
                  </label>
                  <select
                    value={landscape}
                    onChange={(e) => setLandscape(e.target.value)}
                    className="w-full border border-[#F5F3EE]/15 bg-[#080A09] px-3.5 py-2.5 text-sm text-[#F5F3EE] focus:border-[#91A88F] focus:outline-none"
                  >
                    {LANDSCAPES.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Color Palette selector */}
              <div>
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-3">
                  <Palette className="h-3.5 w-3.5" /> Color Palette Direction
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {PALETTES.map((p) => {
                    const active = palette.name === p.name;
                    return (
                      <button
                        key={p.name}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setPalette(p);
                        }}
                        className={`flex items-center gap-3 border p-2.5 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#91A88F] bg-[#233D32]/40'
                            : 'border-[#F5F3EE]/12 bg-[#080A09]/50 hover:border-[#91A88F]/45'
                        }`}
                      >
                        <div className="flex shrink-0 overflow-hidden rounded-sm">
                          {p.swatches.map((hex) => (
                            <span
                              key={hex}
                              className="h-5 w-3.5"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                        <span className="font-mono text-[10px] text-[#F5F3EE]/90 truncate">
                          {p.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Personalized Design Preference Summary */}
              <div className="border-t border-[#F5F3EE]/10 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#91A88F] mb-2.5">
                  Personalized Vision Summary
                </p>
                <p className="text-sm font-light leading-relaxed text-[#F5F3EE]/90">
                  A <span className="text-[#91A88F] font-medium">{selectedStyle.label}</span>{' '}
                  {floors.toLowerCase()} design dressed in{' '}
                  <span className="underline decoration-[#91A88F]/50 underline-offset-4">{exterior}</span>,
                  paired with <span className="text-[#F5F3EE]">{interior}</span> interiors, a{' '}
                  <span className="text-[#F5F3EE]">{palette.name}</span> palette, and a{' '}
                  <span className="text-[#F5F3EE]">{landscape}</span> outdoor setting.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onDiscussVision(summary);
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F5F3EE] px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.22em] font-medium text-[#080A09] transition-colors hover:bg-[#91A88F] cursor-pointer"
              >
                <span>Discuss My Design With ARTOS</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={buildWhatsAppUrl(summary)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#91A88F]/45 px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F3EE] hover:bg-[#233D32]/60 transition-colors"
              >
                WhatsApp Brief
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
