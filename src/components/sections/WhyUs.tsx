import { Gauge, Handshake, KeyRound, LifeBuoy, Target, Users } from "lucide-react";
import { reasons } from "@/lib/data";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const icons = [Users, Target, Gauge, Handshake, KeyRound, LifeBuoy];

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-bg-2 py-28 md:py-40" aria-labelledby="why-heading">
      <div aria-hidden className="bg-dots absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_90%_0%,#000,transparent)]" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            title={
              <span id="why-heading">
                What working with <Accent>two founders</Accent> means for you
              </span>
            }
          />
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-lg leading-[1.7] text-muted">
              The two people you meet on the first call are the two people who design, build and look after your site. Here is
              what that means day to day.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-x-14 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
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
