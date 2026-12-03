"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

export function PageHeader({ eyebrow, title, description, children }: { eyebrow: string; title: ReactNode; description?: ReactNode; children?: ReactNode }) {
  return (
    <section className="noise relative isolate overflow-hidden pt-36 pb-16 md:pt-48 md:pb-24">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_70%_at_20%_0%,#000_30%,transparent_100%)]" />
        <div className="absolute -top-60 -left-40 h-[34rem] w-[50rem] rounded-full bg-[radial-gradient(closest-side,rgba(255,106,61,0.16),transparent)] blur-2xl" />
      </div>
      <div className="container-x">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="eyebrow">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden />
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.08, ease }}
          className="mt-6 max-w-5xl text-[clamp(2.5rem,6.4vw,5.5rem)] leading-[1] font-semibold tracking-[-0.045em] text-balance"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-muted md:text-xl"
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
