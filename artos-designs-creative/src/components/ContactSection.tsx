import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Upload,
  X,
} from 'lucide-react';
import { CONTACT_PHONE, buildWhatsAppUrl } from '../data/siteData';
import { soundEngine } from '../utils/sound';

interface ContactSectionProps {
  prefilledMessage?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefilledMessage = '' }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Modern Villa / Residence');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('To be discussed');
  const [message, setMessage] = useState(prefilledMessage);
  const [fileName, setFileName] = useState<string | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
      setSubmitted(false);
    }
  }, [prefilledMessage]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => setFilePreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setFilePreview(null);
    }
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      next.phone = 'Please enter a valid contact number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) next.message = 'Please share a brief note about your project.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playClick();
    if (!validate()) return;
    setSubmitted(true);
  };

  const whatsappBrief = buildWhatsAppUrl(
    `Hello ARTOS DESIGNS CREATIVE,\nName: ${name || 'Prospective Client'}\nPhone: ${phone || '—'}\nEmail: ${email || '—'}\nProject Type: ${projectType}\nLocation: ${location || '—'}\nBudget Direction: ${budget}\nReference File: ${fileName || 'None attached'}\n\nMessage:\n${message || 'I would like to discuss my upcoming architectural project.'}`
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#F5F3EE]/8 bg-[#0b0e0c] py-24 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-25" />
      <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-[#233D32]/25 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Narrative & Direct Contact */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#91A88F]">
                  09 — Start Your Project
                </span>
                <span className="h-[1px] w-12 bg-[#91A88F]/50" />
              </div>
              <h2 className="font-display text-3xl sm:text-5xl md:text-[3.5rem] font-medium uppercase leading-[1.03] tracking-[-0.02em] text-[#F5F3EE]">
                Your Dream Space Starts{' '}
                <span className="font-serif italic font-normal normal-case text-[#91A88F]">
                  Here.
                </span>
              </h2>
              <p className="mt-6 text-base font-light leading-relaxed text-[#A6AAA5]">
                Have an idea, a plot, or a vision for your future space? Let&apos;s transform it
                into a thoughtfully designed reality.
              </p>

              {/* Direct line card */}
              <div className="mt-9 space-y-4">
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="group flex items-center justify-between border border-[#91A88F]/28 bg-[#151916] p-5 transition-colors hover:border-[#91A88F]"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#233D32]/65 text-[#91A88F]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#91A88F]">
                        Phone / WhatsApp
                      </p>
                      <p className="font-display text-xl tracking-wider text-[#F5F3EE]">
                        {CONTACT_PHONE}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#91A88F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={whatsappBrief}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border border-[#91A88F] bg-[#233D32]/50 p-5 transition-colors hover:bg-[#91A88F] hover:text-[#080A09]"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#080A09]/40 text-[#91A88F] group-hover:text-[#080A09] group-hover:bg-[#080A09]/15">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#91A88F] group-hover:text-[#080A09]/80">
                        Instant Conversation
                      </p>
                      <p className="font-mono text-xs uppercase tracking-[0.2em] font-medium">
                        Chat on WhatsApp
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Map placeholder note until address confirmed */}
            <div className="flex items-start gap-3 border border-dashed border-[#F5F3EE]/18 bg-[#080A09]/60 p-5 text-xs font-light leading-relaxed text-[#A6AAA5]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#91A88F]" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F3EE] mb-1">
                  Studio Location Map
                </p>
                <p>
                  Interactive Google Maps embed will be activated once the exact verified studio
                  street address is confirmed. Reach out directly on{' '}
                  <span className="text-[#F5F3EE]">{CONTACT_PHONE}</span> to schedule a consultation.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 border border-[#91A88F]/25 bg-[#151916] p-6 sm:p-8 md:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.6)]"
          >
            {submitted ? (
              <div className="flex flex-col items-start gap-5 py-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#233D32]/70 text-[#91A88F]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-display text-3xl uppercase text-[#F5F3EE]">
                  Enquiry Prepared Successfully.
                </h3>
                <p className="max-w-lg text-sm font-light leading-relaxed text-[#A6AAA5]">
                  Thank you, <span className="text-[#F5F3EE]">{name}</span>. Because this website
                  currently runs without a connected email server backend, click below to send your
                  validated project enquiry directly to ARTOS on WhatsApp so nothing is missed.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={whatsappBrief}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#91A88F] px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.22em] font-medium text-[#080A09] hover:bg-[#F5F3EE] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Now via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-full border border-[#F5F3EE]/25 px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F3EE] hover:border-[#91A88F] cursor-pointer"
                  >
                    Edit Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full border border-[#F5F3EE]/15 bg-[#080A09]/70 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A6AAA5]/45 focus:border-[#91A88F] focus:outline-none"
                    />
                    {errors.name && <p className="mt-1 font-mono text-[10px] text-rose-400">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                      Phone Number *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Your phone / WhatsApp"
                      className="w-full border border-[#F5F3EE]/15 bg-[#080A09]/70 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A6AAA5]/45 focus:border-[#91A88F] focus:outline-none"
                    />
                    {errors.phone && <p className="mt-1 font-mono text-[10px] text-rose-400">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-email" className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                      Email Address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full border border-[#F5F3EE]/15 bg-[#080A09]/70 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A6AAA5]/45 focus:border-[#91A88F] focus:outline-none"
                    />
                    {errors.email && <p className="mt-1 font-mono text-[10px] text-rose-400">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-type" className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                      Project Type
                    </label>
                    <select
                      id="c-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full border border-[#F5F3EE]/15 bg-[#080A09] px-4 py-3 text-sm text-[#F5F3EE] focus:border-[#91A88F] focus:outline-none"
                    >
                      <option>Modern Villa / Residence</option>
                      <option>Residential Building</option>
                      <option>Commercial Architecture</option>
                      <option>Interior Design</option>
                      <option>Building Approval &amp; Planning</option>
                      <option>Structural Design</option>
                      <option>Landscape Design</option>
                      <option>Land Survey / Consultancy</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-location" className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                      Project Location
                    </label>
                    <input
                      id="c-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="City / town / area"
                      className="w-full border border-[#F5F3EE]/15 bg-[#080A09]/70 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A6AAA5]/45 focus:border-[#91A88F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-budget" className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                      Approximate Budget
                    </label>
                    <input
                      id="c-budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="Optional budget direction"
                      className="w-full border border-[#F5F3EE]/15 bg-[#080A09]/70 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A6AAA5]/45 focus:border-[#91A88F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-message" className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                    Project Message *
                  </label>
                  <textarea
                    id="c-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your plot, goals, preferred style, or timeline..."
                    className="w-full resize-y border border-[#F5F3EE]/15 bg-[#080A09]/70 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A6AAA5]/45 focus:border-[#91A88F] focus:outline-none"
                  />
                  {errors.message && <p className="mt-1 font-mono text-[10px] text-rose-400">{errors.message}</p>}
                </div>

                {/* Reference plan/image upload */}
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#91A88F] mb-2">
                    Upload Project Reference Image or Plan (Optional)
                  </span>
                  <div className="flex flex-wrap items-center gap-4">
                    <label className="inline-flex items-center gap-2.5 border border-dashed border-[#91A88F]/45 bg-[#080A09]/50 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F3EE] hover:border-[#91A88F] cursor-pointer">
                      <Upload className="h-3.5 w-3.5 text-[#91A88F]" />
                      <span>{fileName ? 'Change File' : 'Choose Image / PDF'}</span>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={handleFile}
                        className="sr-only"
                      />
                    </label>
                    {fileName && (
                      <div className="flex items-center gap-2 rounded-full border border-[#F5F3EE]/15 bg-[#080A09]/70 px-3 py-1.5 text-xs text-[#F5F3EE]">
                        {filePreview && (
                          <img src={filePreview} alt="" className="h-5 w-5 rounded-full object-cover" />
                        )}
                        <span className="max-w-[180px] truncate">{fileName}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setFileName(null);
                            setFilePreview(null);
                          }}
                          aria-label="Remove uploaded file"
                          className="text-[#A6AAA5] hover:text-[#F5F3EE] cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#F5F3EE] px-7 py-4 font-mono text-[11px] uppercase tracking-[0.22em] font-medium text-[#080A09] transition-colors hover:bg-[#91A88F] cursor-pointer"
                  >
                    <span>Send Project Enquiry</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <a
                    href={whatsappBrief}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full border border-[#91A88F]/45 px-6 py-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F3EE] transition-colors hover:bg-[#233D32]/65"
                  >
                    <MessageCircle className="h-4 w-4 text-[#91A88F]" />
                    Chat on WhatsApp
                  </a>
                </div>

                <p className="font-mono text-[9px] leading-relaxed text-[#A6AAA5]/70">
                  Note: Direct email submission requires connecting a backend endpoint (e.g., Formspree,
                  Resend, or custom API). Until configured, enquiries can be dispatched instantly via
                  WhatsApp.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
