"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Info, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

/** Testimonials carousel. Content in data.ts is PLACEHOLDER copy until real reviews are collected. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  return (
    <section className="py-24 md:py-36" aria-labelledby="testimonials-heading">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Client words"
          title={<span id="testimonials-heading">What working with us feels like.</span>}
        />

        <div className="mx-auto mt-14 max-w-4xl">
          <p className="mx-auto flex w-fit items-center gap-2 rounded-full border border-dashed border-accent/40 bg-accent/5 px-3 py-1 text-xs text-accent-soft">
            <Info className="size-3.5" aria-hidden />
            Placeholder testimonials: replace with real client reviews
          </p>

          <figure className="relative mt-8 rounded-3xl border border-line bg-ink-2 px-6 py-12 text-center sm:px-14 sm:py-16" aria-live="polite">
            <Quote className="mx-auto size-8 text-accent" aria-hidden />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                transition={{ duration: 0.45 }}
              >
                <blockquote className="mt-6 font-serif text-2xl leading-snug text-balance text-fg/90 sm:text-[32px]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-center justify-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-white/10 text-sm font-semibold" aria-hidden>
                    {t.name.charAt(0)}
                  </span>
                  <span className="text-left">
                    <span className="block text-sm font-medium">{t.name}</span>
                    <span className="block text-xs text-subtle">{t.role}</span>
                  </span>
                </figcaption>
              </motion.div>
            </AnimatePresence>
          </figure>

          <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Choose testimonial">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className="flex h-6 items-center px-1"
              >
                <span className={cn("block h-1.5 rounded-full transition-all duration-500", i === index ? "w-8 bg-fg" : "w-3 bg-white/20 hover:bg-white/40")} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
