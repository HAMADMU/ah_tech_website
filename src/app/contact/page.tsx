import type { Metadata } from "next";
import { CalendarCheck, Clock, FileCheck2, Mail, MapPin, MessagesSquare, Phone } from "lucide-react";

const stepIcons = [MessagesSquare, CalendarCheck, FileCheck2];
import { site } from "@/lib/site";
import { PageHeader } from "@/components/sections/PageHeader";
import { Accent } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your project. Book a free consultation call about your new website, landing page or redesign.",
  alternates: { canonical: "/contact" },
};

const steps = [
  { title: "We reply within one working day", text: "With a few questions and times for a call." },
  { title: "Free 30-minute discovery call", text: "We learn about your goals and share initial ideas." },
  { title: "Clear proposal", text: "Scope and timeline, with costs talked through on a call. No obligation." },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about your <Accent>next website</Accent>.
          </>
        }
        description="Tell us a little about your business and what you need. We'll come back with honest advice and ideas, then arrange a call to talk it through."
      />

      <section className="pb-24 md:pb-32" aria-label="Contact form and details">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:order-2 lg:col-span-7">
            <ContactForm />
          </Reveal>

          <aside className="space-y-14 lg:order-1 lg:col-span-5">
            <div>
              <h2 className="eyebrow font-mono">What happens next</h2>
              <ol className="relative mt-8 space-y-8">
                <span aria-hidden className="absolute top-2 bottom-2 left-[23px] w-[2px] bg-line" />
                {steps.map((s, i) => {
                  const Icon = stepIcons[i];
                  return (
                    <li key={s.title} className="group relative flex gap-5">
                      <span className="icon-tile size-12 rounded-full">
                        <Icon className="size-5" strokeWidth={2} aria-hidden />
                      </span>
                      <div className="pt-1">
                        <p className="font-display text-lg font-bold tracking-[-0.02em] text-heading">{s.title}</p>
                        <p className="mt-1 text-[15px] text-muted">{s.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div>
              <h2 className="eyebrow font-mono">Prefer to reach out directly?</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {[
                  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
                  { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/[^\d+]/g, "")}` },
                  { icon: MapPin, label: "Studio", value: site.location },
                  { icon: Clock, label: "Hours", value: "Mon–Fri, 9am–6pm" },
                ].map(({ icon: Icon, label, value, href }) => {
                  const inner = (
                    <>
                      <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-tint text-accent">
                        <Icon className="size-5" strokeWidth={2} aria-hidden />
                      </span>
                      <span>
                        <span className="block text-xs font-medium text-subtle">{label}</span>
                        <span className="block font-semibold text-heading">{value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a href={href} className="flex items-center gap-4 py-4 transition-colors hover:text-accent">
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 py-4">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
