"use client";

import { useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { DotField } from "./DotField";

const ease = [0.23, 1, 0.32, 1] as const;

// eyebrow is accepted for older call sites but no longer shown (impeccable: the heading carries its own weight)
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function PageHeader({ eyebrow, title, description, children }: { eyebrow?: string; title: ReactNode; description?: ReactNode; children?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-36 pb-16 md:pt-52 md:pb-24">
      <div aria-hidden className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_80%_at_85%_10%,#000_20%,transparent_75%)] rtl:[mask-image:radial-gradient(ellipse_70%_80%_at_15%_10%,#000_20%,transparent_75%)]">
        <DotField trackRef={ref} spacing={32} />
      </div>
      <div className="container-x">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="max-w-5xl font-display text-[clamp(2.5rem,6vw,5.25rem)] leading-[1] font-bold tracking-[-0.04em] text-balance"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease }}
            className="mt-8 max-w-2xl text-lg leading-[1.7] text-pretty text-muted md:text-xl"
          >
            {description}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.12, ease }} className="mt-10">
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
