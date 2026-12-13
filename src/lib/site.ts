/**
 * Central brand configuration.
 * Rebrand the whole site by editing the values in this file.
 */
export const site = {
  name: "AH Tech",
  shortName: "AH",
  legalName: "AH Tech Ltd",
  tagline: "Websites that win business.",
  description:
    "AH Tech is a founder-led web studio designing and building fast, premium business and corporate websites that turn visitors into clients.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ahtech.co.uk",
  email: "albakriandhamad@gmail.com",
  phone: "+44 (0)161 000 0000",
  location: "Manchester, United Kingdom",
  responseTime: "within one working day",
  founded: 2026,
  founders: [
    {
      name: "Abdulrahim Albakri",
      initials: "AA",
      photo: "/team/abdulrahim-albakri.jpg",
      role: "Co-founder · AI & Data Science student, Manchester Metropolitan University",
      bio: "Driven by technology and innovation, with a focus on creating thoughtful digital experiences that combine functionality, performance and modern design. Having developed a predictive modelling project using Python to analyse financial data, I bring an analytical mindset and a passion for development to building impactful digital solutions that help businesses grow.",
    },
    {
      name: "Mugtaba Hamad",
      initials: "MH",
      photo: "/team/mugtaba-hamad.jpg",
      role: "Co-founder · Electrical & Electronic Engineering graduate, University of Manchester",
      bio: "Built a machine learning model that predicts instability in power grids with high levels of renewable energy. I bring an engineer's approach to every website: breaking problems down, fixing issues at the root, and checking work carefully before it goes live. Beyond web projects, I'm driven by the goal of reaching net zero, and I want to use technology to help build a cleaner, more sustainable future.",
    },
  ],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/albakriandhamad/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/albakri-and-hamad-tech/" },
  ],
} as const;

/** Main menu. Labels come from the dictionary (nav.services and so on). */
export const nav = [
  { key: "services", href: "/services" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;
