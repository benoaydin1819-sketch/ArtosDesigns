import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isPointerFine, setIsPointerFine] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const springConfig = { damping: 26, stiffness: 320, mass: 0.4 };
  const x = useSpring(-100, springConfig);
  const y = useSpring(-100, springConfig);
  const ringX = useSpring(-100, { damping: 32, stiffness: 220, mass: 0.7 });
  const ringY = useSpring(-100, { damping: 32, stiffness: 220, mass: 0.7 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!mq.matches || reduced) return;

    setIsPointerFine(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('[data-cursor], a, button, input, select, textarea') as HTMLElement | null;
      if (interactive) {
        const custom = interactive.getAttribute('data-cursor');
        if (custom && custom !== 'action') {
          setLabel(custom);
        } else {
          setLabel('');
        }
      } else {
        setLabel(null);
      }
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [x, y, ringX, ringY]);

  if (!isPointerFine) return null;

  const isHovering = label !== null;
  const hasText = Boolean(label && label.length > 0);

  return (
    <div className="pointer-events-none fixed inset-0 z-[120] hidden md:block">
      {/* Crosshair precision dot */}
      <motion.div
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible && !hasText ? 1 : 0,
          scale: isPressed ? 0.6 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#91A88F]"
      />
      {/* Architectural reticle / label ring */}
      <motion.div
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible ? 1 : 0,
          width: hasText ? 76 : isHovering ? 40 : 26,
          height: hasText ? 76 : isHovering ? 40 : 26,
          borderColor: hasText
            ? 'rgba(145, 168, 143, 0.9)'
            : isHovering
              ? 'rgba(145, 168, 143, 0.65)'
              : 'rgba(145, 168, 143, 0.4)',
          backgroundColor: hasText ? 'rgba(8, 10, 9, 0.82)' : 'rgba(8, 10, 9, 0)',
          scale: isPressed ? 0.86 : 1,
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border"
      >
        {hasText && (
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F5F3EE]">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
};
