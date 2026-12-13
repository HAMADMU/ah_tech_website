import { Accessibility, CircleCheck, Clock, Gauge, Search, Smartphone } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Accent } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { serviceIcons } from "@/components/sections/serviceIcons";
import { Process } from "@/components/sections/Process";
import { CTA } from "@/components/sections/CTA";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

const includedIcons = [Smartphone, Gauge, Search, Accessibility];

export function ServicesPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const p = t.servicesPage;
  return (
    <>
      <PageHeader
        title={
          <>
            {p.titleStart}
            <Accent>{p.titleAccent}</Accent>
            {p.titleEnd}
          </>
        }
        description={p.description}
      >
        <nav aria-label={p.jumpLabel} className="flex flex-wrap gap-2">
          {t.services.map((s) => {
            const Icon = serviceIcons[s.id];
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-heading transition-colors hover:border-indigo"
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
            {p.includedHeading}
          </h2>
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {p.included.map(({ title, text }, i) => {
              const Icon = includedIcons[i];
              return (
                <li key={title} className="group flex gap-4">
                  <span className="icon-tile size-12">
                    <Icon className="size-6" strokeWidth={2} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div className="container-x py-8">
        {t.services.map((s) => {
          const Icon = serviceIcons[s.id];
          return (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="group scroll-mt-28 border-b border-line py-20 last:border-b-0 md:py-28">
              <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-6">
                  <div className="flex items-center gap-5">
                    <span className="icon-tile size-20 rounded-3xl">
                      <Icon className="size-10" strokeWidth={1.6} aria-hidden />
                    </span>
                  </div>
                  <h2 id={`${s.id}-title`} className="mt-8 text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.04] font-bold tracking-[-0.04em]">
                    {s.title}
                  </h2>
                  <p className="mt-6 text-lg leading-[1.7] text-muted">{s.description}</p>
                  <p className="mt-6 border-s-2 border-indigo ps-4 text-[15px] leading-relaxed text-heading">
                    <span className="font-semibold">{p.idealFor}</span>
                    <span className="text-muted">{s.idealFor}</span>
                  </p>
                  <div className="mt-10">
                    <ButtonLink href={`${localePath(locale, "/contact")}?type=${s.id}`}>{p.discuss}</ButtonLink>
                  </div>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-6">
                  <div className="rounded-[28px] border border-line bg-surface p-7 shadow-[var(--shadow)] sm:p-9">
                    <div className="border-b border-line pb-7">
                      <div>
                        <p className="flex items-center gap-2 text-sm font-medium text-subtle">
                          <Clock className="size-[18px] text-accent" strokeWidth={2} aria-hidden /> {p.timeline}
                        </p>
                        <p className="mt-2 font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">{s.timeline}</p>
                      </div>
                    </div>
                    <h3 className="mt-7 font-sans text-sm font-semibold tracking-wide text-subtle uppercase">{p.whatsIncluded}</h3>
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

      <Process locale={locale} />
      <CTA locale={locale} title={<>{p.ctaTitle}</>} description={p.ctaDescription} />
    </>
  );
}
