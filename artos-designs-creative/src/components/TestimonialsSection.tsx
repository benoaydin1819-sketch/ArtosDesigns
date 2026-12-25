import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const SLOTS = [
  {
    index: '01',
    label: 'Residential Client Story',
    placeholder:
      'Reserved for verified homeowner feedback upon project handover — highlighting planning clarity, design collaboration, and spatial experience.',
  },
  {
    index: '02',
    label: 'Commercial Partner Note',
    placeholder:
      'Reserved for verified client review covering approval support, structural coordination, and consultancy guidance.',
  },
  {
    index: '03',
    label: 'Visualization & Interior Feedback',
    placeholder:
      'Reserved for verified client reflection on 3D exterior renders, interior atmosphere, and execution continuity.',
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden border-t border-[#F5F3EE]/8 bg-[#080A09] py-24 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-15" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#91A88F]">
                08 — Client Voices
              </span>
              <span className="h-[1px] w-12 bg-[#91A88F]/50" />
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium uppercase leading-[1.04] tracking-[-0.02em] text-[#F5F3EE]">
              Built On{' '}
              <span className="font-serif italic font-normal normal-case text-[#91A88F]">
                Verified Trust.
              </span>
            </h2>
          </div>

          <p className="max-w-md font-mono text-[10px] uppercase tracking-[0.2em] leading-relaxed text-[#A6AAA5]">
            We publish authentic feedback only. Verified client testimonials will be featured here
            once supplied directly by ARTOS clients.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SLOTS.map((slot, idx) => (
            <motion.div
              key={slot.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="flex flex-col justify-between border border-dashed border-[#91A88F]/28 bg-[#151916]/55 p-7 md:p-8"
            >
              <div>
                <div className="flex items-center justify-between text-[#91A88F]">
                  <Quote className="h-5 w-5 opacity-60" />
                  <span className="font-mono text-[10px] tracking-[0.24em] opacity-75">
                    SLOT {slot.index}
                  </span>
                </div>
                <p className="mt-6 font-serif italic text-lg leading-relaxed text-[#F5F3EE]/70">
                  &ldquo;{slot.placeholder}&rdquo;
                </p>
              </div>
              <div className="mt-8 border-t border-[#F5F3EE]/10 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F]">
                  {slot.label}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#A6AAA5]/70">
                  Awaiting verified client quote
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
