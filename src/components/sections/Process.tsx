"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { CircleCheck, Compass, PenTool, CodeXml, Rocket } from "lucide-react";

const stepIcons = [Compass, PenTool, CodeXml, Rocket];
import { processSteps } from "@/lib/data";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section className="py-28 md:py-40" aria-labelledby="process-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="How we work"
          title={
            <span id="process-heading">
              A clear process. <Accent>No surprises.</Accent>
            </span>
          }
          description="Four focused stages take you from first conversation to a live website, with fixed milestones and full visibility at every step."
        />

        <ol ref={ref} className="relative mt-16 grid gap-12 md:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* Progress rail */}
          <div aria-hidden className="absolute top-0 bottom-0 left-[27px] w-[2px] bg-line lg:top-[27px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-[2px] lg:w-full">
            <motion.div
              style={{ scaleY: progress }}
              className="h-full w-full origin-top bg-green shadow-[0_0_12px_var(--green)] lg:hidden"
            />
            <motion.div
              style={{ scaleX: progress }}
              className="hidden h-full w-full origin-left bg-green shadow-[0_0_12px_var(--green)] lg:block"
            />
          </div>

          {processSteps.map((step, i) => {
            const StepIcon = stepIcons[i];
            return (
            <Reveal as="li" key={step.title} delay={i * 0.1} className="group relative pl-20 lg:pt-24 lg:pl-0">
              <span className="icon-tile absolute top-0 left-0 size-14 rounded-full">
                <StepIcon className="size-6" strokeWidth={2} aria-hidden />
              </span>
              <p className="font-mono text-xs font-medium tracking-wider text-subtle uppercase">0{i + 1} · <span className="text-accent">{step.duration}</span></p>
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
