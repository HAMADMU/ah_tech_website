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
      name: "Founder One",
      initials: "A",
      role: "Co-founder · Design & Strategy",
      bio: "Leads brand, UX and visual design. Obsessed with typography, clear messaging and the small details that make a site feel expensive.",
    },
    {
      name: "Founder Two",
      initials: "H",
      role: "Co-founder · Engineering",
      bio: "Leads development and performance. Builds fast, accessible, search-friendly sites on a modern stack that scales with your business.",
    },
  ],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/albakriandhamad/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
