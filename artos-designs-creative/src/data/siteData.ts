export const CONTACT_PHONE = '7373135863';
export const CONTACT_WHATSAPP_NUMBER = '917373135863';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  deliverables: string[];
  idealFor: string;
  phaseTag: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category:
    | 'Modern Villas'
    | 'Residential Buildings'
    | 'Interior Design'
    | 'Commercial Architecture'
    | '3D Visualizations'
    | 'Conceptual Architecture';
  tag: string;
  statusLabel: string;
  concept: string;
  narrative: string;
  highlights: string[];
  materials: string[];
  image: string;
  gallery: string[];
  layoutType: 'wide' | 'split-left' | 'split-right';
  dimensionsMeta: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  outputs: string[];
}

export interface StorytellingStep {
  label: string;
  index: string;
  caption: string;
}

export const IMAGES = {
  heroVilla: '/images/hero-villa.jpg',
  aboutStudio: '/images/about-studio.jpg',
  interiorLiving: '/images/interior-living.jpg',
  commercialFacade: '/images/commercial-facade.jpg',
  landscapeGarden: '/images/landscape-garden.jpg',
  blueprintDesk: '/images/blueprint-desk.jpg',
  residentialTower: '/images/residential-building.jpg',
  conceptPavilion: '/images/concept-pavilion.jpg',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'architectural-planning',
    number: '01',
    title: 'Architectural Planning',
    shortDescription:
      'Creative floor plans, building layouts, space optimization, and architectural concepts.',
    fullDescription:
      'Every enduring building starts with a clear spatial hierarchy. We translate site conditions, climate orientation, movement flow, and lifestyle aspirations into intelligent floor plans and expressive architectural forms tailored to your plot.',
    image: IMAGES.blueprintDesk,
    deliverables: [
      'Site orientation & zoning studies',
      '2D conceptual & working floor plans',
      'Circulation & natural daylight optimization',
      'Elevation direction & massing concepts',
    ],
    idealFor: 'New residences, villas, commercial plots & renovations',
    phaseTag: 'PLAN & CONCEPT',
  },
  {
    id: 'building-approval',
    number: '02',
    title: 'Building Approval',
    shortDescription:
      'Planning documentation and assistance with building approval processes.',
    fullDescription:
      'Navigating municipal setbacks, coverage ratios, and statutory drawing formats requires precision. We prepare structured submission drawings and coordinate approval documentation so your project moves cleanly from concept toward execution.',
    image: IMAGES.aboutStudio,
    deliverables: [
      'Statutory submission drawing sets',
      'Setback, FSI & coverage verification support',
      'Technical documentation & revisions',
      'Coordination assistance through approval workflow',
    ],
    idealFor: 'Homeowners, developers & commercial landowners',
    phaseTag: 'DOCUMENTATION',
  },
  {
    id: 'structural-design',
    number: '03',
    title: 'Structural Design',
    shortDescription:
      'Structural planning, engineering coordination, and building stability-focused design solutions.',
    fullDescription:
      'Beauty and structural integrity are inseparable. We coordinate load paths, framing grids, foundation concepts, and reinforcement planning to support resilient, buildable, and efficient construction.',
    image: IMAGES.residentialTower,
    deliverables: [
      'Structural grid & framing concepts',
      'Column, beam & slab coordination',
      'Foundation & load-distribution planning',
      'Architectural-to-structural drawing alignment',
    ],
    idealFor: 'Multi-storey residences, cantilevered villas & commercial frames',
    phaseTag: 'ENGINEERING',
  },
  {
    id: '3d-exterior-interior',
    number: '04',
    title: '3D Exterior & Interior Design',
    shortDescription:
      'Photorealistic architectural visualization, interior concepts, materials, lighting, and immersive 3D renders.',
    fullDescription:
      'Experience the mood, proportions, materiality, and lighting of your space before ground is broken. Our studio crafts high-clarity 3D exterior views and tactile interior compositions that remove guesswork from design decisions.',
    image: IMAGES.interiorLiving,
    deliverables: [
      'Day & dusk photorealistic exterior renders',
      'Interior spatial & lighting mood visualizations',
      'Material, facade & finish palette curation',
      'Presentation boards for decision confidence',
    ],
    idealFor: 'Clients who want crystal-clear pre-construction visualization',
    phaseTag: 'VISUALIZATION',
  },
  {
    id: 'land-survey',
    number: '05',
    title: 'Land Survey',
    shortDescription:
      'Site analysis, land measurements, and survey-related planning support.',
    fullDescription:
      'Accurate architecture begins with verified ground truth. We support land measurement review, boundary assessment, level mapping, and site analysis so your design respects exact plot geometry and surrounding context.',
    image: IMAGES.conceptPavilion,
    deliverables: [
      'Plot dimension & boundary planning support',
      'Access road, context & setback assessment',
      'Solar path & breeze orientation notes',
      'Pre-design site readiness review',
    ],
    idealFor: 'Newly acquired plots, sloped terrain & irregular sites',
    phaseTag: 'SITE INTELLIGENCE',
  },
  {
    id: 'construction-consultancy',
    number: '06',
    title: 'Construction Consultancy',
    shortDescription:
      'Professional support and guidance through construction planning and execution.',
    fullDescription:
      'Great drawings realize their potential when guided faithfully on site. We offer practical consultancy across execution sequencing, drawing clarifications, material selection reviews, and architectural quality checkpoints.',
    image: IMAGES.commercialFacade,
    deliverables: [
      'Execution planning & sequencing guidance',
      'Drawing clarifications during construction',
      'Material & finish review consultations',
      'Design-intent continuity oversight',
    ],
    idealFor: 'Owners seeking confident design-to-site alignment',
    phaseTag: 'EXECUTION',
  },
  {
    id: 'estimation-cost-planning',
    number: '07',
    title: 'Estimation & Cost Planning',
    shortDescription:
      'Quantity estimation, budgeting, and project cost planning.',
    fullDescription:
      'Sound planning pairs ambition with financial clarity. We prepare structured quantity assessments and indicative budgeting frameworks to help you compare design options and plan phased expenditure responsibly.',
    image: IMAGES.blueprintDesk,
    deliverables: [
      'Indicative area & scope-based budgeting frameworks',
      'Material quantity take-off support',
      'Value-oriented specification options',
      'Phased expenditure planning guidance',
    ],
    idealFor: 'Budget-conscious builds & multi-stage project planning',
    phaseTag: 'FINANCIAL CLARITY',
  },
  {
    id: 'landscape-design',
    number: '08',
    title: 'Landscape Design',
    shortDescription:
      'Outdoor space concepts, greenery, garden layouts, and architectural landscape integration.',
    fullDescription:
      'We dissolve the threshold between architecture and nature. Courtyards, reflecting courts, shaded pergolas, hardscape geometry, and layered planting palettes extend your living experience seamlessly outdoors.',
    image: IMAGES.landscapeGarden,
    deliverables: [
      'Courtyard & garden spatial layouts',
      'Hardscape, pathways & water-feature concepts',
      'Planting zone & greenery integration',
      'Architectural outdoor lighting direction',
    ],
    idealFor: 'Villas, rooftop terraces, courtyards & hospitality spaces',
    phaseTag: 'OUTDOOR LIVING',
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Modern Villas',
  'Residential Buildings',
  'Interior Design',
  'Commercial Architecture',
  '3D Visualizations',
  'Conceptual Architecture',
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'obsidian-courtyard-villa',
    title: 'Obsidian Courtyard Villa',
    category: 'Modern Villas',
    tag: 'CONCEPT STUDY — 01',
    statusLabel: 'Architectural Concept Sample',
    concept:
      'A cantilevered dark concrete and frameless glass sanctuary organized around a tranquil reflecting pool and forest-edge greenery.',
    narrative:
      'Conceived to demonstrate ARTOS’s dark luxury residential language, this sample concept balances sheltered concrete planes with generous double-height glazing. Deep eaves temper daylight while framing uninterrupted garden reflections.',
    highlights: [
      'Cantilevered upper gallery with minimal structural edge',
      'Seamless indoor-outdoor pool terrace transition',
      'Warm recessed soffit illumination for dramatic twilight presence',
    ],
    materials: ['Board-Formed Charcoal Concrete', 'Low-Iron Glazing', 'Fluted Timber Soffits', 'Basalt Paving'],
    image: IMAGES.heroVilla,
    gallery: [IMAGES.heroVilla, IMAGES.interiorLiving, IMAGES.landscapeGarden],
    layoutType: 'wide',
    dimensionsMeta: 'CONCEPT / VILLA TYPOLOGY',
  },
  {
    id: 'forest-edge-atelier',
    title: 'The Quiet Concrete Residence',
    category: '3D Visualizations',
    tag: 'CONCEPT STUDY — 02',
    statusLabel: 'Sample Visualization Showcase',
    concept:
      'Sculpted graphite plaster planes intersected by recessed timber glazing and cascading courtyard planting.',
    narrative:
      'Designed as a study in proportion and calm materiality, this exterior visualization explores how soft overcast light reveals depth across recessed apertures and monolithic concrete fins.',
    highlights: [
      'Geometric parapet line creating a crisp studio silhouette',
      'Vertical greenery pockets integrated into structural bays',
      'Controlled window framing for privacy and daylight',
    ],
    materials: ['Graphite Mineral Plaster', 'Brushed Dark Aluminum', 'Architectural Concrete', 'Native Ferns'],
    image: IMAGES.aboutStudio,
    gallery: [IMAGES.aboutStudio, IMAGES.blueprintDesk, IMAGES.heroVilla],
    layoutType: 'split-left',
    dimensionsMeta: 'CONCEPT / FACADE STUDY',
  },
  {
    id: 'monolith-living-gallery',
    title: 'Monolith Living Gallery',
    category: 'Interior Design',
    tag: 'CONCEPT STUDY — 03',
    statusLabel: 'Sample Interior Concept',
    concept:
      'A double-height residential living room where warm fluted oak and travertine soften monolithic charcoal concrete.',
    narrative:
      'Quiet luxury emerges from tactile contrast rather than ornament. Floor-to-ceiling black steel openings turn the surrounding greenery into a living mural, anchored by warm ivory furnishings and concealed linear lighting.',
    highlights: [
      'Full-height acoustic oak paneling paired with raw concrete',
      'Minimalist recessed cove lighting tuned for dusk ambience',
      'Visual continuity extending straight into the private garden',
    ],
    materials: ['Fluted Natural Oak', 'Honed Travertine', 'Charcoal Micro-Concrete', 'Warm Ivory Bouclé'],
    image: IMAGES.interiorLiving,
    gallery: [IMAGES.interiorLiving, IMAGES.landscapeGarden, IMAGES.aboutStudio],
    layoutType: 'split-right',
    dimensionsMeta: 'CONCEPT / INTERIOR SPACE',
  },
  {
    id: 'louvered-atrium-house',
    title: 'Louvered Commercial Atrium',
    category: 'Commercial Architecture',
    tag: 'CONCEPT STUDY — 04',
    statusLabel: 'Sample Commercial Concept',
    concept:
      'A boutique commercial building pairing sculptural concrete sun-louvers with a luminous double-height arrival lobby.',
    narrative:
      'Created to showcase commercial identity through restraint, the facade shields workspaces from harsh glare while projecting a confident architectural glow at twilight. Landscaped arrival courts soften the urban threshold.',
    highlights: [
      'Rhythmic vertical concrete louvers regulating solar gain',
      'Deep cantilevered canopy welcoming visitors under shelter',
      'Structured courtyard plaza with ornamental grasses',
    ],
    materials: ['Precast Concrete Louvers', 'Clear Curtain Wall', 'Dark Bronze Trim', 'Granite Plaza Pavers'],
    image: IMAGES.commercialFacade,
    gallery: [IMAGES.commercialFacade, IMAGES.blueprintDesk, IMAGES.residentialTower],
    layoutType: 'wide',
    dimensionsMeta: 'CONCEPT / COMMERCIAL',
  },
  {
    id: 'canopy-residences',
    title: 'Terraced Canopy Residences',
    category: 'Residential Buildings',
    tag: 'CONCEPT STUDY — 05',
    statusLabel: 'Sample Multi-Family Concept',
    concept:
      'Staggered cantilevered balconies with integrated planter troughs lending vertical rhythm and living greenery to urban housing.',
    narrative:
      'Multi-unit living need not feel repetitive. Shifting floor plates generate shaded private terraces, cross-ventilation corridors, and warm architectural shadow lines across the elevation.',
    highlights: [
      'Alternating balcony projections creating distinct home identities',
      'Built-in sage green planter ledges fostering micro-climate cooling',
      'Dark bronze vertical fins framing privacy between units',
    ],
    materials: ['Architectural Concrete', 'Dark Bronze Fins', 'Integrated Planters', 'Warm LED Soffits'],
    image: IMAGES.residentialTower,
    gallery: [IMAGES.residentialTower, IMAGES.commercialFacade, IMAGES.aboutStudio],
    layoutType: 'split-left',
    dimensionsMeta: 'CONCEPT / MULTI-STOREY',
  },
  {
    id: 'stillwater-courtyard',
    title: 'Stillwater Garden Pavilion',
    category: 'Landscape Design' as unknown as ProjectItem['category'],
    tag: 'CONCEPT STUDY — 06',
    statusLabel: 'Sample Landscape Concept',
    concept:
      'Monolithic stepping stones floating across a dark reflecting pond beneath a slender black steel pergola.',
    narrative:
      'Landscape architecture completes the emotional cadence of a residence. Low-level bollard lighting washes across layered foliage textures while still water doubles the architectural geometry after dusk.',
    highlights: [
      'Submerged concrete stepping pads crossing a calm dark basin',
      'Custom matte-black pergola shaping filtered daytime shadows',
      'Layered forest-green and sage planting for year-round serenity',
    ],
    materials: ['Blackened Steel', 'Cast Concrete Slabs', 'Dark Pebble Basin', 'Layered Shade Flora'],
    image: IMAGES.landscapeGarden,
    gallery: [IMAGES.landscapeGarden, IMAGES.heroVilla, IMAGES.interiorLiving],
    layoutType: 'split-right',
    dimensionsMeta: 'CONCEPT / LANDSCAPE',
  },
  {
    id: 'ridge-horizon-pavilion',
    title: 'Ridge Horizon Pavilion',
    category: 'Conceptual Architecture',
    tag: 'CONCEPT STUDY — 07',
    statusLabel: 'Conceptual Study Sample',
    concept:
      'A sculptural concrete shell hovering lightly over mossy granite terrain, framing panoramic valley views through frameless glass.',
    narrative:
      'An exploration of pure structural poetry—minimizing ground disturbance while maximizing visual immersion in the landscape. Slender steel columns dissolve into shadow so the sweeping roof slab appears suspended in mist.',
    highlights: [
      'Fluid cantilevered roof canopy echoing natural ridge contours',
      '360-degree visual aperture with recessed structural framing',
      'Low-impact foundation concept honoring rocky topography',
    ],
    materials: ['Curved Cast-in-Place Concrete', 'Structural Glass', 'Dark Granite Base', 'Slim Steel Columns'],
    image: IMAGES.conceptPavilion,
    gallery: [IMAGES.conceptPavilion, IMAGES.heroVilla, IMAGES.landscapeGarden],
    layoutType: 'wide',
    dimensionsMeta: 'CONCEPT / PAVILION',
  },
];

