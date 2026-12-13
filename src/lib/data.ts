/**
 * Shared ids and form values. The words on the site (services, FAQs, process and so on)
 * live in src/lib/i18n/en.ts (English) and src/lib/i18n/ar.ts (Arabic).
 */

export type ServiceId = "business" | "corporate" | "redesign" | "optimisation";

export const serviceIds: ServiceId[] = ["business", "corporate", "redesign", "optimisation"];

/**
 * Project type values the contact form sends. They stay in English in both languages so the
 * enquiry email always reads the same; the form shows translated labels in the same order.
 */
export const projectTypes = [
  "Business website",
  "Corporate website",
  "Website redesign",
  "Website optimisation",
  "Not sure yet",
] as const;

/** Maps a service id (used in /contact?type=... links) to its project type value. */
export const projectTypeForService: Record<ServiceId, (typeof projectTypes)[number]> = {
  business: "Business website",
  corporate: "Corporate website",
  redesign: "Website redesign",
  optimisation: "Website optimisation",
};
