"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Info, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

/** Testimonials carousel. Content in data.ts is PLACEHOLDER copy until real reviews are collected. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];
  const go = (d: number) => setIndex((i) => (i + d + testimonials.length) % testimonials.length);

  return (
    <section className="py-28 md:py-40" aria-labelledby="testimonials-heading">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Client words" title={<span id="testimonials-heading">What working with us feels like.</span>} />
          <p className="flex w-fit items-center gap-2 rounded-full border border-dashed border-line-strong px-3.5 py-1.5 text-xs font-medium text-muted">
            <Info className="size-4 text-accent" strokeWidth={2.25} aria-hidden />
            Placeholder testimonials: replace with real client reviews
          </p>
        </div>

        <figure className="relative mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12" aria-live="polite">
          <div className="lg:col-span-2">
            <span className="icon-tile size-16">
              <Quote className="size-8 fill-green" strokeWidth={0} aria-hidden />
            </span>
          </div>
          <div className="min-h-[16rem] lg:col-span-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
                transition={{ duration: 0.45 }}
              >
                <blockquote className="font-display text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.2] font-medium tracking-[-0.03em] text-balance text-heading">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-full bg-navy font-display text-lg font-bold text-green" aria-hidden>
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold text-heading">{t.name}</span>
                    <span className="block text-sm text-subtle">{t.role}</span>
                  </span>
                </figcaption>
              </motion.div>
            </AnimatePresence>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex gap-2">
                <NavButton label="Previous testimonial" onClick={() => go(-1)}>
                  <ArrowLeft className="size-5" strokeWidth={2.25} aria-hidden />
                </NavButton>
                <NavButton label="Next testimonial" onClick={() => go(1)}>
                  <ArrowRight className="size-5" strokeWidth={2.25} aria-hidden />
                </NavButton>
              </div>
              <div className="flex gap-2" role="tablist" aria-label="Choose testimonial">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Testimonial ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className="flex h-6 items-center px-0.5"
                  >
                    <span className={cn("block h-1.5 rounded-full transition-all duration-500", i === index ? "w-10 bg-green" : "w-4 bg-line-strong hover:bg-subtle")} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}

function NavButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex size-12 items-center justify-center rounded-full border border-line-strong text-heading transition-all duration-300 hover:border-green hover:bg-green hover:text-green-ink"
    >
      {children}
    </button>
  );
}
