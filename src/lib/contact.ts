import { projectTypes } from "./data";
import { en } from "./i18n/en";
import type { Dictionary } from "./i18n";

export type ContactPayload = {
  name: string;
  email: string;
  business: string;
  projectType: string;
  message: string;
  /** Which version of the site the visitor used ("en" or "ar"), so you know which language to reply in. */
  language?: string;
  /** Honeypot: real users never fill this in. */
  website?: string;
};

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Shared validation used by both the browser form and the API route.
 * The form passes its own language's messages; the API route uses English.
 */
export function validateContact(data: Partial<ContactPayload>, msg: Dictionary["form"]["errors"] = en.form.errors): FieldErrors {
  const errors: FieldErrors = {};
  const name = data.name?.trim() ?? "";
  const email = data.email?.trim() ?? "";
  const message = data.message?.trim() ?? "";

  if (name.length < 2) errors.name = msg.nameShort;
  else if (name.length > 100) errors.name = msg.nameLong;
  if (!EMAIL_RE.test(email)) errors.email = msg.email;
  if ((data.business?.length ?? 0) > 120) errors.business = msg.businessLong;
  if (!projectTypes.includes(data.projectType as (typeof projectTypes)[number])) errors.projectType = msg.projectType;
  if (message.length < 20) errors.message = msg.messageShort;
  else if (message.length > 5000) errors.message = msg.messageLong;

  return errors;
}
