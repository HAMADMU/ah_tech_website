"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Bell, Smartphone, TrendingUp } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Decorative hero illustration: a browser window "assembling" a client site,
 * with floating cards for performance, enquiries and growth.
 * Purely visual, so it is hidden from assistive technology.
 */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 1], [18, 0]), { stiffness: 120, damping: 30 });
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [0.92, 1]), { stiffness: 120, damping: 30 });

  return (
    <div ref={ref} aria-hidden className="container-x relative mt-16 md:mt-24 [perspective:1600px]">
      <motion.div
        style={{ rotateX, scale }}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.5, ease }}
        className="relative mx-auto max-w-5xl origin-top"
      >
        {/* Glow under the window */}
        <div className="absolute inset-x-[10%] -bottom-10 h-40 rounded-full bg-accent/20 blur-[80px]" />

        <BrowserWindow />

        <PerformanceCard />
        <EnquiryCard />
        <GrowthCard />
        <PhoneMock />
      </motion.div>
    </div>
  );
}

function BrowserWindow() {
  return (
    <div className="ring-gradient relative overflow-hidden rounded-2xl bg-ink-2 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] md:rounded-[20px]">
      {/* Chrome */}
      <div className="flex items-center gap-3 border-b border-line bg-ink-3/80 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto flex h-7 w-full max-w-xs items-center justify-center gap-2 rounded-md bg-white/[0.05] font-mono text-[11px] text-subtle">
          <span className="size-1.5 rounded-full bg-emerald-400/80" />
          yourbusiness.co.uk
        </div>
        <div className="w-10" />
      </div>

      {/* Mini site */}
      <div className="relative bg-[#f7f4ef] p-5 text-[#1a1712] sm:p-8 md:p-10">
        <Stagger delay={0.9} className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="size-5 rounded-md bg-[#1a1712]" />
            <span className="h-2.5 w-16 rounded-full bg-[#1a1712]/80" />
          </div>
          <div className="hidden gap-5 sm:flex">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="h-2 w-10 rounded-full bg-[#1a1712]/25" />
            ))}
          </div>
          <span className="h-7 w-20 rounded-full bg-[#1a1712]" />
        </Stagger>

        <div className="mt-8 grid items-center gap-8 sm:mt-12 sm:grid-cols-[1.1fr_1fr]">
          <div>
            <Stagger delay={1.05}>
              <span className="inline-block rounded-full bg-[#e8743b]/15 px-2.5 py-1 font-mono text-[9px] tracking-widest text-[#b4501f] uppercase sm:text-[10px]">
                Est. 2026 · London
              </span>
            </Stagger>
            <Stagger delay={1.15}>
              <p className="mt-4 text-[26px] leading-[1] font-semibold tracking-[-0.04em] sm:text-[40px] md:text-[48px]">
                Crafted for
                <br />
                <span className="font-serif font-normal italic">your</span> customers.
              </p>
            </Stagger>
            <Stagger delay={1.3} className="mt-5 space-y-2">
              <span className="block h-2 w-full max-w-xs rounded-full bg-[#1a1712]/15" />
              <span className="block h-2 w-4/5 max-w-[16rem] rounded-full bg-[#1a1712]/15" />
            </Stagger>
            <Stagger delay={1.45} className="mt-6 flex gap-2">
              <span className="flex h-9 items-center rounded-full bg-[#e8743b] px-4 text-[11px] font-medium text-white">
                Book a call
              </span>
              <span className="flex h-9 items-center rounded-full border border-[#1a1712]/20 px-4 text-[11px] font-medium">
                Our services
              </span>
            </Stagger>
          </div>

          <Stagger delay={1.2} className="hidden sm:block">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-xl bg-gradient-to-br from-[#e8743b] via-[#d9653a] to-[#7a2f18]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_45%)]" />
              <div className="absolute right-4 bottom-4 left-4 rounded-lg bg-white/90 p-3 backdrop-blur">
                <div className="flex items-center gap-2">
                  <span className="size-6 rounded-full bg-[#1a1712]/80" />
                  <div className="space-y-1">
                    <span className="block h-1.5 w-16 rounded-full bg-[#1a1712]/60" />
                    <span className="block h-1.5 w-10 rounded-full bg-[#1a1712]/25" />
                  </div>
                </div>
              </div>
            </div>
          </Stagger>
        </div>

        <div className="mt-10 hidden grid-cols-3 gap-4 sm:grid">
          {[0, 1, 2].map((i) => (
            <Stagger key={i} delay={1.55 + i * 0.1} className="rounded-xl border border-[#1a1712]/10 bg-white p-4">
              <span className="block size-6 rounded-md bg-[#e8743b]/20" />
              <span className="mt-3 block h-2 w-2/3 rounded-full bg-[#1a1712]/60" />
              <span className="mt-2 block h-1.5 w-full rounded-full bg-[#1a1712]/15" />
              <span className="mt-1.5 block h-1.5 w-4/5 rounded-full bg-[#1a1712]/15" />
            </Stagger>
          ))}
        </div>

        {/* Build cursor */}
        <motion.div
          className="pointer-events-none absolute top-0 left-0 hidden md:block"
          initial={{ x: 120, y: 420, opacity: 0 }}
          animate={{ x: [120, 520, 300, 110], y: [420, 140, 300, 372], opacity: [0, 1, 1, 1] }}
          transition={{ duration: 3.2, delay: 1.4, ease: "easeInOut", times: [0, 0.4, 0.75, 1] }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" className="drop-shadow">
            <path d="M4 2l16 9-7 2-3 7z" fill="#1a1712" stroke="#fff" strokeWidth="1.5" />
          </svg>
          <span className="ml-3 rounded-full bg-[#7c8cff] px-2 py-0.5 text-[10px] font-medium text-white">AH Tech</span>
        </motion.div>
      </div>
    </div>
  );
}

