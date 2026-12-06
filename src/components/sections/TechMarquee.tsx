import { Asterisk } from "lucide-react";
import { capabilities } from "@/lib/data";

/** Navy band with a slow ticker of what we do. Acts as a section transition below the hero. */
export function TechMarquee() {
  const items = [...capabilities, ...capabilities];
  return (
    <section aria-label="What we build" className="relative overflow-hidden bg-ink py-7 text-white md:py-9">
      <div aria-hidden className="bg-dots absolute inset-0 opacity-30 [--dot:rgb(255_255_255/0.12)]" />
      <div className="relative [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused] md:gap-14">
          {items.map((t, i) => (
            <li key={i} aria-hidden={i >= capabilities.length} className="flex items-center gap-10 md:gap-14">
              <span className="font-display text-3xl font-bold tracking-[-0.04em] whitespace-nowrap md:text-5xl">{t}</span>
              <Asterisk className="size-8 text-indigo-soft md:size-10" strokeWidth={2.5} aria-hidden />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
