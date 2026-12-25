import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROCESS_STAGES } from '../data/siteData';
import { soundEngine } from '../utils/sound';

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#F5F3EE]/8 bg-[#0b0e0c] py-24 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-20" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
        <div className="mb-14 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#91A88F]">
                05 — Our Design Process
              </span>
              <span className="h-[1px] w-12 bg-[#91A88F]/50" />
            </div>
            <h2 className="font-display text-3xl sm:text-5xl md:text-[3.5rem] font-medium uppercase leading-[1.03] tracking-[-0.02em] text-[#F5F3EE]">
              From First Thought To{' '}
              <span className="font-serif italic font-normal normal-case text-[#91A88F]">
                Final Form.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm md:text-base font-light leading-relaxed text-[#A6AAA5]">
            A disciplined five-stage architectural workflow designed to give you creative clarity,
            technical confidence, and seamless progress from idea to documentation.
          </p>
        </div>

        {/* Desktop horizontal timeline */}
        <div className="hidden lg:block">
          <div className="relative mb-10 h-[1px] w-full bg-[#F5F3EE]/12">
            <motion.div
              style={{ scaleX: lineScale }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#233D32] via-[#91A88F] to-[#F5F3EE]"
            />
          </div>

          <div className="grid grid-cols-5 gap-6">
            {PROCESS_STAGES.map((stage, idx) => {
              const active = activeIdx === idx;
              return (
                <motion.button
                  key={stage.number}
                  type="button"
                  onMouseEnter={() => {
                    setActiveIdx(idx);
                    soundEngine.playHover();
                  }}
                  onClick={() => {
                    setActiveIdx(idx);
                    soundEngine.playClick();
                  }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                  className={`group relative flex flex-col justify-between border p-6 text-left transition-all duration-400 cursor-pointer ${
                    active
                      ? 'border-[#91A88F] bg-[#151916] shadow-[0_20px_50px_rgba(0,0,0,0.5)]'
                      : 'border-[#F5F3EE]/10 bg-[#080A09]/55 hover:border-[#91A88F]/45'
                  }`}
                >
                  {/* Connector dot */}
                  <span
                    className={`absolute -top-[45px] left-6 h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                      active
                        ? 'border-[#91A88F] bg-[#91A88F] scale-125 shadow-[0_0_16px_rgba(145,168,143,0.9)]'
                        : 'border-[#91A88F]/45 bg-[#080A09]'
                    }`}
                  />

                  <div>
                    <span className="font-mono text-xs tracking-[0.26em] text-[#91A88F]">
                      {stage.number}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-medium uppercase tracking-tight text-[#F5F3EE]">
                      {stage.title}
                    </h3>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#A6AAA5]">
                      {stage.subtitle}
                    </p>
                    <p className="mt-4 text-sm font-light leading-relaxed text-[#A6AAA5]">
                      {stage.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-1.5 border-t border-[#F5F3EE]/10 pt-4">
                    {stage.outputs.map((out) => (
                      <li
                        key={out}
                        className="flex items-center gap-2 font-mono text-[10px] text-[#F5F3EE]/80"
                      >
                        <span className="h-1 w-1 rounded-full bg-[#91A88F]" />
                        {out}
                      </li>
                    ))}
                  </ul>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet vertical timeline */}
        <div className="relative space-y-6 lg:hidden pl-6 border-l border-[#91A88F]/30">
          {PROCESS_STAGES.map((stage, idx) => (
            <motion.div
              key={stage.number}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="relative border border-[#F5F3EE]/12 bg-[#151916] p-6"
            >
              <span className="absolute -left-[29px] top-7 h-2.5 w-2.5 rounded-full bg-[#91A88F] shadow-[0_0_12px_rgba(145,168,143,0.8)]" />
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-xs tracking-[0.24em] text-[#91A88F]">
                  {stage.number}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A6AAA5]">
                  {stage.subtitle}
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-medium uppercase text-[#F5F3EE]">
                {stage.title}
              </h3>
              <p className="mt-2.5 text-sm font-light leading-relaxed text-[#A6AAA5]">
                {stage.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {stage.outputs.map((out) => (
                  <span
                    key={out}
                    className="rounded-full border border-[#91A88F]/30 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#F5F3EE]/85"
                  >
                    {out}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
