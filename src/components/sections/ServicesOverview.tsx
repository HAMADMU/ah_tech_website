import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { serviceIcons } from "./serviceIcons";

export function ServicesOverview() {
  return (
    <section className="py-28 md:py-40" aria-labelledby="services-heading">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What we do"
            title={
              <span id="services-heading">
                Everything you need to <Accent>stand out</Accent> online.
              </span>
            }
            description="From a sharp landing page to a full corporate site, we handle strategy, design, development and launch, so you can focus on running your business."
          />
          <Reveal delay={0.1} className="shrink-0">
            <ButtonLink href="/services" variant="secondary">
              Explore all services
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-16 grid overflow-hidden rounded-[28px] border border-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.id];
            return (
              <Reveal
                as="li"
                key={s.id}
                delay={(i % 3) * 0.07}
                className="-mt-px -ml-px border-t border-l border-line"
              >
                <Link
                  href={`/services#${s.id}`}
                  className="group relative flex h-full flex-col p-8 transition-colors duration-500 hover:bg-bg-2 md:p-10"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-green transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
                  />
                  <div className="flex items-start justify-between">
                    <span className="icon-tile size-16">
                      <Icon className="size-8" strokeWidth={1.75} aria-hidden />
                    </span>
                    <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                  </div>
                  <h3 className="mt-8 text-2xl font-bold tracking-[-0.03em] md:text-[26px]">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.short}</p>
                  <div className="mt-auto flex items-center justify-between pt-8">
                    <p className="text-sm font-medium text-subtle">
                      <span className="text-heading">{s.priceFrom.startsWith("£") ? `From ${s.priceFrom}` : s.priceFrom}</span>
                      <span className="mx-2 text-line-strong">/</span>
                      {s.timeline}
                    </p>
                    <span className="flex size-10 items-center justify-center rounded-full border border-line-strong text-heading transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-green group-hover:bg-green group-hover:text-green-ink">
                      <ArrowUpRight className="size-[18px]" strokeWidth={2.25} aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
