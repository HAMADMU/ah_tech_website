/**
 * Site content. Edit copy, prices, projects and FAQs here.
 * Components read from this file so content and layout stay separate.
 */

export type ServiceId = "business" | "corporate" | "landing" | "redesign" | "custom" | "optimisation";

export type Service = {
  id: ServiceId;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  timeline: string;
  priceFrom: string;
};

export const services: Service[] = [
  {
    id: "business",
    title: "Business Websites",
    short: "A polished, credible home for your brand that brings in enquiries around the clock.",
    description:
      "Your website is often the first conversation a customer has with you. We design and build fast, professional sites that explain what you do in seconds, earn trust instantly and make it effortless to get in touch.",
    deliverables: [
      "Custom design, no templates",
      "Up to 8 tailored pages",
      "Copywriting guidance & structure",
      "Easy-to-edit content",
      "On-page SEO & analytics",
      "Hosting & launch support",
    ],
    idealFor: "Service businesses, consultancies, trades, clinics and local brands.",
    timeline: "3–5 weeks",
    priceFrom: "£2,500",
  },
  {
    id: "corporate",
    title: "Corporate Websites",
    short: "Authoritative, multi-page sites for established firms that need to look the part.",
    description:
      "For companies where credibility is everything. We create structured, scalable corporate websites with clear navigation, strong brand presentation and a content system your team can manage, from leadership profiles to news and careers.",
    deliverables: [
      "Brand-aligned design system",
      "Scalable page architecture",
      "Team, news & careers sections",
      "Multi-user content management",
      "Accessibility to WCAG AA",
      "Analytics & reporting setup",
    ],
    idealFor: "Professional services, financial and legal firms, B2B and growing companies.",
    timeline: "5–8 weeks",
    priceFrom: "£5,000",
  },
  {
    id: "landing",
    title: "Landing Pages",
    short: "Focused, high-converting pages for launches, campaigns and paid advertising.",
    description:
      "A single page with a single goal. We craft persuasive, lightning-fast landing pages for product launches, ad campaigns and lead generation, built to be tested and improved over time.",
    deliverables: [
      "Conversion-led page structure",
      "Persuasive copy framework",
      "Lead capture & CRM hookup",
      "Analytics & event tracking",
      "A/B test ready",
      "Delivered in as little as 10 days",
    ],
    idealFor: "Campaigns, product launches, events and paid ad traffic.",
    timeline: "1–2 weeks",
    priceFrom: "£1,200",
  },
  {
    id: "redesign",
    title: "Website Redesigns",
    short: "Turn a dated, slow or underperforming site into a modern asset that actually performs.",
    description:
      "If your current site feels out of date, loads slowly or simply isn't bringing in work, we'll audit what's holding it back, keep what's valuable (including your search rankings) and rebuild it to modern standards.",
    deliverables: [
      "Full UX, content & performance audit",
      "Fresh visual design",
      "Content migration",
      "SEO-safe redirects",
      "Speed & accessibility improvements",
      "Before/after reporting",
    ],
    idealFor: "Established businesses whose website no longer reflects their quality.",
    timeline: "4–6 weeks",
    priceFrom: "£3,000",
  },
  {
    id: "custom",
    title: "Custom Web Development",
    short: "Booking systems, client portals, integrations and web apps built around how you work.",
    description:
      "When off-the-shelf tools don't fit, we build them. From booking flows and client portals to API integrations and internal dashboards, we create reliable, maintainable software that saves time and unlocks growth.",
    deliverables: [
      "Discovery & technical planning",
      "Custom features & dashboards",
      "Third-party API integrations",
      "Secure authentication",
      "Scalable cloud hosting",
      "Ongoing support options",
    ],
    idealFor: "Businesses with unique workflows, bookings or data needs.",
    timeline: "Scoped per project",
    priceFrom: "Custom quote",
  },
  {
    id: "optimisation",
    title: "Website Optimisation",
    short: "Make your existing site faster, easier to find and better at turning visitors into leads.",
    description:
      "Not every website needs rebuilding. We tune what you already have: page speed, Core Web Vitals, technical SEO, mobile experience and conversion paths, with clear before-and-after measurements.",
    deliverables: [
      "Speed & Core Web Vitals tuning",
      "Technical SEO fixes",
      "Mobile & responsive improvements",
      "Conversion & UX review",
      "Accessibility fixes",
      "Monthly care plans available",
    ],
    idealFor: "Businesses with a decent site that's slow, hard to find or under-converting.",
    timeline: "1–3 weeks",
    priceFrom: "£750",
  },
];

