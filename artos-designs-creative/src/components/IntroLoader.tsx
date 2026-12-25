import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroLoaderProps {
  onComplete: () => void;
}

export const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<'draw' | 'reveal' | 'exit'>('draw');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 2150;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed >= 1350 && elapsed < duration) {
        setStage('reveal');
      }
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setStage('exit');
        window.setTimeout(onComplete, 650);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{
          clipPath:
            stage === 'exit'
              ? 'inset(0% 0% 100% 0%)'
              : 'inset(0% 0% 0% 0%)',
        }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#080A09] px-6 overflow-hidden"
        role="status"
        aria-label="Loading ARTOS DESIGNS CREATIVE"
      >
        {/* Subtle blueprint grid */}
        <div className="pointer-events-none absolute inset-0 arch-grid opacity-55" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(35,61,50,0.28)_0%,rgba(8,10,9,0.92)_68%)]" />

        {/* Architectural drafting corner ticks */}
        <div className="pointer-events-none absolute top-6 left-6 h-8 w-8 border-t border-l border-[#91A88F]/35" />
        <div className="pointer-events-none absolute top-6 right-6 h-8 w-8 border-t border-r border-[#91A88F]/35" />
        <div className="pointer-events-none absolute bottom-6 left-6 h-8 w-8 border-b border-l border-[#91A88F]/35" />
        <div className="pointer-events-none absolute bottom-6 right-6 h-8 w-8 border-b border-r border-[#91A88F]/35" />

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Animated line drawing -> house outline -> ARTOS monogram */}
          <svg
            width="132"
            height="132"
            viewBox="0 0 120 120"
            fill="none"
            className="mb-8"
          >
            {/* Horizon guide line */}
            <motion.line
              x1="6"
              y1="96"
              x2="114"
              y2="96"
              stroke="#91A88F"
              strokeOpacity="0.45"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Geometric house silhouette */}
            <motion.path
              d="M22 96V52L60 20L98 52V96"
              stroke="#F5F3EE"
              strokeWidth="1.8"
              strokeLinecap="square"
              strokeLinejoin="miter"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Letter A rising inside */}
            <motion.path
              d="M36 96L60 40L84 96"
              stroke="#F5F3EE"
              strokeWidth="1.8"
              strokeLinecap="square"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Structural crossbar */}
            <motion.line
              x1="45"
              y1="74"
              x2="75"
              y2="74"
              stroke="#91A88F"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Vertical zenith axis */}
            <motion.line
              x1="60"
              y1="20"
              x2="60"
              y2="32"
              stroke="#91A88F"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, delay: 1.08, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Subtle dashed blueprint construction diagonals */}
            <motion.line
              x1="12"
              y1="52"
              x2="108"
              y2="52"
              stroke="#91A88F"
              strokeOpacity="0.22"
              strokeDasharray="3 4"
              strokeWidth="0.8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            />
          </svg>

          {/* Headline */}
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-xl sm:text-2xl md:text-3xl font-medium tracking-[0.22em] text-[#F5F3EE]"
            >
              WE DESIGN THE FUTURE.
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.72 }}
            className="mt-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.42em] text-[#91A88F]"
          >
            ARTOS DESIGNS CREATIVE
          </motion.p>

          {/* Progress rail */}
          <div className="mt-10 w-56 sm:w-64">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#A6AAA5] mb-2">
              <span>INITIALIZING STUDIO</span>
              <span>{String(progress).padStart(3, '0')}%</span>
            </div>
            <div className="h-[1px] w-full bg-[#F5F3EE]/12 overflow-hidden">
              <motion.div
                className="h-full bg-[#91A88F]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Skip control */}
        <button
          type="button"
          onClick={onComplete}
          className="absolute bottom-8 right-8 font-mono text-[10px] uppercase tracking-[0.26em] text-[#A6AAA5] hover:text-[#F5F3EE] transition-colors cursor-pointer"
        >
          Skip Intro →
        </button>
      </motion.div>
    </AnimatePresence>
  );
};
