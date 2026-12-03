import { Gauge, Handshake, KeyRound, LifeBuoy, Target, Users } from "lucide-react";
import { reasons } from "@/lib/data";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const icons = [Users, Target, Gauge, Handshake, KeyRound, LifeBuoy];

const commitments = [
  { value: "2", label: "Founders on every project" },
  { value: "0", label: "Templates or page builders" },
  { value: "24h", label: "Maximum reply time" },
  { value: "100%", label: "Code and content you own" },
];

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-bg-2 py-28 md:py-40" aria-labelledby="why-heading">
      <div aria-hidden className="bg-dots absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_90%_0%,#000,transparent)]" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            eyebrow="Why AH Tech"
            title={
              <span id="why-heading">
                A small studio with <Accent>senior</Accent> standards.
              </span>
            }
          />
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-lg leading-[1.7] text-muted">
              Big agencies charge for layers of management. Freelancers can disappear. We give you the craft of a top-tier agency
              with the care and accountability of a partner who knows your business.
            </p>
          </Reveal>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-y-12 border-y border-line py-12 lg:grid-cols-4">
          {commitments.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.07} className="flex flex-col-reverse px-2 lg:border-l lg:border-line lg:px-8 lg:first:border-l-0 lg:first:pl-0">
              <dt className="mt-3 text-sm font-medium text-muted">{c.label}</dt>
              <dd className="font-display text-6xl font-bold tracking-[-0.06em] text-heading md:text-7xl">
                {c.value}
                <span className="text-accent">.</span>
              </dd>
            </Reveal>
          ))}
        </dl>

        <ul className="mt-20 grid gap-x-14 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal as="li" key={r.title} delay={(i % 3) * 0.08} className="group">
                <span className="icon-tile size-14">
                  <Icon className="size-7" strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className="mt-6 text-xl font-bold tracking-[-0.02em]">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{r.description}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