export type ProjectLayout = "editorial" | "corporate" | "saas" | "listing";

export type Project = {
  slug: string;
  name: string;
  industry: string;
  category: "Business Website" | "Corporate Website" | "Redesign" | "Landing Page" | "Custom Development" | "Optimisation";
  year: string;
  summary: string;
  challenge: string;
  approach: string;
  highlights: string[];
  goals: string[];
  stack: string[];
  layout: ProjectLayout;
  palette: { bg: string; surface: string; fg: string; muted: string; accent: string };
};

/**
 * IMPORTANT: These are sample / concept projects created to demonstrate
 * our capabilities. They are not real client work. Replace them with
 * real case studies as you complete projects.
 */
export const projects: Project[] = [
  {
    slug: "ember-and-oak",
    name: "Ember & Oak",
    industry: "Restaurant & Hospitality",
    category: "Business Website",
    year: "2026",
    summary: "A warm, atmospheric website for a wood-fired neighbourhood restaurant, built around table bookings.",
    challenge:
      "Independent restaurants live and die by bookings, yet many rely on slow, generic sites where the menu is a PDF and the booking button is hard to find.",
    approach:
      "We designed an editorial, photography-led experience with the menu as live, searchable content and a persistent 'Book a table' action on every screen, especially on mobile.",
    highlights: ["Live, editable menus", "Integrated table booking", "Private dining enquiry flow", "Local SEO schema"],
    goals: ["Make booking reachable in one tap", "Sub-second load on 4G", "Rank for local dining searches"],
    stack: ["Next.js", "Headless CMS", "OpenTable API", "Vercel"],
    layout: "editorial",
    palette: { bg: "#1c1410", surface: "#2a1e17", fg: "#f6e9dc", muted: "#b49a85", accent: "#e8743b" },
  },
  {
    slug: "meridian-partners",
    name: "Meridian Partners",
    industry: "Professional Services",
    category: "Corporate Website",
    year: "2026",
    summary: "An authoritative corporate website for a growing advisory and consulting firm.",
    challenge:
      "A respected firm with an outdated, brochure-style site that undersold its expertise and made it hard for prospects to understand its services or contact the right partner.",
    approach:
      "A confident, structured corporate presence with clear service lines, partner profiles, insights publishing and direct routes to the right expert, all managed in-house.",
    highlights: ["Service line architecture", "Partner & team profiles", "Insights & news publishing", "Multi-user CMS"],
    goals: ["Communicate expertise instantly", "Route enquiries to the right partner", "Publish insights without developers"],
    stack: ["Next.js", "Sanity CMS", "HubSpot", "Vercel"],
    layout: "corporate",
    palette: { bg: "#f4f6f9", surface: "#ffffff", fg: "#0f1b2d", muted: "#5d6b7f", accent: "#18243a" },
  },
  {
    slug: "clearview-dental",
    name: "Clearview Dental",
    industry: "Healthcare",
    category: "Redesign",
    year: "2026",
    summary: "A calm, reassuring redesign for a private dental practice, with online appointment booking.",
    challenge:
      "The practice's dated website looked clinical and untrustworthy, buried treatment pricing and made new patients phone to book.",
    approach:
      "We rebuilt the site around patient anxiety: transparent pricing, friendly team profiles, clear treatment explanations and 24/7 online booking.",
    highlights: ["Online appointment booking", "Transparent treatment pricing", "Accessible, WCAG AA design", "SEO-safe migration"],
    goals: ["Grow new patient enquiries", "Cut phone booking load", "Preserve existing rankings"],
    stack: ["Next.js", "Sanity CMS", "Booking API", "Vercel"],
    layout: "listing",
    palette: { bg: "#f2f7fb", surface: "#ffffff", fg: "#0f2433", muted: "#5d7385", accent: "#1f8fc9" },
  },
  {
    slug: "ledgerly",
    name: "Ledgerly",
    industry: "Fintech SaaS",
    category: "Landing Page",
    year: "2026",
    summary: "A sharp launch page for a bookkeeping app built for UK sole traders.",
    challenge:
      "A new product in a crowded market needed to explain its value in seconds and capture early sign-ups from paid traffic.",
    approach:
      "A focused, single-goal page with an animated product preview, crisp benefit-led copy, social proof slots and a waitlist form wired into their CRM.",
    highlights: ["Animated product preview", "Waitlist + CRM integration", "Event analytics", "A/B test variants"],
    goals: ["Explain the product in 5 seconds", "Maximise waitlist sign-ups", "Lighthouse score of 95+"],
    stack: ["Next.js", "Framer Motion", "HubSpot", "Plausible"],
    layout: "saas",
    palette: { bg: "#0b0d17", surface: "#151a2c", fg: "#eef0ff", muted: "#8b91b3", accent: "#7c8cff" },
  },
  {
    slug: "harbour-homes",
    name: "Harbour Homes",
    industry: "Property",
    category: "Custom Development",
    year: "2026",
    summary: "A bespoke property search platform for a coastal estate agency.",
    challenge:
      "Listings were scattered across portals and the agency's own site offered no real search, so buyers went elsewhere.",
    approach:
      "We built a custom property search with map view, saved searches and instant viewing requests, synced automatically from their CRM feed.",
    highlights: ["Map-based property search", "CRM listing sync", "Saved searches & alerts", "Viewing request flow"],
    goals: ["Own the buyer journey", "Capture more viewing requests", "Automate listing updates"],
    stack: ["Next.js", "PostgreSQL", "Mapbox", "REST integrations"],
    layout: "listing",
    palette: { bg: "#f6f3ee", surface: "#ffffff", fg: "#1d2a33", muted: "#7a8288", accent: "#c4793a" },
  },
  {
    slug: "kinetic-studio",
    name: "Kinetic Studio",
    industry: "Fitness",
    category: "Optimisation",
    year: "2026",
    summary: "A speed, mobile and conversion overhaul for a boutique fitness studio's existing website.",
    challenge:
      "The studio's site looked fine but loaded slowly on phones, ranked poorly locally and lost visitors before they ever reached the class timetable.",
    approach:
      "Rather than a rebuild, we optimised: image and script performance, Core Web Vitals, local SEO, a mobile-first timetable and a clearer intro-offer journey.",
    highlights: ["Core Web Vitals tuning", "Mobile-first timetable", "Local SEO fixes", "Simplified intro-offer flow"],
    goals: ["Load in under 2 seconds on 4G", "Convert more social traffic", "Improve local search visibility"],
    stack: ["Next.js", "Mindbody API", "Vercel Analytics", "Search Console"],
    layout: "saas",
    palette: { bg: "#111111", surface: "#1d1d1d", fg: "#f5f5f0", muted: "#9a9a92", accent: "#d7ff3a" },
  },
];

