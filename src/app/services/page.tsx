import type { Metadata } from "next";
import { Check, Clock, Wallet } from "lucide-react";
import { services } from "@/lib/data";
import { PageHeader } from "@/components/sections/PageHeader";
import { Accent } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { serviceIcons } from "@/components/sections/ServicesOverview";
import { Process } from "@/components/sections/Process";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business websites, e-commerce development, website redesigns, landing pages and custom web development for growing businesses.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={
          <>
            Websites built to <Accent>work as hard</Accent> as you do.
          </>
        }
        description="Whether you need your first professional website, an online store or a complete rebuild, we design and develop every project around one thing: growing your business."
      >
        <nav aria-label="Services on this page" className="flex flex-wrap gap-2">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="container-x pb-12">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.id];
          return (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28 border-t border-line py-16 md:py-24">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-6">
                  <div className="flex items-center gap-4">
                    <span className="flex size-12 items-center justify-center rounded-2xl border border-line bg-white/[0.03]">
                      <Icon className="size-5 text-accent" aria-hidden />
                    </span>
                    <span className="font-mono text-xs text-subtle">0{i + 1} / 0{services.length}</span>
                  </div>
                  <h2 id={`${s.id}-title`} className="mt-6 text-4xl font-semibold tracking-[-0.035em] md:text-5xl">
                    {s.title}
                  </h2>
                  <p className="mt-6 text-lg leading-relaxed text-muted">{s.description}</p>
                  <p className="mt-6 text-[15px] leading-relaxed">
                    <span className="text-subtle">Ideal for: </span>
                    {s.idealFor}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href={`/contact?type=${encodeURIComponent(s.title)}`}>Discuss your project</ButtonLink>
                  </div>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-6">
                  <div className="ring-gradient rounded-3xl bg-ink-2 p-6 sm:p-8">
                    <div className="grid grid-cols-2 gap-4 border-b border-line pb-6">
                      <div>
                        <p className="flex items-center gap-1.5 text-xs text-subtle">
                          <Wallet className="size-3.5" aria-hidden /> Investment
                        </p>
                        <p className="mt-1.5 text-2xl font-semibold tracking-tight">
                          {s.priceFrom.startsWith("£") ? <span className="mr-1 text-sm font-normal text-muted">from</span> : null}
                          {s.priceFrom}
                        </p>
                      </div>
                      <div>
                        <p className="flex items-center gap-1.5 text-xs text-subtle">
                          <Clock className="size-3.5" aria-hidden /> Typical timeline
                        </p>
                        <p className="mt-1.5 text-2xl font-semibold tracking-tight">{s.timeline}</p>
                      </div>
                    </div>
                    <h3 className="mt-6 text-sm font-medium text-muted">What&apos;s included</h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-[15px]">
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15">
                            <Check className="size-3 text-accent" aria-hidden />
                          </span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <section className="border-y border-line bg-ink-2 py-16 md:py-20" aria-labelledby="included-heading">
        <div className="container-x">
          <h2 id="included-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">
            Included with every project
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Mobile-first design", "Looks and works beautifully on every phone, tablet and desktop."],
              ["Speed optimisation", "Tuned for Core Web Vitals so pages load in a blink."],
              ["SEO foundations", "Clean structure, metadata, sitemaps and schema from day one."],
              ["Accessibility", "Built to WCAG guidelines so everyone can use your site."],
            ].map(([t, d]) => (
              <li key={t} className="border-l border-line pl-5">
                <h3 className="font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process />
      <CTA title={<>Not sure which service you need?</>} description="Tell us where your business is today and where you want it to be. We'll recommend the right approach, with honest advice and a clear quote." />
    </>
  );
}
