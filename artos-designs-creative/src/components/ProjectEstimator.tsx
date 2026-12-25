import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calculator, Info, Check } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteData';
import { soundEngine } from '../utils/sound';

const PROJECT_TYPES = [
  'Modern Villa',
  'Residential Home',
  'Multi-Storey Apartment',
  'Commercial Building',
  'Interior Renovation',
  'Landscape & Outdoor',
];

const SERVICE_OPTIONS = [
  'Architectural Planning',
  'Building Approval',
  'Structural Design',
  '3D Exterior Design',
  '3D Interior Design',
  'Land Survey',
  'Construction Consultancy',
  'Estimation & Cost Planning',
  'Landscape Design',
];

const BUDGET_RANGES = [
  'Exploring Options',
  'Compact / Value-Focused',
  'Mid-Range Custom',
  'Premium Bespoke',
  'Signature Luxury',
];

const VISUALIZATION_MODES = [
  'Exterior 3D Only',
  'Interior 3D Only',
  'Both Exterior & Interior 3D',
  'Not Needed Yet',
];

interface ProjectEstimatorProps {
  onRequestQuote: (summaryText: string) => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({ onRequestQuote }) => {
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [plotSize, setPlotSize] = useState('2,400 sq.ft');
  const [buildingArea, setBuildingArea] = useState(2800);
  const [floors, setFloors] = useState('G + 1 (2 Floors)');
  const [services, setServices] = useState<string[]>([
    'Architectural Planning',
    'Structural Design',
    '3D Exterior Design',
  ]);
  const [visualization, setVisualization] = useState(VISUALIZATION_MODES[2]);
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES[2]);
  const [location, setLocation] = useState('');