export const processSteps = [
  {
    title: "Discover",
    duration: "Week 1",
    description:
      "A free consultation to understand your business, customers and goals. We audit what exists, study competitors and agree a clear, fixed-price scope.",
    points: ["Discovery call", "Goals & audience", "Fixed quote & timeline"],
  },
  {
    title: "Design",
    duration: "Weeks 1–2",
    description:
      "We map the structure and messaging, then design every page in high fidelity. You see exactly how your site will look before a line of code is written.",
    points: ["Sitemap & wireframes", "Visual design", "Two rounds of revisions"],
  },
  {
    title: "Build",
    duration: "Weeks 2–4",
    description:
      "We hand-code your site on a modern, fast stack. You get a private preview link to watch progress and give feedback in real time.",
    points: ["Responsive development", "CMS & integrations", "Speed, SEO & accessibility"],
  },
  {
    title: "Launch & grow",
    duration: "Ongoing",
    description:
      "We test across devices, launch with zero downtime and train your team. After launch we're on hand for support, improvements and growth.",
    points: ["QA & launch", "Training & handover", "Ongoing care plans"],
  },
];

export const reasons = [
  {
    title: "Founder-led, always",
    description: "You work directly with the two people designing and building your site. No account managers, no hand-offs, no lost details.",
  },
  {
    title: "Built to convert",
    description: "Every layout decision starts with a business goal: more calls, more bookings, more enquiries. Pretty is the baseline, not the point.",
  },
  {
    title: "Fast by default",
    description: "Hand-coded on a modern stack and optimised for Core Web Vitals, so pages load instantly and search engines take notice.",
  },
  {
    title: "Clear, fixed pricing",
    description: "A transparent quote before we start, agreed milestones and no surprise invoices. You'll always know where your project stands.",
  },
  {
    title: "Yours to own",
    description: "You own your domain, your content and your code. Simple editing means you're never dependent on us for small changes.",
  },
  {
    title: "Here after launch",
    description: "Websites aren't one-and-done. We offer care plans, updates and improvements so your site keeps performing as you grow.",
  },
];

