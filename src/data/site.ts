// ============================================================================
//  VISION BUILD CONSTRUCTIONS — central site configuration
//  Edit THIS file to update business details everywhere (header, footer,
//  contact buttons, SEO schema, sitemap, location pages).
//  >>> Replace every value marked "PLACEHOLDER" with your real details. <<<
// ============================================================================

export const site = {
  name: 'Vision Build Constructions',
  legalName: 'Vision Build Constructions',
  tagline: 'Building Homes & Landmarks Across Coastal Karnataka',
  shortDescription:
    'Vision Build Constructions is a Kundapura-based builder designing and constructing premium residential homes, villas and commercial buildings across coastal Karnataka. Turnkey construction, transparent pricing, on-time delivery.',

  // ---- Contact / NAP (Name, Address, Phone) — keep IDENTICAL everywhere ----
  phoneDisplay: '+91 99803 11470',
  phoneE164: '+919980311470',
  whatsappNumber: '919980311470', // country code + number, no + or spaces
  email: '', // intentionally empty — contact via WhatsApp/phone only

  address: {
    line1: '1st Floor, Rukmavathi Complex',
    line2: 'Badakere Road',
    city: 'Kundapura',
    state: 'Karnataka',
    postalCode: '576217',
    country: 'IN',
  },

  // HQ geo-coordinates (used for LocalBusiness schema). Kundapura office.
  geo: { lat: 13.6256, lng: 74.692 },

  // Hours shown on contact page + used in schema
  hours: 'Mon–Sat: 9:00 AM – 7:00 PM',
  openingHoursSpec: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '19:00' },
  ],

  priceRange: '₹₹',
  foundingYear: 2014, // PLACEHOLDER

  // ---- Social profiles (used in schema sameAs + footer) ----
  social: {
    instagram: 'https://instagram.com/visionbuildconstructions', // PLACEHOLDER
    facebook: 'https://facebook.com/visionbuildconstructions', // PLACEHOLDER
    youtube: '', // optional
    googleBusiness: '', // your Google Business Profile share link (great for local SEO)
  },

  // Trust stats shown on the home page (update to real numbers)
  stats: [
    { value: 120, suffix: '+', label: 'Projects Delivered' },
    { value: 11, suffix: '+', label: 'Years of Experience' },
    { value: 7, suffix: '', label: 'Towns Served' },
    { value: 98, suffix: '%', label: 'On-time Handover' },
  ],
} as const;

// Prefilled WhatsApp message helper
export const whatsappLink = (message?: string) => {
  const text = encodeURIComponent(
    message ?? `Hi ${site.name}, I'd like a free consultation for my construction project.`
  );
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
};

export const telLink = `tel:${site.phoneE164}`;

// ---------------------------------------------------------------------------
//  SERVICE AREAS — drives the per-town local-SEO landing pages + schema.
//  Each becomes /locations/<slug> and is listed in "areaServed".
// ---------------------------------------------------------------------------
export type Town = {
  slug: string;
  name: string;
  district: string;
  lat: number;
  lng: number;
  blurb: string;
};

// Ordered by service priority — Kundapura (home base) first. This order drives
// the areaServed schema, footer, location grid and marquee.
export const towns: Town[] = [
  {
    slug: 'kundapura',
    name: 'Kundapura',
    district: 'Udupi',
    lat: 13.6256,
    lng: 74.692,
    blurb:
      'Our home base. From our Kundapura office we build independent houses, villas, rental blocks and commercial spaces across the town and its surrounding villages — fast site visits, local sourcing and built to last in the coastal belt.',
  },
  {
    slug: 'shiroor',
    name: 'Shiroor',
    district: 'Udupi',
    lat: 13.71,
    lng: 74.64,
    blurb:
      'Just up the coast from our Kundapura office — quality residential and commercial construction in Shiroor along the NH-66 corridor.',
  },
  {
    slug: 'byndoor',
    name: 'Byndoor',
    district: 'Udupi',
    lat: 13.868,
    lng: 74.636,
    blurb:
      'Modern homes and commercial units in Byndoor and the Bhatkal-belt villages, built for coastal weather with clear, honest budgeting.',
  },
  {
    slug: 'udupi',
    name: 'Udupi',
    district: 'Udupi',
    lat: 13.3409,
    lng: 74.7421,
    blurb:
      'Temple-town living meets modern design. We build vaastu-aligned homes and commercial spaces across Udupi, Manipal and Malpe.',
  },
  {
    slug: 'honnavar',
    name: 'Honnavar',
    district: 'Uttara Kannada',
    lat: 14.28,
    lng: 74.44,
    blurb:
      'Riverside and hillside plots welcome. We handle terrain-specific foundations and turnkey homes in and around Honnavar.',
  },
  {
    slug: 'gokarna',
    name: 'Gokarna',
    district: 'Uttara Kannada',
    lat: 14.5479,
    lng: 74.3188,
    blurb:
      'Holiday homes, homestays and beachside builds — designed for Gokarna’s tourism appeal and salt-air durability.',
  },
  {
    slug: 'mangalore',
    name: 'Mangalore',
    district: 'Dakshina Kannada',
    lat: 12.9141,
    lng: 74.856,
    blurb:
      'From sea-facing villas to retail showrooms, we deliver durable, coastal-climate-ready construction throughout Mangalore.',
  },
];

// ---------------------------------------------------------------------------
//  SERVICES — drives the services grid + individual service detail blocks.
// ---------------------------------------------------------------------------
export type Service = {
  slug: string;
  icon: string; // lucide-react icon name
  title: string;
  short: string;
  description: string;
  features: string[];
};

