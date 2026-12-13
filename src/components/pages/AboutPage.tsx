import { Eye, Lightbulb, Ruler, Sprout } from "lucide-react";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/sections/PageHeader";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { LogoMark } from "@/components/ui/Logo";
import { CTA } from "@/components/sections/CTA";
import { getDictionary, type Locale } from "@/lib/i18n";

const valueIcons = [Lightbulb, Ruler, Eye, Sprout];

export function AboutPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const p = t.aboutPage;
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

      <section className="pb-28 md:pb-40" aria-labelledby="story-heading">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 id="story-heading" className="font-display text-2xl font-bold tracking-[-0.02em]">
                {p.storyHeading}
              </h2>
              <LogoMark className="mt-10 hidden size-40 text-heading lg:block" />
            </div>
          </div>
          <div className="space-y-8 text-lg leading-[1.75] text-muted md:text-xl lg:col-span-8">
            <Reveal>
              <p className="font-display text-3xl leading-[1.15] font-bold tracking-[-0.03em] text-heading md:text-[42px]">{p.storyLead}</p>
            </Reveal>
            {p.story.map((para) => (
              <Reveal key={para.slice(0, 24)}>
                <p>{para}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-2 py-28 md:py-40" aria-labelledby="founders-heading">
        <div className="container-x">
          <SectionHeading title={<span id="founders-heading">{p.foundersHeading}</span>} />
          <div className="mt-16 grid gap-12 md:grid-cols-2">
            {p.founders.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.1}>
                <article className="group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-ink">
                    {(site.founders[i] as { photo?: string }).photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={(site.founders[i] as { photo?: string }).photo}
                        alt={f.name}
                        loading="lazy"
                        className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out-ui group-hover:scale-[1.03]"
                      />
                    ) : (
                      <>
                        <div aria-hidden className="bg-dots absolute inset-0 opacity-80 [--dot:rgb(255_255_255/0.12)] transition-transform duration-500 ease-out-ui group-hover:scale-[1.03]" />
                        <div
                          aria-hidden
                          className="absolute inset-0"
                          style={{
                            background:
                              i === 0
                                ? "radial-gradient(circle at 25% 25%, rgba(79,70,229,0.22), transparent 55%)"
                                : "radial-gradient(circle at 75% 25%, rgba(79,70,229,0.22), transparent 55%)",
                          }}
                        />
                        {/* Monogram stays in Latin letters in both languages, like the logo. */}
                        <span
                          aria-hidden
                          dir="ltr"
                          className="absolute inset-0 flex items-center justify-center font-display text-[8rem] font-bold leading-none tracking-tight text-white md:text-[10rem]"
                        >
                          {site.founders[i].initials}
                          <span className="text-indigo-soft">.</span>
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-7 text-3xl font-bold tracking-[-0.03em]">{f.name}</h3>
                  <p className="mt-2 text-sm font-semibold text-accent">{f.role}</p>
                  <p className="mt-4 max-w-md leading-[1.7] text-muted">{f.bio}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 md:py-40" aria-labelledby="values-heading">
        <div className="container-x">
          <SectionHeading
            title={
              <span id="values-heading">
                {p.valuesTitleStart}
                <Accent>{p.valuesTitleAccent}</Accent>
              </span>
            }
          />
          <ul className="mt-16 grid gap-x-16 gap-y-14 sm:grid-cols-2">
            {p.values.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <Reveal as="li" key={v.title} delay={(i % 2) * 0.08} className="group flex gap-6 border-t border-line pt-10">
                  <span className="icon-tile size-16">
                    <Icon className="size-8" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold tracking-[-0.03em]">{v.title}</h3>
                    <p className="mt-3 leading-[1.7] text-muted">{v.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <CTA
        locale={locale}
        title={
          <>
            {p.ctaStart}
            <span className="text-indigo-soft">{p.ctaAccent}</span>
            {p.ctaEnd}
          </>
        }
      />
    </>
  );
}
