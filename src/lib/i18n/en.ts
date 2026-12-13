/**
 * English copy for the whole site. The Arabic version in ar.ts has exactly the same shape,
 * so adding a line here means adding its translation there too (TypeScript checks this).
 */
import type { ServiceId } from "@/lib/data";

export type ServiceCopy = {
  id: ServiceId;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  timeline: string;
};

export const en = {
  meta: {
    siteTitle: "AH Tech | Web Design & Development Studio",
    description:
      "AH Tech is a founder-led web studio designing and building fast, premium business and corporate websites that turn visitors into clients.",
    ogLocale: "en_GB",
    keywords: [
      "web design agency",
      "website development",
      "business websites",
      "corporate websites",
      "website redesign",
      "website optimisation",
      "Manchester web design",
    ],
    services: {
      title: "Services",
      description: "Business websites, corporate websites, website redesigns and website optimisation for growing businesses.",
    },
    about: {
      title: "About",
      description:
        "AH Tech is a founder-led web design and development studio started by two partners to design and build clear, fast websites for growing businesses.",
    },
    contact: {
      title: "Contact",
      description: "Tell us about your project. Book a free consultation call about your new website or redesign.",
    },
  },

  common: {
    skipToContent: "Skip to content",
    bookCall: "Book a free call",
    location: "Manchester, United Kingdom",
    responseTime: "within one working day",
    homeLabel: "AH Tech home",
  },

  nav: {
    home: "Home",
    services: "Services",
    about: "About",
    contact: "Contact",
    mainLabel: "Main",
    mobileLabel: "Mobile",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    /** Shown on the switcher, written in the other language. */
    switchTo: "العربية",
    switchToLabel: "اقرأ الموقع بالعربية (Arabic)",
  },

  theme: {
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
    light: "Light mode",
    dark: "Dark mode",
  },

  hero: {
    title: "Websites for businesses that want more enquiries",
    intro:
      "We are a two-person web design studio in Manchester. We design, build and improve business and corporate websites that explain what you do in a few seconds and make it easy for customers to get in touch.",
    secondary: "See our services",
    facts: ["Free 30-minute first call", "Business websites live in 3–5 weeks", "You talk to the two founders, start to finish"],
  },

  heroVisual: {
    url: "yourbusiness.co.uk",
    brand: "Your Business",
    nav: ["Services", "About", "Contact"],
    quote: "Get a quote",
    headline: "What you do, said in one clear line",
    sub: "Who it is for, where you work and why customers pick you, before anyone has to scroll.",
    seeServices: "See services",
    cards: ["Services", "About us", "Contact"],
    checksTitle: "Before launch we check",
    checks: ["Works on every phone", "Page speed tested", "Set up for Google search", "Contact form tested"],
  },

  servicesOverview: {
    titleStart: "Our four ",
    titleAccent: "website services",
    titleEnd: "",
    description:
      "A new site, a bigger corporate site, a redesign of the one you have, or faster pages and better search results. We plan, design, build and launch it.",
    seeAll: "See all services",
    timeline: "Typical timeline:",
  },

  whyUs: {
    titleStart: "What working with ",
    titleAccent: "two founders",
    titleEnd: " means for you",
    intro:
      "The two people you meet on the first call are the two people who design, build and look after your site. Here is what that means day to day.",
    reasons: [
      {
        title: "You speak to the people doing the work",
        description: "The two founders design and build your site. There is no account manager passing messages between you and us.",
      },
      {
        title: "Pages planned around enquiries",
        description: "Each page starts from what you want visitors to do next: call, book or send a message.",
      },
      {
        title: "Fast pages on every device",
        description: "We hand-code each site and test its speed on phones and desktops before launch, which also helps search rankings.",
      },
      {
        title: "Weekly updates you can follow",
        description: "Agreed milestones, a private preview link and a short update each week, so you always know where things stand.",
      },
      {
        title: "You own the site",
        description: "Your domain, content and code belong to you. You can edit text and images yourself without calling us.",
      },
      {
        title: "Support after launch",
        description: "Optional monthly care plans cover updates, backups and improvements as your business grows.",
      },
    ],
  },

  process: {
    titleStart: "Four steps from ",
    titleAccent: "first call",
    titleEnd: " to launch",
    description: "You know what happens each week and see the site take shape on a private preview link before it goes live.",
    step: "Step",
    steps: [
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
    ],
  },

  faq: {
    title: "Questions about cost, timing and updates",
    description: "Something else on your mind? Send us a message and we reply within one working day.",
    items: [
      {
        q: "How much does a website cost?",
        a: "Every project is different, so we talk through what you need on a free call first, then agree the cost with you in writing before any work starts.",
      },
      {
        q: "How long will it take?",
        a: "A typical business website takes 3–5 weeks and a corporate website 5–8 weeks, depending on scope and content.",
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
    ],
  },

  cta: {
    titleStart: "Book a free call about ",
    titleAccent: "your website",
    titleEnd: "",
    description:
      "Tell us what your business does and what the site needs to do. We come back with a plan, then go through timing and cost with you on the call.",
    freeCall: "Free 30-minute discovery call",
    reply: "Reply within one working day",
  },

  servicesPage: {
    titleStart: "Websites built to ",
    titleAccent: "work as hard",
    titleEnd: " as you do.",
    description:
      "Whether you need your first professional website, a corporate presence, a redesign or a faster version of the site you already have, we plan every project around the enquiries and sales your website should bring in.",
    jumpLabel: "Services on this page",
    includedHeading: "Included with every project",
    included: [
      { title: "Fully responsive", text: "Designed mobile-first and tested on real phones, tablets and desktops." },
      { title: "Built for speed", text: "Tuned for Core Web Vitals so pages load in a blink." },
      { title: "SEO foundations", text: "Clean structure, metadata, sitemaps and schema from day one." },
      { title: "Accessible", text: "Built to WCAG guidelines so everyone can use your site." },
    ],
    idealFor: "Ideal for: ",
    discuss: "Discuss your project",
    timeline: "Typical timeline",
    whatsIncluded: "What's included",
    ctaTitle: "Not sure which service you need?",
    ctaDescription:
      "Tell us where your business is today and where you want it to be. We recommend the right service for you and go through costs with you on a call.",
  },

  services: [
    {
      id: "business",
      title: "Business Websites",
      short: "A polished, credible home for your brand that brings in enquiries around the clock.",
      description:
        "Your website is often the first conversation a customer has with you. We design and build fast, professional sites that explain what you do in seconds, show why customers can trust you and make it easy to get in touch.",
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
      id: "redesign",
      title: "Website Redesigns",
      short: "Turn a dated, slow or underperforming site into a modern site that brings in enquiries.",
      description:
        "If your current site feels out of date, loads slowly or is not bringing in work, we'll audit what's holding it back, keep what's valuable (including your search rankings) and rebuild it to modern standards.",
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
  ] as ServiceCopy[],

  aboutPage: {
    titleStart: "Two Manchester founders building websites for ",
    titleAccent: "growing businesses",
    titleEnd: "",
    description:
      "AH Tech was founded on a simple belief: every ambitious business deserves a website as good as the ones big brands pay fortunes for.",
    storyHeading: "Our story",
    storyLead: "We kept seeing the same thing: brilliant businesses held back by websites that didn't do them justice.",
    story: [
      "Slow pages. Generic templates. Contact forms that went nowhere. Owners who were great at what they did, but whose website made them look smaller, older or less trustworthy than they really were. And on the other side, agencies charging eye-watering fees for layers of account managers and handoffs.",
      "So we started AH Tech. An AI and data science mind combined with an engineering mind, working directly with every client. We plan, design and code each site ourselves, so the people you talk to are the people who build it.",
      "We're ambitious, and we're building AH Tech to be the studio we would want to hire: one that cares about your results as much as you do, and that's still here, answering your emails, long after launch.",
    ],
    foundersHeading: "The people behind every pixel.",
    founders: [
      {
        name: "Abdulrahim Albakri",
        role: "Co-founder · AI & Data Science student, Manchester Metropolitan University",
        bio: "Driven by technology and innovation, with a focus on creating thoughtful digital experiences that combine functionality, performance and modern design. Having developed a predictive modelling project using Python to analyse financial data, I bring an analytical mindset and a passion for development to building impactful digital solutions that help businesses grow.",
      },
      {
        name: "Mugtaba Hamad",
        role: "Co-founder · Electrical & Electronic Engineering graduate, University of Manchester",
        bio: "Built a machine learning model that predicts instability in power grids with high levels of renewable energy. I bring an engineer's approach to every website: breaking problems down, fixing issues at the root, and checking work carefully before it goes live. Beyond web projects, I'm driven by the goal of reaching net zero, and I want to use technology to help build a cleaner, more sustainable future.",
      },
    ],
    valuesTitleStart: "The four rules ",
    valuesTitleAccent: "we work by",
    values: [
      { title: "Design that serves a goal", text: "Every section on a page is there to help a visitor understand you or get in touch." },
      { title: "Check the small things", text: "Spacing, type, load times and odd screen sizes are all tested before a site goes live." },
      { title: "Straight answers", text: "Realistic timelines and clear advice, even when the answer is that you need less than you asked for." },
      { title: "Judge the site by results", text: "We measure a site by the enquiries and sales it brings you." },
    ],
    ctaStart: "Let's build something ",
    ctaAccent: "remarkable",
    ctaEnd: " together.",
  },

  contactPage: {
    titleStart: "Let's talk about your ",
    titleAccent: "next website",
    titleEnd: ".",
    description:
      "Tell us a little about your business and what you need. We reply within one working day with our first thoughts, then arrange a call to talk it through.",
    sectionLabel: "Contact form and details",
    nextHeading: "What happens next",
    steps: [
      { title: "We reply within one working day", text: "With a few questions and times for a call." },
      { title: "Free 30-minute discovery call", text: "We learn about your goals and share initial ideas." },
      { title: "Clear proposal", text: "Scope and timeline, with costs talked through on a call. No obligation." },
    ],
    directHeading: "Prefer to reach out directly?",
    email: "Email",
    studio: "Studio",
    hours: "Hours",
    hoursValue: "Mon–Fri, 9am–6pm",
  },

  form: {
    name: "Your name",
    namePlaceholder: "Jane Smith",
    email: "Email address",
    emailPlaceholder: "jane@company.co.uk",
    business: "Business name",
    businessPlaceholder: "Company Ltd (optional)",
    projectType: "Type of project",
    projectTypePlaceholder: "Select a project type",
    /** Labels for the project types, in the same order as projectTypes in data.ts. */
    projectTypes: ["Business website", "Corporate website", "Website redesign", "Website optimisation", "Not sure yet"],
    message: "Tell us about your project",
    messagePlaceholder: "What does your business do, what do you need, and is there a deadline?",
    honeypot: "Website",
    note: "We'll only use your details to reply to your enquiry.",
    send: "Send enquiry",
    sending: "Sending…",
    successTitle: "Thank you, message received.",
    successText: "We'll review your project and get back to you within one working day. Keep an eye on your inbox.",
    sendAnother: "Send another message",
    emailUsDirectly: "You can also email us directly at",
    errors: {
      nameShort: "Please enter your name.",
      nameLong: "Name is too long.",
      email: "Please enter a valid email address.",
      businessLong: "Business name is too long.",
      projectType: "Please choose a project type.",
      messageShort: "Please tell us a little more (at least 20 characters).",
      messageLong: "Message is too long (5,000 characters max).",
      generic: "Something went wrong.",
      tooMany: "Too many messages in a short time. Please try again later.",
      unavailable: "Our form isn't available right now.",
      couldNotSend: "We couldn't send your message right now.",
      checkFields: "Please check the highlighted fields.",
    },
  },

  footer: {
    studio: "Studio",
    services: "Services",
    contact: "Contact",
    rights: "All rights reserved.",
    taking: "Taking on new projects",
  },
};

export type Dictionary = typeof en;
