"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CircleCheck, LoaderCircle, TriangleAlert } from "lucide-react";
import { projectTypeForService, projectTypes, type ServiceId } from "@/lib/data";
import { validateContact, type ContactPayload, type FieldErrors } from "@/lib/contact";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";
import { getDictionary, type Locale } from "@/lib/i18n";

type Status = "idle" | "submitting" | "success" | "error";

const initial: ContactPayload = { name: "", email: "", business: "", projectType: "", message: "", website: "" };

export function ContactForm({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).form;
  const [values, setValues] = useState<ContactPayload>(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  // Pre-select project type when arriving from a service page (/contact?type=...).
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("type") as ServiceId | null;
    if (type && projectTypeForService[type]) setValues((v) => ({ ...v, projectType: projectTypeForService[type] }));
  }, []);

  const update = (field: keyof ContactPayload) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validateContact(values, t.errors);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerError("");
    // Static preview builds have no server: simulate a successful send.
    if (process.env.NEXT_PUBLIC_DEMO_FORM === "true") {
      await new Promise((r) => setTimeout(r, 800));
      setStatus("success");
      setValues(initial);
      return;
    }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, language: locale }),
      });
      const json = (await res.json().catch(() => ({}))) as { errors?: FieldErrors };
      if (!res.ok) {
        // The server answers in English; show the visitor the same problem in their language.
        if (json.errors) setErrors(validateContact(values, t.errors));
        throw new Error(
          res.status === 429 ? t.errors.tooMany : res.status === 503 ? t.errors.unavailable : res.status === 422 ? t.errors.checkFields : t.errors.couldNotSend,
        );
      }
      setStatus("success");
      setValues(initial);
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error && err.message ? err.message : t.errors.generic);
    }
  }

  return (
    <div className="relative rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow)] sm:p-10">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[540px] flex-col items-center justify-center text-center"
            role="status"
          >
            <span className="flex size-20 items-center justify-center rounded-full bg-indigo shadow-[0_0_0_8px_var(--glow)]">
              <CircleCheck className="size-10 text-on-indigo" strokeWidth={2} aria-hidden />
            </span>
            <h2 className="mt-8 text-4xl font-bold tracking-[-0.04em]">{t.successTitle}</h2>
            <p className="mt-3 max-w-sm leading-relaxed text-muted">
              {t.successText}
            </p>
            <button type="button" onClick={() => setStatus("idle")} className="mt-8 text-sm text-muted underline-offset-4 hover:text-fg hover:underline">
              {t.sendAnother}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-describedby="form-note"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label={t.name} error={errors.name} required>
                <input id="name" name="name" type="text" autoComplete="name" value={values.name} onChange={update("name")} className={inputCls(errors.name)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} required placeholder={t.namePlaceholder} />
              </Field>
              <Field id="email" label={t.email} error={errors.email} required>
                <input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={update("email")} className={inputCls(errors.email)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} required placeholder={t.emailPlaceholder} dir="ltr" />
              </Field>
              <Field id="business" label={t.business} error={errors.business} className="sm:col-span-2">
                <input id="business" name="business" type="text" autoComplete="organization" value={values.business} onChange={update("business")} className={inputCls(errors.business)} aria-invalid={!!errors.business} placeholder={t.businessPlaceholder} />
              </Field>
              <Field id="projectType" label={t.projectType} error={errors.projectType} required className="sm:col-span-2">
                <select id="projectType" name="projectType" value={values.projectType} onChange={update("projectType")} className={cn(inputCls(errors.projectType), "appearance-none bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%23a1a1aa' stroke-width='2'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E\")] bg-[position:right_1rem_center] bg-no-repeat pe-10 rtl:bg-[position:left_1rem_center]", !values.projectType && "text-subtle")} aria-invalid={!!errors.projectType} aria-describedby={errors.projectType ? "projectType-error" : undefined} required>
                  <option value="" disabled>{t.projectTypePlaceholder}</option>
                  {projectTypes.map((value, i) => (
                    <option key={value} value={value}>{t.projectTypes[i]}</option>
                  ))}
                </select>
              </Field>
              <Field id="message" label={t.message} error={errors.message} required className="sm:col-span-2">
                <textarea id="message" name="message" rows={6} value={values.message} onChange={update("message")} className={cn(inputCls(errors.message), "h-auto resize-y py-3.5")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} required placeholder={t.messagePlaceholder} />
              </Field>

              {/* Honeypot field, hidden from people and assistive tech */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">{t.honeypot}</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={update("website")} />
              </div>
            </div>

            {status === "error" && (
              <p role="alert" className="mt-6 flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm font-medium text-red-700 dark:text-red-200">
                <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span>
                  {serverError} {t.emailUsDirectly}{" "}
                  <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.
                </span>
              </p>
            )}

            <div className="mt-8 flex flex-col-reverse items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p id="form-note" className="text-xs leading-relaxed text-subtle">
                {t.note}
              </p>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="group inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-indigo px-7 text-[15px] font-semibold text-on-indigo transition-[background-color,transform,translate,scale,rotate,opacity] duration-150 ease-out-ui hover:-translate-y-0.5 hover:bg-indigo-strong active:scale-[0.97] disabled:opacity-70 sm:w-auto"
              >
                {status === "submitting" ? (
                  <>
                    <LoaderCircle className="size-4 animate-spin" aria-hidden /> {t.sending}
                  </>
                ) : (
                  <>
                    {t.send}
                    <ArrowUpRight className="size-4 transition-transform duration-200 ease-out-ui group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function inputCls(error?: string) {
  return cn(
    "block h-13 w-full rounded-xl border bg-surface-2 px-4 text-[15px] text-heading placeholder:text-subtle transition-[border-color,box-shadow,background-color] outline-none focus:bg-surface focus:ring-4",
    error ? "border-red-500/70 focus:border-red-500 focus:ring-red-500/15" : "border-line-strong focus:border-indigo focus:ring-[var(--glow)]",
  );
}

function Field({ id, label, error, required, className, children }: { id: string; label: string; error?: string; required?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-heading">
        {label}
        {required && (
          <span className="ms-0.5 text-accent" aria-hidden>
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs font-medium text-red-600 dark:text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
