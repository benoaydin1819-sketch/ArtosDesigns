# ARTOS DESIGNS CREATIVE

Premium dark-luxury architectural design studio website built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, and Three.js.

## Features
- Cinematic animated line-draw intro loader with skip option
- Full-screen parallax architectural hero with rotating headlines and blueprint framing
- Scroll-linked Blueprint → Reality transition (with manual scrub slider)
- GSAP ScrollTrigger storytelling sequence (`IDEA → DESIGN → PLAN → STRUCTURE → VISUALIZATION → REALITY`)
- Interactive 8-service showcase with sticky preview panel and deliverable modals
- Filterable portfolio concept gallery, horizontal visual index, and detail modal
- Interactive Three.js 3D villa studio (orbit/zoom, Solid / Blueprint / Exploded modes, Day / Dusk / Night lighting)
- 5-stage design process timeline (horizontal desktop / vertical mobile)
- Indicative Project Estimator and Vision Builder that dispatch structured briefs to Contact / WhatsApp
- Validated Contact form with optional reference file upload preview and direct WhatsApp integration (`7373135863`)
- Responsive layout, subtle Web Audio UI sound toggle (disabled by default), reduced-motion support, and SEO/JSON-LD metadata

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Replacing Assets & Connecting Integrations
- **Real Building & Project Photos**: Replace the image files inside `public/images/` or update paths in `src/data/siteData.ts`.
- **Contact Form Email Backend**: Wire the form submission in `src/components/ContactSection.tsx` to your preferred backend (e.g., Formspree, Resend, or custom API). WhatsApp dispatch (`https://wa.me/917373135863`) works out of the box.
- **Map, Instagram & Testimonials**: Update the studio address map embed in `ContactSection.tsx`, Instagram URL in `Footer.tsx`, and verified client quotes in `TestimonialsSection.tsx`.