export const services: Service[] = [
  {
    slug: 'residential-construction',
    icon: 'Home',
    title: 'Residential Construction',
    short: 'Custom homes, villas & independent houses built turnkey.',
    description:
      'From your first sketch to the final handover, we build individual houses and villas tailored to your family, plot and budget — with vaastu options and coastal-grade materials.',
    features: ['Custom floor plans', 'Vaastu-compliant designs', 'Turnkey handover', 'Premium fittings'],
  },
  {
    slug: 'commercial-construction',
    icon: 'Building2',
    title: 'Commercial Construction',
    short: 'Showrooms, offices, shops & mixed-use buildings.',
    description:
      'Functional, footfall-friendly commercial spaces — retail showrooms, office floors, clinics and apartment blocks — engineered for durability and fast occupancy.',
    features: ['Retail & office fit-outs', 'RCC framed structures', 'Parking & utility planning', 'Fast-track schedules'],
  },
  {
    slug: 'architecture-design',
    icon: 'PencilRuler',
    title: 'Architecture & 3D Design',
    short: 'Concept, 3D elevations & approved working drawings.',
    description:
      'In-house architects produce photoreal 3D elevations, walkthroughs and fully detailed structural drawings — so you see your home before a single brick is laid.',
    features: ['3D elevation & walkthrough', 'Structural drawings', 'Plan sanction support', 'Interior layout'],
  },
  {
    slug: 'renovation-remodeling',
    icon: 'Hammer',
    title: 'Renovation & Remodeling',
    short: 'Modernise, extend or restore existing buildings.',
    description:
      'Add a floor, reconfigure rooms, or fully restore an ageing structure. We assess the existing build and remodel it safely with minimal disruption.',
    features: ['Vertical extensions', 'Structural retrofitting', 'Kitchen & bath remodels', 'Heritage restoration'],
  },
  {
    slug: 'interior-turnkey',
    icon: 'Sofa',
    title: 'Interiors & Turnkey Finishing',
    short: 'Complete interior fit-out and finishing.',
    description:
      'Modular kitchens, wardrobes, false ceilings, painting and lighting — a single team finishes your interiors to a move-in-ready standard.',
    features: ['Modular kitchen & wardrobes', 'False ceiling & lighting', 'Painting & polishing', 'Move-in ready'],
  },
  {
    slug: 'project-management',
    icon: 'ClipboardCheck',
    title: 'PMC & Estimation',
    short: 'Transparent costing and end-to-end supervision.',
    description:
      'Detailed BOQ-based estimates, milestone billing and on-site supervision keep your project on time, on budget and free of surprises.',
    features: ['Detailed BOQ & estimate', 'Milestone-based billing', 'Daily site supervision', 'Quality checklists'],
  },
];

// "Why choose us" pillars
export const advantages = [
  { icon: 'BadgeIndianRupee', title: 'Transparent Pricing', text: 'Itemised BOQ estimates with no hidden costs — you approve every rupee.' },
  { icon: 'CalendarClock', title: 'On-time Handover', text: 'Milestone-tracked schedules and a 98% on-time delivery record.' },
  { icon: 'ShieldCheck', title: 'Coastal-grade Quality', text: 'Salt-air-resistant materials and certified structural engineering.' },
  { icon: 'Users', title: 'In-house Team', text: 'Architects, engineers and skilled crews under one accountable roof.' },
  { icon: 'FileCheck2', title: 'Approvals Handled', text: 'We assist with plan sanction, licences and statutory paperwork.' },
  { icon: 'HeartHandshake', title: 'After-handover Support', text: 'Structural warranty and responsive post-completion service.' },
];

// Project portfolio. `image` points to /public/images/* — swap these files
// with your own project photos (keep the same filenames) to go live.
export const projects = [
  { title: 'Sea-facing Villa', location: 'Malpe, Udupi', category: 'Residential', area: '3,200 sq.ft', image: '/images/project-1.jpg' },
  { title: 'Retail Showroom', location: 'Mangalore', category: 'Commercial', area: '6,500 sq.ft', image: '/images/project-2.jpg' },
  { title: 'Hillside Family Home', location: 'Honnavar', category: 'Residential', area: '2,400 sq.ft', image: '/images/project-3.jpg' },
  { title: 'Boutique Homestay', location: 'Gokarna', category: 'Hospitality', area: '4,100 sq.ft', image: '/images/project-4.jpg' },
  { title: 'Apartment Block', location: 'Kundapura', category: 'Residential', area: '12,000 sq.ft', image: '/images/project-5.jpg' },
  { title: 'Office & Clinic', location: 'Byndoor', category: 'Commercial', area: '3,800 sq.ft', image: '/images/project-6.jpg' },
];

// Process steps
export const processSteps = [
  { n: '01', title: 'Consultation', text: 'Free site visit, requirement discussion and budget direction.' },
  { n: '02', title: 'Design & Estimate', text: '3D elevation, working drawings and a transparent BOQ estimate.' },
  { n: '03', title: 'Approvals', text: 'Plan sanction and statutory paperwork handled for you.' },
  { n: '04', title: 'Construction', text: 'Milestone-tracked building with daily supervision and quality checks.' },
  { n: '05', title: 'Handover', text: 'Snag-free, move-in-ready handover with structural warranty.' },
];

export const testimonials = [
  { name: 'Rohit & Anjali', town: 'Udupi', text: 'They turned our plot in Manipal into a dream home, on time and within the quoted budget. The 3D design matched the final house exactly.' },
  { name: 'Imtiaz Ahmed', town: 'Mangalore', text: 'Built our showroom with zero hidden costs. The milestone billing kept everything transparent.' },
  { name: 'Sushma Hegde', town: 'Gokarna', text: 'Our homestay came out beautiful and the coastal-grade finishing has held up perfectly through monsoon.' },
];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Areas We Serve', href: '/locations' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
