import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { Compass, Layers, Ruler, Sparkles } from 'lucide-react';
import { IMAGES } from '../data/siteData';

const PILLARS = [
  {
    icon: Compass,
    title: 'Spatial Intelligence',
    text: 'Every layout responds to daylight, airflow, privacy, and how people genuinely inhabit a space.',
  },
  {
    icon: Ruler,
    title: 'Technical Precision',
    text: 'Aligned planning, structural coordination, and approval documentation for dependable execution.',
  },
  {
    icon: Layers,
    title: 'Material Harmony',
    text: 'Restrained palettes of concrete, stone, timber, and living greenery tailored to timeless character.',
  },
  {
    icon: Sparkles,
    title: 'Visual Clarity',
    text: 'Photorealistic 3D storytelling that lets you step into your design before construction begins.',
  },
];

export const AboutSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealPercent, setRevealPercent] = useState(55);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Morph blueprint overlay into finished architectural photography as the visitor scrolls
  const blueprintClip = useTransform(scrollYProgress, [0.18, 0.62], [0, 100]);

  useMotionValueEvent(blueprintClip, 'change', (latest) => {
    setRevealPercent(Math.round(latest));
  });

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative overflow-hidden bg-[#080A09] py-24 md:py-36 border-t border-[#F5F3EE]/8"
    >
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-25" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left: Editorial Typography */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6 }}
              className="mb-6 flex items-center gap-3"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#91A88F]">
                01 — About The Studio
              </span>
              <span className="h-[1px] w-12 bg-[#91A88F]/50" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl sm:text-5xl md:text-[3.5rem] font-medium uppercase leading-[1.04] tracking-[-0.02em] text-[#F5F3EE]"
            >
              Every Great Space Begins With{' '}
              <span className="font-serif italic font-normal normal-case text-[#91A88F]">
                An Idea.
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="mt-8 space-y-5 text-base md:text-[17px] font-light leading-relaxed text-[#A6AAA5]"
            >
              <p>
                At <span className="text-[#F5F3EE] font-normal">ARTOS DESIGNS CREATIVE</span>,
                we believe architecture is more than the creation of buildings. It is the art of
                shaping experiences, connecting people with spaces, and turning imagination into
                reality.
              </p>
              <p>
                We bring together creativity, technical precision, and thoughtful design to deliver
                architectural solutions tailored to every client&apos;s vision — from initial land
                assessment and planning through structural coordination, visualization, and
                construction consultancy.
              </p>
            </motion.div>

            {/* Studio Principles (no invented stats or numbers) */}
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-[#F5F3EE]/12 pt-8">
              {PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6, delay: idx * 0.08 }}
                    className="group"
                  >
                    <div className="mb-2.5 flex items-center gap-2.5 text-[#91A88F]">
                      <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5F3EE]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm font-light leading-relaxed text-[#A6AAA5]">
                      {item.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Scroll-morphing Blueprint → Architectural Render */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden border border-[#91A88F]/25 bg-[#151916] shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {/* Final completed architectural facade image */}
                <img
                  src={IMAGES.aboutStudio}
                  alt="Minimalist contemporary concrete and timber architecture facade designed with clean geometry and vertical greenery"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />

                {/* Blueprint drafting overlay clipped progressively by scroll */}
                <div
                  className="absolute inset-0 bg-[#0d1612] transition-[clip-path] duration-75"
                  style={{ clipPath: `inset(0 ${revealPercent}% 0 0)` }}
                >
                  <div className="absolute inset-0 arch-grid-fine opacity-90" />
                  <svg
                    viewBox="0 0 800 600"
                    className="h-full w-full"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    {/* Blueprint building elevation wireframe */}
                    <rect x="90" y="130" width="620" height="350" stroke="#91A88F" strokeOpacity="0.45" strokeDasharray="6 5" />
                    <path d="M90 480H710" stroke="#F5F3EE" strokeOpacity="0.85" strokeWidth="1.5" />
                    {/* Left cantilevered volume */}
                    <rect x="130" y="210" width="280" height="270" stroke="#F5F3EE" strokeWidth="1.4" />
                    <rect x="155" y="240" width="110" height="190" stroke="#91A88F" strokeWidth="1.2" />
                    <rect x="285" y="240" width="100" height="190" stroke="#91A88F" strokeWidth="1.2" />
                    {/* Floating upper terrace box */}
                    <path d="M220 130H635V280H410V210H220V130Z" stroke="#F5F3EE" strokeWidth="1.6" />
                    <line x1="255" y1="160" x2="600" y2="160" stroke="#91A88F" strokeOpacity="0.6" />
                    <line x1="410" y1="130" x2="410" y2="480" stroke="#91A88F" strokeOpacity="0.4" strokeDasharray="4 6" />
                    <line x1="520" y1="280" x2="520" y2="480" stroke="#F5F3EE" strokeWidth="1.2" />
                    <rect x="545" y="310" width="95" height="170" stroke="#91A88F" strokeWidth="1.2" />
                    {/* Dimension markers */}
                    <line x1="130" y1="518" x2="635" y2="518" stroke="#91A88F" strokeWidth="0.9" />
                    <line x1="130" y1="508" x2="130" y2="528" stroke="#91A88F" strokeWidth="0.9" />
                    <line x1="635" y1="508" x2="635" y2="528" stroke="#91A88F" strokeWidth="0.9" />
                    <text x="348" y="538" fill="#91A88F" fontSize="12" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
                      SPAN 15.60 M
                    </text>
                    <text x="130" y="112" fill="#F5F3EE" fillOpacity="0.7" fontSize="11" fontFamily="JetBrains Mono, monospace" letterSpacing="3">
                      SHEET A-101 · CONCEPT ELEVATION
                    </text>
                    <text x="515" y="505" fill="#91A88F" fillOpacity="0.8" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
                      SCALE 1:100
                    </text>
                  </svg>
                </div>

                {/* Vertical scanning line separating Blueprint vs Render */}
                <div
                  className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] bg-[#91A88F] shadow-[0_0_16px_rgba(145,168,143,0.9)]"
                  style={{ left: `${100 - revealPercent}%` }}
                />

                {/* Top labels */}
                <div className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#080A09]/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#91A88F] backdrop-blur-md">
                  Blueprint Concept
                </div>
                <div className="pointer-events-none absolute top-4 right-4 rounded-full bg-[#080A09]/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#F5F3EE] backdrop-blur-md">
                  Architectural Form
                </div>
              </div>

              {/* Interactive manual scrubber for exploration */}
              <div className="flex items-center justify-between gap-4 border-t border-[#F5F3EE]/10 bg-[#080A09]/85 px-5 py-3.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A6AAA5]">
                  Blueprint → Reality Transition
                </span>
                <div className="flex items-center gap-3 w-40 sm:w-48">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={revealPercent}
                    onChange={(e) => setRevealPercent(Number(e.target.value))}
                    aria-label="Scrub blueprint to completed render transition"
                    className="h-1 w-full appearance-none rounded-full bg-[#233D32] accent-[#91A88F] cursor-pointer"
                  />
                  <span className="font-mono text-[10px] text-[#91A88F] w-8 text-right">
                    {revealPercent}%
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6AAA5]/70">
              Scroll or drag the slider to reveal architectural form from blueprint drafting.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