/**
 * PLACEHOLDER testimonials. Replace with genuine client feedback
 * (with permission) once you have it. Do not publish these as real.
 */
export const testimonials = [
  {
    quote:
      "Placeholder testimonial. Replace with a quote from a real client describing the result you delivered, for example more enquiries or a smoother booking process.",
    name: "Client Name",
    role: "Founder, Company Name",
  },
  {
    quote:
      "Placeholder testimonial. A great testimonial mentions a specific outcome and what it was like working with you: communication, speed and attention to detail.",
    name: "Client Name",
    role: "Managing Director, Company Name",
  },
  {
    quote:
      "Placeholder testimonial. Ask happy clients two questions: what problem did we solve, and what would you tell someone considering working with us?",
    name: "Client Name",
    role: "Owner, Company Name",
  },
];

export const faqs = [
  {
    q: "How much does a website cost?",
    a: "Landing pages start from £1,200, business websites from £2,500 and corporate websites from £5,000. Every project gets a fixed quote after a free discovery call, so there are no surprises.",
  },
  {
    q: "How long will it take?",
    a: "Landing pages can launch in as little as 10 days. A typical business website takes 3–5 weeks and a corporate website 5–8 weeks, depending on scope and content.",
  },
  {
    q: "Will my website work on phones and tablets?",
    a: "Always. Every site we build is fully responsive and designed mobile-first, then tested on real phones, tablets and desktops before launch.",
  },
  {
    q: "Will I be able to update the website myself?",
    a: "Yes. We set up a simple content editor so you can update text, images, team members and blog posts without touching code, and we train you on it.",
  },
  {
    q: "Do you help with hosting, domains and SEO?",
    a: "We handle the technical setup end to end: hosting, domains, SSL, analytics and on-page SEO, so your site is fast, secure and discoverable from day one.",
  },
  {
    q: "What happens after launch?",
    a: "We offer optional monthly care plans covering updates, backups, monitoring and ongoing optimisation. Or we hand everything over to you. It's your choice.",
  },
];

export const capabilities = [
  "Business websites",
  "Corporate websites",
  "Landing pages",
  "Website redesigns",
  "Custom web development",
  "Responsive design",
  "Website optimisation",
  "Technical SEO",
];

export const projectTypes = [
  "Business website",
  "Corporate website",
  "Landing page",
  "Website redesign",
  "Custom web development",
  "Website optimisation",
  "Not sure yet",
] as const;

export const budgetRanges = [
  "Under £2,500",
  "£2,500 – £5,000",
  "£5,000 – £10,000",
  "£10,000 – £20,000",
  "£20,000+",
  "Not sure yet",
] as const;
