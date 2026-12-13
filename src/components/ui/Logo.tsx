import Link from "next/link";
import { cn } from "@/lib/cn";
import { WORDMARK_PATH, WORDMARK_VIEWBOX } from "./wordmarkPath";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

/**
 * AH Tech dot-grid mark, redrawn as vector from the supplied logo.
 * The four core dots carry the Electric Indigo accent; the rest follow the text colour,
 * so the mark works on both light and dark backgrounds.
 */
const DOTS: Array<[number, number, number, "core" | "ring"]> = [
  // [cx, cy, r, role] on a 200 x 200 grid
  [78, 10.5, 4.7, "ring"], [122, 10.5, 4.7, "ring"],
  [35, 34.5, 9.5, "ring"], [78, 34.5, 9.5, "ring"], [122, 34.5, 9.5, "ring"], [165, 34.5, 9.5, "ring"],
  [11, 77.5, 4.7, "ring"], [35, 77.5, 9.5, "ring"], [76, 76, 16.7, "core"], [124, 76, 16.7, "core"], [165, 77.5, 9.5, "ring"], [189, 77.5, 4.7, "ring"],
  [11, 122.5, 4.7, "ring"], [35, 122.5, 9.5, "ring"], [76, 124, 16.7, "core"], [124, 124, 16.7, "core"], [165, 122.5, 9.5, "ring"], [189, 122.5, 4.7, "ring"],
  [35, 165.5, 9.5, "ring"], [78, 165.5, 9.5, "ring"], [122, 165.5, 9.5, "ring"], [165, 165.5, 9.5, "ring"],
  [78, 189.5, 4.7, "ring"], [122, 189.5, 4.7, "ring"],
];

export function LogoMark({ className, mono = false }: { className?: string; mono?: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className={cn("size-8", className)} aria-hidden>
      {DOTS.map(([cx, cy, r, role], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          className={cn(
            "transition-[fill] duration-200",
            role === "core" && !mono ? "fill-indigo" : "fill-current",
          )}
        />
      ))}
    </svg>
  );
}

/** Stacked "AH / TECH" stencil wordmark. Inherits the text colour, so it works on both themes. */
export function LogoWordmark({ className }: { className?: string }) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} className={cn("h-9 w-auto shrink-0 fill-current text-heading", className)} role="img" aria-label="AH Tech">
      <path d={WORDMARK_PATH} />
    </svg>
  );
}

export function Logo({ locale, className }: { locale: Locale; className?: string }) {
  return (
    <Link
      href={localePath(locale, "/")}
      dir="ltr"
      className={cn("group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-heading", className)}
      aria-label={getDictionary(locale).common.homeLabel}
    >
      <LogoMark className="size-9 transition-transform duration-300 ease-out-ui group-hover:rotate-90" />
      <LogoWordmark className="h-9" />
    </Link>
  );
}
