/**
 * Site content. Edit copy and FAQs here.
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
  },
];

export const processSteps = [
  {
    title: "Discover",
    duration: "Week 1",
    description:
      "A free consultation to understand your business, customers and goals. We audit what exists, study competitors and agree a clear scope.",
    points: ["Discovery call", "Goals & audience", "Scope & timeline"],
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
    title: "Clear communication",
    description: "Agreed milestones, regular updates and straight answers. You'll always know where your project stands.",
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

export const faqs = [
  {
    q: "How much does a website cost?",
    a: "Every project is different, so we talk through what you need on a free call first, then agree the cost with you before any work starts. No surprises.",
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
