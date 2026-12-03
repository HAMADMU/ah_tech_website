import type { Metadata } from "next";
import { Accessibility, CircleCheck, Clock, Gauge, Search, Smartphone, Wallet } from "lucide-react";
import { services } from "@/lib/data";
import { PageHeader } from "@/components/sections/PageHeader";
import { Accent } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { serviceIcons } from "@/components/sections/serviceIcons";
import { Process } from "@/components/sections/Process";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business websites, corporate websites, landing pages, website redesigns, custom web development and website optimisation for growing businesses.",
  alternates: { canonical: "/services" },
};

const included = [
  { icon: Smartphone, title: "Fully responsive", text: "Designed mobile-first and tested on real phones, tablets and desktops." },
  { icon: Gauge, title: "Built for speed", text: "Tuned for Core Web Vitals so pages load in a blink." },
  { icon: Search, title: "SEO foundations", text: "Clean structure, metadata, sitemaps and schema from day one." },
  { icon: Accessibility, title: "Accessible", text: "Built to WCAG guidelines so everyone can use your site." },
];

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
        description="Whether you need your first professional website, a corporate presence, a campaign landing page or a faster version of the site you already have, every project is designed around one thing: growing your business."
      >
        <nav aria-label="Services on this page" className="flex flex-wrap gap-2">
          {services.map((s) => {
            const Icon = serviceIcons[s.id];
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-heading transition-colors hover:border-green"
              >
                <Icon className="size-[18px] text-accent transition-transform group-hover:-rotate-12" strokeWidth={2} aria-hidden />
                {s.title}
              </a>
            );
          })}
        </nav>
      </PageHeader>

      <section className="border-y border-line bg-bg-2 py-14" aria-labelledby="included-heading">
        <div className="container-x">
          <h2 id="included-heading" className="sr-only">
            Included with every project
          </h2>
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {included.map(({ icon: Icon, title, text }) => (
              <li key={title} className="group flex gap-4">
                <span className="icon-tile size-12">
                  <Icon className="size-6" strokeWidth={2} aria-hidden />
                </span>
                <div>
                  <h3 className="font-sans text-base font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container-x py-8">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.id];
          return (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="group scroll-mt-28 border-b border-line py-20 last:border-b-0 md:py-28">
              <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-6">
                  <div className="flex items-center gap-5">
                    <span className="icon-tile size-20 rounded-3xl">
                      <Icon className="size-10" strokeWidth={1.6} aria-hidden />
                    </span>
                    <span className="font-mono text-sm text-subtle">
                      <span className="text-heading">0{i + 1}</span> / 0{services.length}
                    </span>
                  </div>
                  <h2 id={`${s.id}-title`} className="mt-8 text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1] font-bold tracking-[-0.045em]">
                    {s.title}
                  </h2>
                  <p className="mt-6 text-lg leading-[1.7] text-muted">{s.description}</p>
                  <p className="mt-6 border-l-2 border-green pl-4 text-[15px] leading-relaxed text-heading">
                    <span className="font-semibold">Ideal for: </span>
                    <span className="text-muted">{s.idealFor}</span>
                  </p>
                  <div className="mt-10">
                    <ButtonLink href={`/contact?type=${encodeURIComponent(s.title)}`}>Discuss your project</ButtonLink>
                  </div>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-6">
                  <div className="rounded-[28px] border border-line bg-surface p-7 shadow-[var(--shadow)] sm:p-9">
                    <div className="grid grid-cols-2 gap-4 border-b border-line pb-7">
                      <div>
                        <p className="flex items-center gap-2 text-sm font-medium text-subtle">
                          <Wallet className="size-[18px] text-accent" strokeWidth={2} aria-hidden /> Investment
                        </p>
                        <p className="mt-2 font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                          {s.priceFrom.startsWith("£") ? <span className="mr-1.5 font-sans text-sm font-medium text-muted">from</span> : null}
                          {s.priceFrom}
                        </p>
                      </div>
                      <div>
                        <p className="flex items-center gap-2 text-sm font-medium text-subtle">
                          <Clock className="size-[18px] text-accent" strokeWidth={2} aria-hidden /> Typical timeline
                        </p>
                        <p className="mt-2 font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">{s.timeline}</p>
                      </div>
                    </div>
                    <h3 className="mt-7 font-sans text-sm font-semibold tracking-wide text-subtle uppercase">What&apos;s included</h3>
                    <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-[15px] font-medium text-heading">
                          <CircleCheck className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={2.25} aria-hidden />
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

      <Process />
      <CTA
        title={<>Not sure which service you need?</>}
        description="Tell us where your business is today and where you want it to be. We'll recommend the right approach, with honest advice and a clear quote."
      />
    </>
  );
}
