import Link from "next/link";
import { ArrowUpRight, Code2, LayoutTemplate, MonitorSmartphone, RefreshCw, ShoppingBag } from "lucide-react";
import { services, type ServiceId } from "@/lib/data";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const serviceIcons: Record<ServiceId, typeof Code2> = {
  business: MonitorSmartphone,
  ecommerce: ShoppingBag,
  redesign: RefreshCw,
  landing: LayoutTemplate,
  custom: Code2,
};

export function ServicesOverview() {
  return (
    <section className="py-24 md:py-36" aria-labelledby="services-heading">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="What we do"
              title={
                <span id="services-heading">
                  Everything you need to <Accent>stand out</Accent> online.
                </span>
              }
              description="From a first website to a full online store, we handle design, development and launch, so you can focus on running your business."
            />
            <Reveal delay={0.1} className="mt-8">
              <ButtonLink href="/services" variant="secondary">
                Explore services
              </ButtonLink>
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-7">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.id];
            return (
              <Reveal as="li" key={s.id} delay={i * 0.05} className="border-t border-line last:border-b">
                  <Link
                    href={`/services#${s.id}`}
                    className="group relative grid grid-cols-[auto_1fr_auto] items-start gap-5 py-8 transition-colors sm:gap-8"
                  >
                    <span className="pt-1 font-mono text-xs text-subtle">0{i + 1}</span>
                    <div>
                      <div className="flex items-center gap-3">
                        <Icon className="size-5 text-accent" aria-hidden />
                        <h3 className="text-2xl font-semibold tracking-tight transition-transform duration-500 ease-out-expo group-hover:translate-x-1 sm:text-[28px]">
                          {s.title}
                        </h3>
                      </div>
                      <p className="mt-3 max-w-lg leading-relaxed text-muted">{s.short}</p>
                      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-subtle">
                        <span>{s.priceFrom.startsWith("£") ? `From ${s.priceFrom}` : s.priceFrom}</span>
                        <span>{s.timeline}</span>
                      </p>
                    </div>
                    <span className="mt-1 flex size-10 items-center justify-center rounded-full border border-line text-muted transition-all duration-500 ease-out-expo group-hover:border-fg group-hover:bg-fg group-hover:text-ink">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </Link>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
