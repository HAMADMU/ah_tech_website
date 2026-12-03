"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Check } from "lucide-react";
import { processSteps } from "@/lib/data";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section className="py-24 md:py-36" aria-labelledby="process-heading">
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
          <div aria-hidden className="absolute top-0 bottom-0 left-[19px] w-px bg-line lg:top-[19px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-full">
            <motion.div
              style={{ scaleY: progress }}
              className="h-full w-full origin-top bg-gradient-to-b from-accent to-accent-soft lg:hidden"
            />
            <motion.div
              style={{ scaleX: progress }}
              className="hidden h-full w-full origin-left bg-gradient-to-r from-accent to-accent-soft lg:block"
            />
          </div>

          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.1} className="relative pl-14 lg:pt-14 lg:pl-0">
              <span className="absolute top-0 left-0 flex size-10 items-center justify-center rounded-full border border-line-strong bg-ink font-mono text-xs">
                0{i + 1}
              </span>
              <p className="font-mono text-xs tracking-wider text-accent uppercase">{step.duration}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{step.description}</p>
              <ul className="mt-5 space-y-2">
                {step.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2 text-sm text-fg/80">
                    <Check className="size-3.5 text-accent" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
