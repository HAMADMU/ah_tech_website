"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Hero illustration: the kind of site we build, shown in a browser and on a phone,
 * with the checks every site passes before launch. Drawn as live HTML, with no
 * invented clients, reviews or results. It enters once on load, then stays still.
 */
export function HeroVisual() {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.25, ease }}
      className="relative mx-auto max-w-[620px] sm:pb-10 lg:pb-0"
    >
      <BrowserWindow />
      <LaunchChecks />
      <PhoneMock />
    </motion.div>
  );
}

function BrowserWindow() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_30px_80px_-40px_rgba(17,24,39,0.35)]">
      {/* Browser bar */}
      <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </div>
        <div className="mx-auto flex h-7 w-full max-w-[15rem] items-center justify-center gap-2 rounded-md bg-bg font-mono text-[11px] text-subtle">
          <span className="size-1.5 rounded-full bg-indigo" />
          yourbusiness.co.uk
        </div>
        <div className="w-10" />
      </div>

      {/* The page: real words, laid out the way we lay out a client's home page */}
      <div className="bg-[#ffffff] px-6 pt-6 pb-7 text-[#111827] sm:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="size-5 rounded-md bg-[#111827]" />
            <span className="text-[13px] font-semibold tracking-tight">Your Business</span>
          </div>
          <div className="hidden gap-4 text-[11px] text-[#4b5563] sm:flex">
            <span>Services</span>
            <span>About</span>
            <span>Contact</span>
          </div>
          <span className="flex h-7 items-center rounded-full bg-[#4f46e5] px-3 text-[10.5px] font-semibold text-white">Get a quote</span>
        </div>

        <p className="mt-9 max-w-[19rem] text-[26px] leading-[1.05] font-semibold tracking-[-0.035em] sm:text-[30px]">
          What you do, said in one clear line
        </p>
        <p className="mt-3 max-w-[22rem] text-[12.5px] leading-relaxed text-[#4b5563]">
          Who it is for, where you work and why customers pick you, before anyone has to scroll.
        </p>
        <div className="mt-5 flex gap-2">
          <span className="flex h-8 items-center rounded-full bg-[#4f46e5] px-4 text-[11px] font-semibold text-white">Get a quote</span>
          <span className="flex h-8 items-center rounded-full border border-[#111827]/20 px-4 text-[11px] font-medium">See services</span>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3">
          {["Services", "About us", "Contact"].map((t) => (
            <div key={t} className="rounded-xl border border-[#e5e7eb] p-3">
              <span className="block size-5 rounded-md bg-[#eef2ff]" />
              <p className="mt-2.5 text-[11px] font-semibold">{t}</p>
              <span className="mt-1.5 block h-1.5 w-full rounded-full bg-[#111827]/10" />
              <span className="mt-1 block h-1.5 w-3/4 rounded-full bg-[#111827]/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const checks = ["Works on every phone", "Page speed tested", "Set up for Google search", "Contact form tested"];

function LaunchChecks() {
  return (
    <div className="absolute -bottom-6 -left-3 hidden w-60 rounded-2xl border border-line-strong bg-surface p-4 shadow-[0_20px_50px_-30px_rgba(17,24,39,0.45)] sm:block lg:-left-10">
      <p className="text-[13px] font-semibold text-heading">Before launch we check</p>
      <ul className="mt-3 space-y-2">
        {checks.map((c, i) => (
          <motion.li
            key={c}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.9 + i * 0.12, ease }}
            className="flex items-center gap-2 text-[12.5px] text-muted"
          >
            <span className="flex size-4 items-center justify-center rounded-full bg-indigo text-on-indigo">
              <Check className="size-2.5" strokeWidth={3.5} />
            </span>
            {c}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function PhoneMock() {
  return (
    <div className="absolute -right-3 -bottom-10 hidden w-[132px] sm:block lg:-right-8">
      <div className="rounded-[24px] border border-line-strong bg-[#111827] p-1.5 shadow-[0_30px_60px_-25px_rgba(17,24,39,0.7)]">
        <div className="overflow-hidden rounded-[19px] bg-[#ffffff] px-3 pt-3 pb-3.5 text-[#111827]">
          <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-[#111827]/20" />
          <div className="flex items-center gap-1.5">
            <span className="size-3 rounded-[3px] bg-[#111827]" />
            <span className="text-[8.5px] font-semibold">Your Business</span>
          </div>
          <p className="mt-3 text-[13px] leading-[1.05] font-semibold tracking-tight">What you do, said in one clear line</p>
          <span className="mt-2 block h-1.5 w-full rounded-full bg-[#111827]/12" />
          <span className="mt-1 block h-1.5 w-3/4 rounded-full bg-[#111827]/12" />
          <span className="mt-3 flex h-6 items-center justify-center rounded-full bg-[#4f46e5] text-[8.5px] font-semibold text-white">
            Get a quote
          </span>
          <div className="mt-2.5 space-y-1.5">
            <span className="block h-7 rounded-md border border-[#e5e7eb]" />
            <span className="block h-7 rounded-md border border-[#e5e7eb]" />
          </div>
        </div>
      </div>
    </div>
  );
}
