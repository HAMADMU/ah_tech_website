"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { CircleCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { DotField } from "./DotField";
import { HeroVisual } from "./HeroVisual";

const ease = [0.16, 1, 0.3, 1] as const;

const facts = [
  "Free 30-minute first call",
  "Business websites live in 3–5 weeks",
  "You talk to the two founders, start to finish",
];

/** The hero enters once on load, then stays still. */
function Enter({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section
      ref={ref}
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pt-32 pb-20 md:pt-36 lg:flex lg:min-h-[min(100svh,960px)] lg:items-center lg:pt-28 lg:pb-16"
    >
      {/* Brand dot field (echoes the logo mark), kept to the visual's side so it never sits behind text */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden [mask-image:radial-gradient(ellipse_45%_60%_at_78%_50%,#000_30%,transparent_80%)] lg:block">
        <DotField trackRef={ref} />
      </div>

      <div className="container-x grid w-full items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Enter delay={0}>
            <p className="eyebrow">Web design studio in Manchester</p>
          </Enter>

          <Enter delay={0.08}>
            <h1 id="hero-heading" className="mt-5 font-display text-[clamp(2.6rem,5.2vw,4.75rem)] leading-[1.02] font-bold tracking-[-0.045em] text-balance text-heading">
              Websites for UK businesses that want more enquiries
            </h1>
          </Enter>

          <Enter delay={0.18}>
            <p className="mt-7 max-w-xl text-lg leading-[1.65] text-pretty text-muted md:text-xl">
              We design, build and improve business and corporate websites. Each site explains what you do in a few seconds
              and makes it easy for customers to get in touch.
            </p>
          </Enter>

          <Enter delay={0.28} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" size="lg" className="w-full sm:w-auto">
              Book a free call
            </ButtonLink>
            <ButtonLink href="/services" size="lg" variant="secondary" arrow={false} className="w-full sm:w-auto">
              See our services
            </ButtonLink>
          </Enter>

          <Enter delay={0.36}>
            <ul className="mt-9 grid gap-3 text-[15px] font-medium text-heading sm:grid-cols-1">
              {facts.map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <CircleCheck className="size-5 shrink-0 text-accent" strokeWidth={2.25} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </Enter>
        </div>

        <div className="lg:col-span-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
