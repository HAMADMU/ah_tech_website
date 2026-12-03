import type { Metadata } from "next";
import { Eye, Lightbulb, Ruler, Sprout } from "lucide-react";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/sections/PageHeader";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} is a founder-led web design and development studio started by two partners on a mission to give growing businesses a world-class online presence.`,
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Lightbulb, title: "Creativity with purpose", text: "Distinctive design that serves a goal. We never decorate for the sake of it." },
  { icon: Ruler, title: "Obsessive attention to detail", text: "Spacing, typography, load times, edge cases. The small things are the big things." },
  { icon: Eye, title: "Radical transparency", text: "Clear pricing, honest timelines and straight answers, even when it's not what you expected." },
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

      <section className="pb-24 md:pb-32" aria-labelledby="story-heading">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow lg:sticky lg:top-32" id="story-heading">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
              Our story
            </p>
          </div>
          <div className="space-y-8 text-lg leading-relaxed text-muted md:text-xl lg:col-span-8">
            <Reveal>
              <p className="text-2xl leading-snug font-medium tracking-tight text-fg md:text-3xl">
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
                So we started {site.name}. A design-led partner combined with an engineering-led partner, working directly
                with every client. No middlemen, no templates, no shortcuts. Just thoughtful strategy, beautiful design and
                rock-solid code, delivered by the people who actually make it.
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

      <section className="border-y border-line bg-ink-2 py-24 md:py-32" aria-labelledby="founders-heading">
        <div className="container-x">
          <SectionHeading eyebrow="The founders" title={<span id="founders-heading">The people behind every pixel.</span>} />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {site.founders.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.1}>
                <article className="group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-ink">
                    <div
                      aria-hidden
                      className="absolute inset-0 transition-transform duration-1000 ease-out-expo group-hover:scale-105"
                      style={{
                        background:
                          i === 0
                            ? "radial-gradient(circle at 30% 30%, rgba(255,106,61,0.45), transparent 60%), radial-gradient(circle at 80% 80%, rgba(124,140,255,0.25), transparent 55%)"
                            : "radial-gradient(circle at 70% 30%, rgba(124,140,255,0.4), transparent 60%), radial-gradient(circle at 20% 80%, rgba(255,106,61,0.25), transparent 55%)",
                      }}
                    />
                    <span aria-hidden className="absolute inset-0 flex items-center justify-center font-serif text-[9rem] leading-none text-white/85 italic md:text-[12rem]">
                      {f.initials}
                    </span>
                    <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-white/70 uppercase backdrop-blur">
                      Photo placeholder
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight">{f.name}</h3>
                  <p className="mt-1 text-sm text-accent-soft">{f.role}</p>
                  <p className="mt-4 max-w-md leading-relaxed text-muted">{f.bio}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="values-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we stand for"
            title={
              <span id="values-heading">
                Principles we <Accent>won&apos;t</Accent> compromise on.
              </span>
            }
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={(i % 2) * 0.08} className="bg-ink p-8 md:p-10">
                <v.icon className="size-6 text-accent" aria-hidden />
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTA title={<>Let&apos;s build something <Accent>remarkable</Accent> together.</>} />
    </>
  );
}
