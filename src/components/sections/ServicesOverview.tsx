import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { serviceIcons } from "./serviceIcons";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

export function ServicesOverview({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const s0 = t.servicesOverview;
  return (
    <section className="py-28 md:py-40" aria-labelledby="services-heading">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            title={
              <span id="services-heading">
                {s0.titleStart}
                <Accent>{s0.titleAccent}</Accent>
                {s0.titleEnd}
              </span>
            }
            description={s0.description}
          />
          <Reveal delay={0.1} className="shrink-0">
            <ButtonLink href={localePath(locale, "/services")} variant="secondary">
              {s0.seeAll}
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-16 grid overflow-hidden rounded-[28px] border border-line sm:grid-cols-2">
          {t.services.map((s, i) => {
            const Icon = serviceIcons[s.id];
            return (
              <Reveal
                as="li"
                key={s.id}
                delay={(i % 2) * 0.07}
                className="-ms-px -mt-px border-s border-t border-line"
              >
                <Link
                  href={`${localePath(locale, "/services")}#${s.id}`}
                  className="group relative flex h-full flex-col p-8 transition-[background-color,transform,translate,scale,rotate] duration-200 ease-out-ui hover:-translate-y-0.5 active:translate-y-0 hover:bg-surface md:p-10"
                >
                  <div className="flex items-start justify-between">
                    <span className="icon-tile size-16">
                      <Icon className="size-8" strokeWidth={1.75} aria-hidden />
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl font-bold tracking-[-0.03em] md:text-[26px]">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.short}</p>
                  <div className="mt-auto flex items-center justify-between pt-8">
                    <p className="text-sm font-medium text-subtle">{s0.timeline} {s.timeline}</p>
                    <span className="flex size-10 items-center justify-center rounded-full border border-line-strong text-heading transition-[transform,translate,scale,rotate,background-color,border-color,color] duration-200 ease-out-ui group-hover:rotate-45 rtl:group-hover:-rotate-45 group-hover:border-indigo group-hover:bg-indigo group-hover:text-on-indigo">
                      <ArrowUpRight className="size-[18px] rtl:-scale-x-100" strokeWidth={2.25} aria-hidden />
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
