import { CircleCheck, Compass, PenTool, CodeXml, Rocket } from "lucide-react";

const stepIcons = [Compass, PenTool, CodeXml, Rocket];
import { processSteps } from "@/lib/data";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  return (
    <section className="py-28 md:py-40" aria-labelledby="process-heading">
      <div className="container-x">
        <SectionHeading
          title={
            <span id="process-heading">
              Four steps from <Accent>first call</Accent> to launch
            </span>
          }
          description="You know what happens each week and see the site take shape on a private preview link before it goes live."
        />

        <ol className="relative mt-16 grid gap-12 md:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* Progress rail */}
          <div aria-hidden className="absolute top-0 bottom-0 left-[27px] w-[2px] bg-line lg:top-[27px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-[2px] lg:w-full">
          </div>

          {processSteps.map((step, i) => {
            const StepIcon = stepIcons[i];
            return (
            <Reveal as="li" key={step.title} delay={i * 0.1} className="group relative pl-20 lg:pt-24 lg:pl-0">
              <span className="icon-tile absolute top-0 left-0 size-14 rounded-full">
                <StepIcon className="size-6" strokeWidth={2} aria-hidden />
              </span>
              <p className="text-sm font-semibold text-subtle">Step {i + 1} · <span className="text-accent">{step.duration}</span></p>
              <h3 className="mt-3 text-[28px] font-bold tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{step.description}</p>
              <ul className="mt-5 space-y-2">
                {step.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5 text-sm font-medium text-heading">
                    <CircleCheck className="size-[18px] text-accent" strokeWidth={2.25} aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