  const toggleService = (item: string) => {
    soundEngine.playClick();
    setServices((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
    );
  };

  const complexityLabel =
    buildingArea < 1600
      ? 'Boutique Scale'
      : buildingArea < 3500
        ? 'Signature Residence Scale'
        : buildingArea < 6500
          ? 'Estate / Multi-Level Scale'
          : 'Large-Scale Development';

  const summaryText = `Project Brief — ARTOS Estimator\n• Type: ${projectType}\n• Plot Size: ${plotSize}\n• Approx. Built-Up Area: ${buildingArea.toLocaleString()} sq.ft (${complexityLabel})\n• Floors: ${floors}\n• Services: ${services.length ? services.join(', ') : 'To be discussed'}\n• 3D Visualization: ${visualization}\n• Target Budget Direction: ${budgetRange}\n• Location: ${location || 'To be confirmed'}`;

  return (
    <section
      id="estimator"
      className="relative overflow-hidden border-t border-[#F5F3EE]/8 bg-[#080A09] py-24 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-20" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#91A88F]">
                06 — Interactive Project Estimator
              </span>
              <span className="h-[1px] w-12 bg-[#91A88F]/50" />
            </div>
            <h2 className="font-display text-3xl sm:text-5xl md:text-[3.5rem] font-medium uppercase leading-[1.03] tracking-[-0.02em] text-[#F5F3EE]">
              Let&apos;s Estimate Your{' '}
              <span className="font-serif italic font-normal normal-case text-[#91A88F]">
                Dream Project.
              </span>
            </h2>
          </div>

          <div className="flex items-start gap-2.5 max-w-md rounded-lg border border-[#91A88F]/20 bg-[#151916]/80 px-4 py-3 text-xs font-light text-[#A6AAA5]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#91A88F]" />
            <span>
              Indicative scope planner only — <strong className="text-[#F5F3EE] font-medium">not a fixed quote</strong>.
              Exact design fees and construction costs depend on site survey, structural requirements,
              and material specifications.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Interactive Inputs */}
          <div className="lg:col-span-7 space-y-7 border border-[#F5F3EE]/12 bg-[#151916]/75 p-6 md:p-8">
            {/* Project Type */}
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.24em] text-[#91A88F] mb-3">
                01. Project Type
              </label>
              <div className="flex flex-wrap gap-2">
                {PROJECT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setProjectType(type);
                    }}
                    className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-all cursor-pointer ${
                      projectType === type
                        ? 'border-[#91A88F] bg-[#91A88F] text-[#080A09] font-medium'
                        : 'border-[#F5F3EE]/15 text-[#A6AAA5] hover:border-[#91A88F]/60 hover:text-[#F5F3EE]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Plot size, Floors, Location */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                  02. Approx. Plot Size
                </label>
                <input
                  type="text"
                  value={plotSize}
                  onChange={(e) => setPlotSize(e.target.value)}
                  placeholder="e.g., 2,400 sq.ft"
                  className="w-full border border-[#F5F3EE]/15 bg-[#080A09]/70 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A6AAA5]/45 focus:border-[#91A88F] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                  03. Number of Floors
                </label>
                <select
                  value={floors}
                  onChange={(e) => setFloors(e.target.value)}
                  className="w-full border border-[#F5F3EE]/15 bg-[#080A09] px-4 py-3 text-sm text-[#F5F3EE] focus:border-[#91A88F] focus:outline-none"
                >
                  <option>Ground Only (1 Floor)</option>
                  <option>G + 1 (2 Floors)</option>
                  <option>G + 2 (3 Floors)</option>
                  <option>G + 3 or More</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                  04. Location / City
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter plot city/town"
                  className="w-full border border-[#F5F3EE]/15 bg-[#080A09]/70 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A6AAA5]/45 focus:border-[#91A88F] focus:outline-none"
                />
              </div>
            </div>

            {/* Built-up area slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#91A88F]">
                  05. Approximate Building Area
                </label>
                <span className="font-display text-lg text-[#F5F3EE]">
                  {buildingArea.toLocaleString()} <span className="font-mono text-xs text-[#A6AAA5]">sq.ft</span>
                </span>
              </div>
              <input
                type="range"
                min={600}
                max={12000}
                step={100}
                value={buildingArea}
                onChange={(e) => setBuildingArea(Number(e.target.value))}
                className="h-1.5 w-full appearance-none rounded-full bg-[#233D32] accent-[#91A88F] cursor-pointer"
              />
              <div className="mt-1.5 flex justify-between font-mono text-[9px] text-[#A6AAA5]/70">
                <span>600 sq.ft</span>
                <span>{complexityLabel}</span>
                <span>12,000+ sq.ft</span>
              </div>
            </div>

            {/* Design Services */}
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.24em] text-[#91A88F] mb-3">
                06. Preferred Design Services
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {SERVICE_OPTIONS.map((service) => {
                  const selected = services.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      className={`flex items-center justify-between border px-3 py-2.5 text-left text-xs transition-all cursor-pointer ${
                        selected
                          ? 'border-[#91A88F] bg-[#233D32]/45 text-[#F5F3EE]'
                          : 'border-[#F5F3EE]/12 bg-[#080A09]/45 text-[#A6AAA5] hover:border-[#91A88F]/40'
                      }`}
                    >
                      <span className="pr-2">{service}</span>
                      {selected && <Check className="h-3.5 w-3.5 shrink-0 text-[#91A88F]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Visualization & Budget Range */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                  07. 3D Visualization
                </label>
                <select
                  value={visualization}
                  onChange={(e) => setVisualization(e.target.value)}
                  className="w-full border border-[#F5F3EE]/15 bg-[#080A09] px-4 py-3 text-sm text-[#F5F3EE] focus:border-[#91A88F] focus:outline-none"
                >
                  {VISUALIZATION_MODES.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                  08. Budget Direction
                </label>
                <select
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full border border-[#F5F3EE]/15 bg-[#080A09] px-4 py-3 text-sm text-[#F5F3EE] focus:border-[#91A88F] focus:outline-none"
                >
                  {BUDGET_RANGES.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Right: Live Project Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-5 flex flex-col justify-between border border-[#91A88F]/35 bg-gradient-to-b from-[#151916] to-[#0b0e0c] p-6 md:p-8 shadow-[0_30px_70px_rgba(0,0,0,0.6)]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#F5F3EE]/10 pb-4">
                <div className="flex items-center gap-2.5 text-[#91A88F]">
                  <Calculator className="h-4 w-4" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.26em]">
                    Indicative Project Summary
                  </span>
                </div>
                <span className="rounded-full bg-[#233D32]/65 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#91A88F]">
                  {services.length} Selected
                </span>
              </div>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between gap-4 border-b border-[#F5F3EE]/8 pb-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6AAA5]">
                    Typology
                  </dt>
                  <dd className="text-right font-medium text-[#F5F3EE]">{projectType}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#F5F3EE]/8 pb-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6AAA5]">
                    Plot / Scale
                  </dt>
                  <dd className="text-right text-[#F5F3EE]">
                    {plotSize || '—'} · {buildingArea.toLocaleString()} sq.ft
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#F5F3EE]/8 pb-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6AAA5]">
                    Levels
                  </dt>
                  <dd className="text-right text-[#F5F3EE]">{floors}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#F5F3EE]/8 pb-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6AAA5]">
                    3D Visualization
                  </dt>
                  <dd className="text-right text-[#F5F3EE]">{visualization}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#F5F3EE]/8 pb-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6AAA5]">
                    Budget Direction
                  </dt>
                  <dd className="text-right text-[#91A88F]">{budgetRange}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#F5F3EE]/8 pb-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6AAA5]">
                    Project Scale Tier
                  </dt>
                  <dd className="text-right text-[#F5F3EE]">{complexityLabel}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6AAA5] mb-2">
                    Included Disciplines
                  </dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {services.length ? (
                      services.map((s) => (
                        <span
                          key={s}
                          className="border border-[#91A88F]/30 bg-[#080A09]/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#F5F3EE]/90"
                        >
                          {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-[#A6AAA5]">Select at least one service</span>
                    )}
                  </dd>
                </div>
              </dl>

              <p className="mt-6 rounded border border-[#F5F3EE]/10 bg-[#080A09]/60 p-3.5 text-[11px] font-light leading-relaxed text-[#A6AAA5]">
                No automated price is displayed to avoid misleading estimates. Share this brief with
                ARTOS to receive a realistic, site-specific consultation and personalized proposal.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onRequestQuote(summaryText);
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#91A88F] px-6 py-4 font-mono text-[11px] uppercase tracking-[0.22em] font-medium text-[#080A09] transition-colors hover:bg-[#F5F3EE] cursor-pointer"
              >
                <span>Request A Personalized Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={buildWhatsAppUrl(summaryText)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F5F3EE]/25 px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F3EE] transition-colors hover:border-[#91A88F]"
              >
                Send Summary via WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
