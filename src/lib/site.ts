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
    "AH Tech is a founder-led web studio designing and building fast, premium business websites, landing pages and custom web solutions that turn visitors into clients.",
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
      role: "Co-founder · AI & Data Science student, Manchester Metropolitan University",
      bio: "Driven by technology and innovation, with a focus on creating thoughtful digital experiences that combine functionality, performance and modern design. Having developed a predictive modelling project using Python to analyse financial data, I bring an analytical mindset and a passion for development to building impactful digital solutions that help businesses grow.",
    },
    {
      name: "Mugtaba Hamad",
      initials: "MH",
      role: "Co-founder · Electrical & Electronic Engineering graduate, University of Manchester",
      bio: "Focused on power systems and the transition to net zero. My dissertation used Python to predict instability in a renewable-heavy power grid, and I've worked on site installing and inspecting building safety systems. I chose electrical engineering because I want to help build reliable, sustainable energy systems.",
    },
  ],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/albakriandhamad/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/albakri-and-hamad-tech/" },
  ],
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
