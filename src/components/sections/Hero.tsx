"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { CircleCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { DotField } from "./DotField";
import { HeroVisual } from "./HeroVisual";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

const ease = [0.23, 1, 0.32, 1] as const;

/** The hero enters once on load, then stays still. */
function Enter({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const ref = useRef<HTMLElement>(null);
  return (
    <section
      ref={ref}
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pt-32 pb-20 md:pt-36 lg:flex lg:min-h-[min(100svh,960px)] lg:items-center lg:pt-28 lg:pb-16"
    >
      {/* Brand dot field (echoes the logo mark), kept to the visual's side so it never sits behind text */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden [mask-image:radial-gradient(ellipse_45%_60%_at_78%_50%,#000_30%,transparent_80%)] lg:block rtl:[mask-image:radial-gradient(ellipse_45%_60%_at_22%_50%,#000_30%,transparent_80%)]">
        <DotField trackRef={ref} />
      </div>

      <div className="container-x grid w-full items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Enter delay={0}>
            <h1 id="hero-heading" className="font-display text-[clamp(2.6rem,5.2vw,4.75rem)] leading-[1.02] rtl:text-[clamp(2.2rem,4.2vw,3.9rem)] font-bold tracking-[-0.04em] text-balance text-heading">
              {t.hero.title}
            </h1>
          </Enter>

          <Enter delay={0.06}>
            <p className="mt-7 max-w-xl text-lg leading-[1.65] text-pretty text-muted md:text-xl">
              {t.hero.intro}
            </p>
          </Enter>

          <Enter delay={0.12} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={localePath(locale, "/contact")} size="lg" className="w-full sm:w-auto">
              {t.common.bookCall}
            </ButtonLink>
            <ButtonLink href={localePath(locale, "/services")} size="lg" variant="secondary" arrow={false} className="w-full sm:w-auto">
              {t.hero.secondary}
            </ButtonLink>
          </Enter>

          <Enter delay={0.18}>
            <ul className="mt-9 grid gap-3 text-[15px] font-medium text-heading sm:grid-cols-1">
              {t.hero.facts.map((fact) => (
                <li key={fact} className="flex items-center gap-2.5">
                  <CircleCheck className="size-5 shrink-0 text-accent" strokeWidth={2.25} aria-hidden />
                  {fact}
                </li>
              ))}
            </ul>
          </Enter>
        </div>

        <div className="lg:col-span-6">
          <HeroVisual locale={locale} />
        </div>
      </div>
    </section>
  );
}