function Stagger({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function Float({ children, className, delay, y = 8 }: { children: React.ReactNode; className: string; delay: number; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      <motion.div animate={{ y: [0, -y, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: delay + 1 }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

const card =
  "rounded-2xl border border-white/10 bg-[#121216]/85 p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl";

function PerformanceCard() {
  const count = useMotionValue(0);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const controls = animate(count, 100, { duration: 2, delay: 2, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [count]);
  const circumference = 2 * Math.PI * 22;

  return (
    <Float className="absolute top-[22%] -left-4 hidden w-56 md:block lg:-left-16" delay={1.9}>
      <div className={card}>
        <p className="font-mono text-[10px] tracking-[0.16em] text-subtle uppercase">Page speed</p>
        <div className="mt-3 flex items-center gap-4">
          <div className="relative size-14">
            <svg viewBox="0 0 52 52" className="size-14 -rotate-90">
              <circle cx="26" cy="26" r="22" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
              <circle
                cx="26"
                cy="26"
                r="22"
                fill="none"
                stroke="#34d399"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - value / 100)}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-emerald-300">{value}</span>
          </div>
          <div className="space-y-1.5 text-xs">
            <Metric label="SEO" />
            <Metric label="Accessible" />
            <Metric label="Mobile-first" />
          </div>
        </div>
      </div>
    </Float>
  );
}

function Metric({ label }: { label: string }) {
  return (
    <p className="flex items-center gap-1.5 text-muted">
      <span className="size-1.5 rounded-full bg-emerald-400" />
      {label}
    </p>
  );
}

function EnquiryCard() {
  return (
    <Float className="absolute top-[8%] -right-4 hidden w-64 md:block lg:-right-14" delay={2.4} y={10}>
      <div className={card}>
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
            <Bell className="size-4" />
          </span>
          <div>
            <p className="text-sm font-medium text-fg">New enquiry received</p>
            <p className="mt-0.5 text-xs text-subtle">Contact form · just now</p>
          </div>
        </div>
        <div className="mt-3 rounded-lg bg-white/[0.04] p-2.5 text-xs leading-relaxed text-muted">
          &ldquo;Love the new site. Can we book a consultation for next week?&rdquo;
        </div>
      </div>
    </Float>
  );
}

function GrowthCard() {
  const bars = [28, 36, 32, 48, 44, 62, 70, 88];
  return (
    <Float className="absolute -bottom-8 left-[6%] hidden w-60 md:block" delay={2.7} y={6}>
      <div className={card}>
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Enquiries</p>
          <span className="flex items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[11px] text-emerald-300">
            <TrendingUp className="size-3" /> Trending up
          </span>
        </div>
        <div className="mt-4 flex h-14 items-end gap-1.5">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              className={i === bars.length - 1 ? "flex-1 rounded-sm bg-accent" : "flex-1 rounded-sm bg-white/15"}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.9, delay: 2.9 + i * 0.06, ease }}
            />
          ))}
        </div>
      </div>
    </Float>
  );
}

function PhoneMock() {
  return (
    <Float className="absolute -right-2 -bottom-14 hidden w-36 lg:block xl:-right-10" delay={2.2} y={12}>
      <div className="rounded-[26px] border border-white/15 bg-[#0c0c0f] p-1.5 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)]">
        <div className="overflow-hidden rounded-[20px] bg-[#f7f4ef] p-3 text-[#1a1712]">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#1a1712]/20" />
          <p className="text-[15px] leading-none font-semibold tracking-tight">
            Crafted for <span className="font-serif font-normal italic">you</span>.
          </p>
          <span className="mt-2 block h-1.5 w-full rounded-full bg-[#1a1712]/15" />
          <span className="mt-1 block h-1.5 w-3/4 rounded-full bg-[#1a1712]/15" />
          <div className="mt-3 aspect-square rounded-lg bg-gradient-to-br from-[#e8743b] to-[#7a2f18]" />
          <span className="mt-3 flex h-6 items-center justify-center rounded-full bg-[#e8743b] text-[8px] font-medium text-white">
            Book a call
          </span>
        </div>
      </div>
      <p className="mt-2 flex items-center justify-center gap-1 text-[11px] text-subtle">
        <Smartphone className="size-3" /> Responsive
      </p>
    </Float>
  );
}
