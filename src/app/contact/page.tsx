import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/sections/PageHeader";
import { Accent } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your project. Get a free consultation and a fixed-price quote for your new website, online store or redesign.",
  alternates: { canonical: "/contact" },
};

const steps = [
  { title: "We reply within one working day", text: "With a few questions and times for a call." },
  { title: "Free 30-minute discovery call", text: "We learn about your goals and share initial ideas." },
  { title: "Clear proposal & fixed quote", text: "Scope, timeline and price, with no obligation." },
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
        description="Tell us a little about your business and what you need. We'll come back with honest advice, ideas and a fixed-price quote."
      />

      <section className="pb-24 md:pb-32" aria-label="Contact form and details">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:order-2 lg:col-span-7">
            <ContactForm />
          </Reveal>

          <aside className="space-y-12 lg:order-1 lg:col-span-5">
            <div>
              <h2 className="eyebrow">What happens next</h2>
              <ol className="mt-6 space-y-6">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line-strong font-mono text-xs">{i + 1}</span>
                    <div>
                      <p className="font-medium">{s.title}</p>
                      <p className="mt-1 text-sm text-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="eyebrow">Prefer to reach out directly?</h2>
              <ul className="mt-6 space-y-4">
                <li>
                  <a href={`mailto:${site.email}`} className="group flex items-center gap-3 text-lg transition-colors hover:text-accent-soft">
                    <Mail className="size-5 text-muted" aria-hidden /> {site.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-3 text-lg transition-colors hover:text-accent-soft">
                    <Phone className="size-5 text-muted" aria-hidden /> {site.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3 text-lg text-muted">
                  <MapPin className="size-5" aria-hidden /> {site.location}
                </li>
                <li className="flex items-center gap-3 text-lg text-muted">
                  <Clock className="size-5" aria-hidden /> Mon–Fri, 9am–6pm
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
