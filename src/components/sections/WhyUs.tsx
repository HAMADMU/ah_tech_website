import { reasons } from "@/lib/data";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-bg-2 py-28 md:py-40" aria-labelledby="why-heading">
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

        <ul className="mt-16 grid gap-x-14 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <li key={r.title} className="border-t border-line-strong pt-7">
              <h3 className="text-xl font-bold tracking-[-0.02em]">{r.title}</h3>
              <p className="mt-3 max-w-[38ch] leading-relaxed text-muted">{r.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
