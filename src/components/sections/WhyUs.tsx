import { Gauge, HeartHandshake, KeyRound, LifeBuoy, Target, Users } from "lucide-react";
import { reasons } from "@/lib/data";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const icons = [Users, Target, Gauge, HeartHandshake, KeyRound, LifeBuoy];

const commitments = [
  { value: "2", label: "Founders on every project" },
  { value: "0", label: "Templates or page builders" },
  { value: "1 day", label: "Maximum reply time" },
  { value: "100%", label: "Code and content you own" },
];

export function WhyUs() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-ink-2 py-24 md:py-36" aria-labelledby="why-heading">
      <div aria-hidden className="absolute top-0 right-0 h-[30rem] w-[30rem] translate-x-1/3 -translate-y-1/3 rounded-full bg-[radial-gradient(closest-side,rgba(255,106,61,0.12),transparent)]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Why AH Tech"
          title={
            <span id="why-heading">
              A small studio with <Accent>senior</Accent> standards.
            </span>
          }
          description="Big agencies charge for layers of management. Freelancers can disappear. We give you the craft of a top-tier agency with the care and accountability of a partner who knows your business."
        />

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {commitments.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.06} className="bg-ink-2 p-6 md:p-8">
              <dt className="text-sm text-muted">{c.label}</dt>
              <dd className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">{c.value}</dd>
            </Reveal>
          ))}
        </dl>

        <ul className="mt-20 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal as="li" key={r.title} delay={(i % 3) * 0.08}>
                <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-white/[0.03]">
                  <Icon className="size-5 text-accent" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{r.description}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
