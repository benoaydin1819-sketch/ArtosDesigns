import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Info, X } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  ProjectItem,
  buildWhatsAppUrl,
} from '../data/siteData';
import { soundEngine } from '../utils/sound';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const openProject = (project: ProjectItem) => {
    soundEngine.playClick();
    setGalleryIndex(0);
    setSelectedProject(project);
  };

  const scrollStrip = (dir: 'left' | 'right') => {
    if (!stripRef.current) return;
    stripRef.current.scrollBy({
      left: dir === 'right' ? 420 : -420,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-[#F5F3EE]/8 bg-[#0b0e0c] py-24 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-20" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
        {/* Heading */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#91A88F]">
                03 — Architectural Portfolio
              </span>
              <span className="h-[1px] w-12 bg-[#91A88F]/50" />
            </div>
            <h2 className="font-display text-3xl sm:text-5xl md:text-[3.5rem] font-medium uppercase leading-[1.03] tracking-[-0.02em] text-[#F5F3EE]">
              Concept Studies &amp;{' '}
              <span className="font-serif italic font-normal normal-case text-[#91A88F]">
                Visual Direction.
              </span>
            </h2>
          </div>

          <div className="flex items-start gap-2.5 max-w-md rounded-lg border border-[#91A88F]/20 bg-[#151916]/70 px-4 py-3 text-xs font-light leading-relaxed text-[#A6AAA5]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#91A88F]" />
            <span>
              Curated <strong className="text-[#F5F3EE] font-medium">illustrative architectural concepts</strong>{' '}
              representing ARTOS&apos;s visual direction — structured so verified company projects can be
              plugged in directly as they are published.
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-12 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedCategory(cat);
                }}
                className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer ${
                  active
                    ? 'border-[#91A88F] bg-[#91A88F] text-[#080A09] font-medium'
                    : 'border-[#F5F3EE]/15 bg-transparent text-[#A6AAA5] hover:border-[#91A88F]/60 hover:text-[#F5F3EE]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Alternating Editorial Showcase */}
        <div className="space-y-16 md:space-y-24">
          {filtered.map((project, idx) => {
            const isWide = project.layoutType === 'wide' || filtered.length === 1;
            const imageOnRight = idx % 2 === 1;

            if (isWide) {
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => openProject(project)}
                  data-cursor="OPEN"
                  className="group relative overflow-hidden border border-[#F5F3EE]/12 bg-[#151916] cursor-pointer"
                >
                  <div className="relative aspect-[16/9] md:aspect-[21/10] w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080A09]/92 via-[#080A09]/25 to-transparent" />
                    <div className="absolute top-5 left-5 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#080A09]/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#91A88F] backdrop-blur-md">
                        {project.category}
                      </span>
                      <span className="rounded-full border border-[#F5F3EE]/20 bg-[#080A09]/65 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#F5F3EE]/85 backdrop-blur-md">
                        {project.statusLabel}
                      </span>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                      <div className="max-w-2xl">
                        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#91A88F]">
                          {project.tag} · {project.dimensionsMeta}
                        </p>
                        <h3 className="mt-2 font-display text-2xl sm:text-4xl md:text-5xl font-medium uppercase tracking-tight text-[#F5F3EE]">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-sm md:text-base font-light text-[#A6AAA5]">
                          {project.concept}
                        </p>
                      </div>
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#91A88F]/60 bg-[#080A09]/60 text-[#F5F3EE] backdrop-blur-md transition-all duration-300 group-hover:bg-[#91A88F] group-hover:text-[#080A09] group-hover:scale-110">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            }

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => openProject(project)}
                data-cursor="OPEN"
                className="group grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center cursor-pointer"
              >
                <div
                  className={`relative overflow-hidden border border-[#F5F3EE]/12 bg-[#151916] lg:col-span-7 ${
                    imageOnRight ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#080A09]/55 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 rounded-full bg-[#080A09]/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#91A88F] backdrop-blur-md">
                      {project.statusLabel}
                    </div>
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 ${
                    imageOnRight ? 'lg:order-1 lg:pr-8' : 'lg:pl-8'
                  }`}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#91A88F]">
                    {project.tag} · {project.category}
                  </p>
                  <h3 className="mt-3 font-display text-2xl sm:text-4xl font-medium uppercase leading-tight tracking-tight text-[#F5F3EE] transition-colors group-hover:text-[#91A88F]">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-sm md:text-base font-light leading-relaxed text-[#A6AAA5]">
                    {project.concept}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.materials.slice(0, 3).map((mat) => (
                      <span
                        key={mat}
                        className="border border-[#F5F3EE]/12 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#A6AAA5]"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#F5F3EE] transition-colors group-hover:text-[#91A88F]">
                    <span>Explore Concept Study</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Horizontal Scrolling Architectural Strip */}
        <div className="mt-24 border-t border-[#F5F3EE]/10 pt-14">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#91A88F]">
                Horizontal Gallery
              </p>
              <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-medium uppercase text-[#F5F3EE]">
                Quick Visual Index
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollStrip('left')}
                aria-label="Scroll gallery left"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F3EE]/20 text-[#F5F3EE] hover:border-[#91A88F] hover:text-[#91A88F] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollStrip('right')}
                aria-label="Scroll gallery right"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F3EE]/20 text-[#F5F3EE] hover:border-[#91A88F] hover:text-[#91A88F] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={stripRef}
            className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
          >
            {PROJECTS.map((item) => (
              <button
                key={`strip-${item.id}`}
                type="button"
                onClick={() => openProject(item)}
                className="group relative w-[78vw] sm:w-[360px] shrink-0 snap-start overflow-hidden border border-[#F5F3EE]/12 bg-[#151916] text-left cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080A09]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#91A88F]">
                      {item.category}
                    </span>
                    <p className="mt-1 font-display text-lg uppercase text-[#F5F3EE]">
                      {item.title}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[185] flex items-center justify-center bg-[#080A09]/92 p-4 md:p-8 backdrop-blur-lg"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-[#91A88F]/28 bg-[#151916] shadow-[0_40px_120px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project detail"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#080A09]/80 text-[#F5F3EE] border border-[#F5F3EE]/25 hover:border-[#91A88F] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080A09]">
                <img
                  src={selectedProject.gallery[galleryIndex]}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151916] via-transparent to-[#080A09]/30" />

                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                  <div className="flex gap-2">
                    {selectedProject.gallery.map((img, i) => (
                      <button
                        key={`${selectedProject.id}-thumb-${i}`}
                        type="button"
                        onClick={() => setGalleryIndex(i)}
                        className={`h-12 w-16 overflow-hidden border transition-all cursor-pointer ${
                          i === galleryIndex
                            ? 'border-[#91A88F] opacity-100'
                            : 'border-[#F5F3EE]/25 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                  <span className="rounded-full bg-[#080A09]/80 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#91A88F] backdrop-blur-md">
                    {selectedProject.statusLabel}
                  </span>
                </div>
              </div>

              <div className="p-6 md:p-10">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.26em] text-[#91A88F]">
                  <span>{selectedProject.tag}</span>
                  <span>·</span>
                  <span>{selectedProject.category}</span>
                  <span>·</span>
                  <span>{selectedProject.dimensionsMeta}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-3xl sm:text-4xl font-medium uppercase text-[#F5F3EE]"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-4 text-base font-light leading-relaxed text-[#A6AAA5]">
                  {selectedProject.narrative}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 border-y border-[#F5F3EE]/10 py-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#91A88F] mb-3">
                      Architectural Highlights
                    </p>
                    <ul className="space-y-2">
                      {selectedProject.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm font-light text-[#F5F3EE]/90">
                          <span className="mt-2 h-1 w-1 rounded-full bg-[#91A88F] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#91A88F] mb-3">
                      Material Direction
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.materials.map((m) => (
                        <span
                          key={m}
                          className="rounded-full border border-[#91A88F]/30 bg-[#080A09]/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F3EE]/85"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ARTOS DESIGNS CREATIVE, I love the visual direction of "${selectedProject.title}" (${selectedProject.category}) and would like to discuss a similar concept for my project.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#91A88F] px-6 py-3 font-mono text-[10px] uppercase tracking-[0.22em] font-medium text-[#080A09] hover:bg-[#F5F3EE] transition-colors"
                  >
                    Design Something Similar
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-full border border-[#F5F3EE]/20 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#A6AAA5] hover:text-[#F5F3EE] cursor-pointer"
                  >
                    Back to Portfolio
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
