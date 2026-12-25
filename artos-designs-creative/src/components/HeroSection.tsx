import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import { MagneticButton } from './MagneticButton';

const ROTATING_PHRASES = [
  'WE CREATE EXPERIENCES.',
  'ARCHITECTURE BEYOND IMAGINATION.',
];

interface HeroSectionProps {
  ready: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const fadeOut = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = (e.clientX / rect.width - 0.5) * 18;
    const y = (e.clientY / rect.height - 0.5) * 12;
    setMouseOffset({ x, y });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#080A09] pt-24 pb-16"
    >
      {/* Background cinematic villa with parallax + subtle Ken Burns */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={IMAGES.heroVilla}
          alt="Modern cantilevered concrete and glass luxury villa surrounded by lush dark greenery at dusk"
          className="h-full w-full object-cover object-center animate-ken-burns"
          fetchPriority="high"
        />
        {/* Luxury atmospheric dark scrims for crisp readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080A09]/92 via-[#080A09]/58 to-[#080A09]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080A09] via-transparent to-[#080A09]/55" />
      </motion.div>

      {/* Cursor-reactive sage glow */}
      <div
        className="pointer-events-none absolute inset-0 hidden md:block transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${mouseOffset.x * 1.4}px, ${mouseOffset.y * 1.4}px, 0)`,
          background:
            'radial-gradient(600px circle at 28% 48%, rgba(145,168,143,0.11), transparent 65%)',
        }}
      />

      {/* Animated blueprint framing lines */}
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-30" />
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
        fill="none"
      >
        <motion.line
          x1="84"
          y1="0"
          x2="84"
          y2="900"
          stroke="#91A88F"
          strokeOpacity="0.22"
          strokeWidth="0.8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: ready ? 1 : 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.line
          x1="0"
          y1="740"
          x2="1440"
          y2="740"
          stroke="#91A88F"
          strokeOpacity="0.2"
          strokeWidth="0.8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: ready ? 1 : 0 }}
          transition={{ duration: 1.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.line
          x1="1356"
          y1="140"
          x2="1356"
          y2="740"
          stroke="#F5F3EE"
          strokeOpacity="0.14"
          strokeDasharray="4 6"
          strokeWidth="0.8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: ready ? 1 : 0 }}
          transition={{ duration: 1.4, delay: 0.35 }}
        />
      </svg>

      {/* Large vertical editorial label */}
      <div className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 xl:flex flex-col items-center gap-6">
        <span className="h-14 w-[1px] bg-[#91A88F]/40" />
        <p className="writing-vertical font-mono text-[10px] uppercase tracking-[0.52em] text-[#F5F3EE]/45">
          ARCHITECTURE &nbsp;/&nbsp; DESIGN &nbsp;/&nbsp; INNOVATION
        </p>
        <span className="h-14 w-[1px] bg-[#91A88F]/40" />
      </div>

      {/* Floating architectural coordinate chip */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: ready ? 1 : 0, x: ready ? 0 : 20 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        style={{ transform: `translate3d(${-mouseOffset.x * 0.5}px, ${-mouseOffset.y * 0.5}px, 0)` }}
        className="pointer-events-none absolute top-28 right-8 hidden lg:flex flex-col items-end gap-1 font-mono text-[10px] tracking-[0.22em] text-[#A6AAA5]/80"
      >
        <span className="text-[#91A88F]">ELEV. +04.20M</span>
        <span>GRID AXIS · A—01</span>
        <span>STUDIO SPEC · DARK LUXURY</span>
      </motion.div>

      {/* Main content */}
      <motion.div
        style={{ y: textY, opacity: fadeOut }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-14 lg:px-20"
      >
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 14 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-3"
          >
            <span className="h-[1px] w-10 bg-[#91A88F]" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#91A88F]">
              Artos Designs Creative · Architecture &amp; Consultancy
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 28 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.45rem,6.3vw,5.4rem)] font-medium uppercase leading-[1.02] tracking-[-0.025em] text-[#F5F3EE]"
          >
            <span className="block">We Don&apos;t Just</span>
            <span className="block">Design Spaces.</span>
          </motion.h1>

          {/* Animated editorial secondary line */}
          <div className="mt-2 h-[clamp(2.6rem,6vw,5.2rem)] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={phraseIdx}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif italic text-[clamp(2.1rem,5.2vw,4.55rem)] font-normal leading-[1.08] tracking-[-0.01em] text-[#91A88F]"
              >
                {ROTATING_PHRASES[phraseIdx]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 18 }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className="mt-6 max-w-xl text-base md:text-lg font-light leading-relaxed text-[#A6AAA5]"
          >
            From visionary concepts to exceptional spaces, ARTOS transforms ideas into
            architecture that inspires, connects, and lasts.
          </motion.p>

          {/* Hero CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 18 }}
            transition={{ duration: 0.8, delay: 0.56 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#projects"
              cursorLabel="EXPLORE"
              className="group inline-flex items-center gap-3 rounded-full bg-[#F5F3EE] px-7 py-4 font-mono text-[11px] uppercase tracking-[0.22em] font-medium text-[#080A09] transition-all duration-300 hover:bg-[#91A88F]"
            >
              <span>Explore Our Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              cursorLabel="START"
              className="group inline-flex items-center gap-3 rounded-full border border-[#F5F3EE]/30 bg-[#080A09]/45 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE] backdrop-blur-md transition-all duration-300 hover:border-[#91A88F] hover:bg-[#233D32]/65"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="h-4 w-4 text-[#91A88F] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Bottom hero metadata & animated mouse scroll indicator */}
        <div className="mt-16 md:mt-20 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-t border-[#F5F3EE]/12 pt-6">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#A6AAA5]">
            <span>01 / Planning &amp; Approval</span>
            <span>02 / Structural Design</span>
            <span>03 / 3D Visualization</span>
            <span>04 / Consultancy</span>
          </div>

          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.26em] text-[#A6AAA5] hover:text-[#F5F3EE] transition-colors"
          >
            <span>Scroll</span>
            <span className="relative flex h-9 w-5 items-start justify-center rounded-full border border-[#91A88F]/55 p-1.5">
              <motion.span
                animate={{ y: [0, 12, 0], opacity: [1, 0.35, 1] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1.5 w-1 rounded-full bg-[#91A88F]"
              />
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};
