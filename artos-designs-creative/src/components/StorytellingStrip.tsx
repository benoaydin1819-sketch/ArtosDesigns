import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { STORYTELLING_STEPS } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export const StorytellingStrip: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              end: 'bottom 45%',
              scrub: 0.7,
            },
          }
        );
      }

      gsap.from('.story-step-card', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Architectural Storytelling Sequence"
      className="relative overflow-hidden border-y border-[#F5F3EE]/8 bg-[#0b0e0c] py-20 md:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(35,61,50,0.22),transparent_65%)]" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#91A88F]">
              Architectural Continuum
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium uppercase tracking-tight text-[#F5F3EE]">
              How Vision Becomes Structure
            </h2>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#A6AAA5]">
            Idea → Reality
          </p>
        </div>

        {/* GSAP scroll-scrubbed horizontal rule */}
        <div className="relative mb-10 h-[1px] w-full bg-[#F5F3EE]/12 overflow-hidden">
          <div
            ref={progressLineRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#233D32] via-[#91A88F] to-[#F5F3EE]"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {STORYTELLING_STEPS.map((step, i) => (
            <div
              key={step.label}
              className="story-step-card group relative flex flex-col justify-between border-l border-[#91A88F]/20 pl-4 py-1"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#91A88F]">
                    {step.index}
                  </span>
                  {i < STORYTELLING_STEPS.length - 1 && (
                    <ArrowRight className="hidden lg:block h-3 w-3 text-[#91A88F]/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#91A88F]" />
                  )}
                </div>
                <h3 className="mt-3 font-display text-base font-medium tracking-[0.14em] text-[#F5F3EE]">
                  {step.label}
                </h3>
              </div>
              <p className="mt-2.5 text-xs font-light leading-relaxed text-[#A6AAA5]">
                {step.caption}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
