"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";

const ease = [0.16, 1, 0.3, 1] as const;

const headline: Array<{ text: string; accent?: boolean }> = [
  { text: "Websites" },
  { text: "that" },
  { text: "win", accent: true },
  { text: "you" },
  { text: "business." },
];

const trust = ["Fixed-price quotes", "Launch in weeks, not months", "Work directly with the founders"];

export function Hero() {
  return (
    <section className="noise relative isolate overflow-hidden pt-32 pb-16 md:pt-44 md:pb-24">
      {/* Backdrop */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_40%,transparent_100%)]" />
        <div className="absolute top-[-18rem] left-1/2 h-[38rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,106,61,0.22),rgba(255,106,61,0.06)_55%,transparent)] blur-2xl" />
        <div className="absolute top-[8rem] left-[8%] h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(124,140,255,0.12),transparent)] blur-2xl" />
      </div>

      <div className="container-x text-center">
        <motion.a
          href="/contact"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="group mx-auto inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1.5 pr-4 pl-2 text-[13px] text-muted backdrop-blur transition-colors hover:border-line-strong hover:text-fg"
        >
          <span className="relative flex size-5 items-center justify-center rounded-full bg-emerald-400/15">
            <span className="absolute size-2 animate-ping rounded-full bg-emerald-400/60" />
            <span className="relative size-1.5 rounded-full bg-emerald-400" />
          </span>
          Now booking new projects
          <span className="text-subtle transition-transform group-hover:translate-x-0.5" aria-hidden>
            →
          </span>
        </motion.a>

        <h1 className="mx-auto mt-8 max-w-5xl text-display font-semibold">
          <span className="sr-only">Websites that win you business.</span>
          <span aria-hidden className="flex flex-wrap justify-center gap-x-[0.22em]">
            {headline.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={
                    w.accent
                      ? "inline-block font-serif font-normal tracking-[-0.02em] text-accent-soft italic"
                      : "text-gradient inline-block"
                  }
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.1 + i * 0.07, ease }}
                >
                  {w.text}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
          className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-muted md:text-xl"
        >
          AH Tech is a founder-led studio designing and building fast, beautiful websites and online stores. We help
          ambitious businesses look established, earn trust and turn visitors into paying customers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.62, ease }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <ButtonLink href="/contact" size="lg" className="w-full sm:w-auto">
            Start your project
          </ButtonLink>
          <ButtonLink href="/work" size="lg" variant="secondary" arrow={false} className="w-full sm:w-auto">
            See our work
          </ButtonLink>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.85 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-subtle"
        >
          {trust.map((t) => (
            <li key={t} className="flex items-center gap-1.5">
              <Check className="size-4 text-accent" aria-hidden />
              {t}
            </li>
          ))}
        </motion.ul>
      </div>

      <HeroVisual />
    </section>
  );
}
