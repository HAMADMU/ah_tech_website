import { techStack } from "@/lib/data";

/** Infinite marquee of the technologies we build with (not client logos). */
export function TechMarquee() {
  const items = [...techStack, ...techStack];
  return (
    <section aria-label="Technologies we build with" className="border-y border-line py-8">
      <div className="container-x flex flex-col items-center gap-6 md:flex-row md:gap-10">
        <p className="shrink-0 text-sm text-subtle md:max-w-[11rem]">Built on the modern web stack trusted by industry leaders</p>
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
            {items.map((t, i) => (
              <li key={i} aria-hidden={i >= techStack.length} className="text-lg font-semibold tracking-tight whitespace-nowrap text-white/35">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
