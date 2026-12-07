import type { Metadata } from "next";
import { Eye, Lightbulb, Ruler, Sprout } from "lucide-react";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/sections/PageHeader";
import { Accent, Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { LogoMark } from "@/components/ui/Logo";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} is a founder-led web design and development studio started by two partners on a mission to give growing businesses a world-class online presence.`,
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Lightbulb, title: "Creativity with purpose", text: "Distinctive design that serves a goal. We never decorate for the sake of it." },
  { icon: Ruler, title: "Obsessive attention to detail", text: "Spacing, typography, load times, edge cases. The small things are the big things." },
  { icon: Eye, title: "Radical transparency", text: "Honest advice, realistic timelines and straight answers, even when it's not what you expected." },
  { icon: Sprout, title: "Your growth, our success", text: "We measure our work by what it does for your business, not by how many awards it wins." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title={
          <>
            Two founders. One mission: help businesses <Accent>grow online</Accent>.
          </>
        }
        description={`${site.name} was founded on a simple belief: every ambitious business deserves a website as good as the ones big brands pay fortunes for.`}
      />

      <section className="pb-28 md:pb-40" aria-labelledby="story-heading">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Eyebrow>
                <span id="story-heading">Our story</span>
              </Eyebrow>
              <LogoMark className="mt-10 hidden size-40 text-heading lg:block" />
            </div>
          </div>
          <div className="space-y-8 text-lg leading-[1.75] text-muted md:text-xl lg:col-span-8">
            <Reveal>
              <p className="font-display text-3xl leading-[1.15] font-bold tracking-[-0.03em] text-heading md:text-[42px]">
                We kept seeing the same thing: brilliant businesses held back by websites that didn&apos;t do them justice.
              </p>
            </Reveal>
            <Reveal>
              <p>
                Slow pages. Generic templates. Contact forms that went nowhere. Owners who were great at what they did, but whose
                website made them look smaller, older or less trustworthy than they really were. And on the other side, agencies
                charging eye-watering fees for layers of account managers and handoffs.
              </p>
            </Reveal>
            <Reveal>
              <p>
                So we started {site.name}. An AI and data science mind combined with an engineering mind, working directly with
                every client. No middlemen, no templates, no shortcuts. Just thoughtful strategy, beautiful design and rock-solid
                code, delivered by the people who actually make it.
              </p>
            </Reveal>
            <Reveal>
              <p>
                We&apos;re ambitious, and we&apos;re building {site.name} to be the studio we would want to hire: one that cares about
                your results as much as you do, and that&apos;s still here, answering your emails, long after launch.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-bg-2 py-28 md:py-40" aria-labelledby="founders-heading">
        <div className="container-x">
          <SectionHeading eyebrow="The founders" title={<span id="founders-heading">The people behind every pixel.</span>} />
          <div className="mt-16 grid gap-12 md:grid-cols-2">
            {site.founders.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.1}>
                <article className="group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-ink">
                    <div aria-hidden className="bg-dots absolute inset-0 opacity-80 [--dot:rgb(255_255_255/0.12)] transition-transform duration-1000 ease-out-expo group-hover:scale-110" />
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
                    <span aria-hidden className="absolute inset-0 flex items-center justify-center font-display text-[8rem] font-bold leading-none tracking-tight text-white md:text-[10rem]">
                      {f.initials}
                      <span className="text-indigo-soft">.</span>
                    </span>
                    <span className="absolute bottom-5 left-5 rounded-full bg-black/40 px-3 py-1.5 font-mono text-[11.5px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur">
                      Photo placeholder
                    </span>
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
            eyebrow="What we stand for"
            title={
              <span id="values-heading">
                Principles we <Accent>won&apos;t</Accent> compromise on.
              </span>
            }
          />
          <ul className="mt-16 grid gap-x-16 gap-y-14 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={(i % 2) * 0.08} className="group flex gap-6 border-t border-line pt-10">
                <span className="icon-tile size-16">
                  <v.icon className="size-8" strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <h3 className="text-2xl font-bold tracking-[-0.03em]">{v.title}</h3>
                  <p className="mt-3 leading-[1.7] text-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTA
        title={
          <>
            Let&apos;s build something <span className="text-indigo-soft">remarkable</span> together.
          </>
        }
      />
    </>
  );
}
