"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { CircleCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { DotField } from "./DotField";
import { HeroVisual } from "./HeroVisual";

const ease = [0.16, 1, 0.3, 1] as const;

const lines: Array<Array<{ text: string; accent?: boolean }>> = [
  [{ text: "Websites" }, { text: "that" }],
  [{ text: "win", accent: true }, { text: "you" }],
  [{ text: "business." }],
];

const trust = ["Free consultation call", "Launch in weeks, not months", "Work directly with the founders"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28">
      {/* Interactive brand dot field */}
      <div aria-hidden className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_70%_at_60%_30%,#000_35%,transparent_85%)]">
        <DotField trackRef={ref} />
      </div>
      <div aria-hidden className="absolute -top-40 right-[-10%] -z-10 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-3xl" />
      <div aria-hidden className="absolute top-40 -left-40 -z-10 hidden h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(closest-side,rgb(79_70_229/0.08),transparent)] blur-3xl dark:block" />

      <div className="container-x">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="inline-flex items-center gap-3 rounded-full border border-line-strong bg-surface/80 py-1.5 pr-4 pl-1.5 text-[13px] font-medium text-muted shadow-[var(--shadow)] backdrop-blur"
        >
          <span className="rounded-full bg-indigo px-2.5 py-1 font-mono text-[11.5px] font-semibold tracking-[0.14em] text-on-indigo uppercase">New</span>
          Now booking projects for 2027
          <span className="relative flex size-2" aria-hidden>
            <span className="absolute inset-0 animate-ping rounded-full bg-indigo/70" />
            <span className="relative size-2 rounded-full bg-indigo" />
          </span>
        </motion.p>

        <h1 className="mt-8 font-display text-display font-bold">
          <span className="sr-only">Websites that win you business.</span>
          <span aria-hidden className="block">
            {lines.map((line, li) => (
              <span key={li} className="flex flex-wrap gap-x-[0.24em]">
                {line.map((w, wi) => (
                  <span key={wi} className="inline-block overflow-hidden pt-[0.04em] pb-[0.1em]">
                    <motion.span
                      className={w.accent ? "accent-word inline-block" : "inline-block"}
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 1.05, delay: 0.1 + (li * 2 + wi) * 0.07, ease }}
                    >
                      {w.text}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease }}
            className="max-w-xl text-lg leading-[1.7] text-pretty text-muted md:text-xl lg:col-span-6"
          >
            AH Tech is a founder-led studio designing and building fast, premium websites for ambitious businesses. We help you
            look established, earn trust and turn visitors into paying clients.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.62, ease }}
            className="lg:col-span-6 lg:justify-self-end"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="lg" className="w-full sm:w-auto">
                Start your project
              </ButtonLink>
              <ButtonLink href="/services" size="lg" variant="secondary" arrow={false} className="w-full sm:w-auto">
                Our services
              </ButtonLink>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted lg:justify-end">
              {trust.map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <CircleCheck className="size-[18px] text-accent" strokeWidth={2.25} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      <HeroVisual />
    </section>
  );
}
