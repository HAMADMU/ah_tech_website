import { budgetRanges, projectTypes } from "./data";

export type ContactPayload = {
  name: string;
  email: string;
  business: string;
  projectType: string;
  budget: string;
  message: string;
  /** Honeypot: real users never fill this in. */
  website?: string;
};

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared validation used by both the browser form and the API route. */
export function validateContact(data: Partial<ContactPayload>): FieldErrors {
  const errors: FieldErrors = {};
  const name = data.name?.trim() ?? "";
  const email = data.email?.trim() ?? "";
  const message = data.message?.trim() ?? "";

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "Name is too long.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if ((data.business?.length ?? 0) > 120) errors.business = "Business name is too long.";
  if (!projectTypes.includes(data.projectType as (typeof projectTypes)[number])) errors.projectType = "Please choose a project type.";
  if (!budgetRanges.includes(data.budget as (typeof budgetRanges)[number])) errors.budget = "Please choose a budget range.";
  if (message.length < 20) errors.message = "Please tell us a little more (at least 20 characters).";
  else if (message.length > 5000) errors.message = "Message is too long (5,000 characters max).";

  return errors;
}