// Normalize Stillwater Garden Pavilion category to valid union member
PROJECTS[5].category = 'Conceptual Architecture';

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'DISCOVER',
    subtitle: 'Vision & Site Alignment',
    description:
      'Understand the client’s vision, needs, lifestyle, site realities, and long-term project goals through focused dialogue.',
    outputs: ['Project brief', 'Site context notes', 'Functional priorities'],
  },
  {
    number: '02',
    title: 'PLAN',
    subtitle: 'Spatial Strategy',
    description:
      'Develop the architectural concept, space zoning, circulation layout, and clear structural & orientation direction.',
    outputs: ['Concept zoning', 'Draft floor plans', 'Massing direction'],
  },
  {
    number: '03',
    title: 'DESIGN',
    subtitle: 'Form, Structure & Craft',
    description:
      'Refine the architecture, structural concepts, facades, materials, openings, and integrated landscape experience.',
    outputs: ['Developed layouts', 'Material palette', 'Structural coordination'],
  },
  {
    number: '04',
    title: 'VISUALIZE',
    subtitle: 'Clarity Before Construction',
    description:
      'Bring the project to life through photorealistic 3D renders, lighting studies, and cohesive design presentations.',
    outputs: ['3D exterior views', 'Interior mood renders', 'Presentation deck'],
  },
  {
    number: '05',
    title: 'DELIVER',
    subtitle: 'Documentation & Consultancy',
    description:
      'Provide the relevant planning, approval, and design documentation paired with responsive construction consultancy support.',
    outputs: ['Documentation set', 'Approval assistance', 'Consultancy guidance'],
  },
];

export const STORYTELLING_STEPS: StorytellingStep[] = [
  { index: '01', label: 'IDEA', caption: 'A quiet spark shaped by lifestyle, light, and land.' },
  { index: '02', label: 'DESIGN', caption: 'Proportion, geometry, and atmosphere taking form.' },
  { index: '03', label: 'PLAN', caption: 'Intelligent layouts built for daily ease and longevity.' },
  { index: '04', label: 'STRUCTURE', caption: 'Engineering clarity anchoring every bold cantilever.' },
  { index: '05', label: 'VISUALIZATION', caption: 'Seeing light, texture, and volume before stone is laid.' },
  { index: '06', label: 'REALITY', caption: 'Thoughtful spaces crafted to inspire for decades.' },
];
