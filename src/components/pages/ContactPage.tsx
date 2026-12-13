import { CalendarCheck, Clock, FileCheck2, Mail, MapPin, MessagesSquare } from "lucide-react";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/sections/PageHeader";
import { Accent } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { getDictionary, type Locale } from "@/lib/i18n";

const stepIcons = [MessagesSquare, CalendarCheck, FileCheck2];

export function ContactPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const p = t.contactPage;
  const details = [
    { icon: Mail, label: p.email, value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: p.studio, value: t.common.location },
    { icon: Clock, label: p.hours, value: p.hoursValue },
  ];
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
      />

      <section className="pb-24 md:pb-32" aria-label={p.sectionLabel}>
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:order-2 lg:col-span-7">
            <ContactForm locale={locale} />
          </Reveal>

          <aside className="space-y-14 lg:order-1 lg:col-span-5">
            <div>
              <h2 className="eyebrow">{p.nextHeading}</h2>
              <ol className="relative mt-8 space-y-8">
                <span aria-hidden className="absolute start-[23px] top-2 bottom-2 w-[2px] bg-line" />
                {p.steps.map((s, i) => {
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
              <h2 className="eyebrow">{p.directHeading}</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {details.map(({ icon: Icon, label, value, href }) => {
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
