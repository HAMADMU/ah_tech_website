"use client";

import { useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { DotField } from "./DotField";

const ease = [0.16, 1, 0.3, 1] as const;

export function PageHeader({ eyebrow, title, description, children }: { eyebrow: string; title: ReactNode; description?: ReactNode; children?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-36 pb-16 md:pt-52 md:pb-24">
      <div aria-hidden className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_80%_at_85%_10%,#000_20%,transparent_75%)]">
        <DotField trackRef={ref} spacing={32} />
      </div>
      <div aria-hidden className="absolute -top-48 -right-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-3xl" />
      <div className="container-x">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.08, ease }}
          className="mt-7 max-w-5xl font-display text-[clamp(2.75rem,7vw,6.25rem)] leading-[0.95] font-bold tracking-[-0.055em] text-balance"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="mt-8 max-w-2xl text-lg leading-[1.7] text-pretty text-muted md:text-xl"
          >
            {description}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease }} className="mt-10">
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
