import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

/** Monogram logo. Replace the mark with your own SVG when your branding is ready. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-7", className)} aria-hidden>
      <rect width="32" height="32" rx="9" fill="#f4f4f5" />
      <g fill="none" stroke="#08080a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7.5 23 12 9l4.5 14" />
        <path d="M9.4 18h5.2" />
        <path d="M20 9v14M25 9v14" />
      </g>
      <path d="M20 16h5" stroke="#ff6a3d" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label={`${site.name} home`}>
      <LogoMark className="transition-transform duration-500 ease-out-expo group-hover:rotate-[-8deg]" />
      <span className="text-[17px] font-semibold tracking-[-0.02em]">{site.name}</span>
    </Link>
  );
}
