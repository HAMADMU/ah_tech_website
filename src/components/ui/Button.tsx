import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-fg text-ink shadow-[0_1px_0_0_rgba(255,255,255,0.4)_inset,0_8px_30px_-8px_rgba(255,255,255,0.35)] hover:bg-white hover:shadow-[0_1px_0_0_rgba(255,255,255,0.4)_inset,0_12px_40px_-8px_rgba(255,106,61,0.55)]",
  secondary:
    "bg-white/[0.04] text-fg ring-1 ring-inset ring-line-strong backdrop-blur hover:bg-white/[0.08]",
  ghost: "text-fg hover:text-white",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

export function ButtonLink({ href, children, variant = "primary", size = "md", arrow = true, className, ...rest }: Props) {
  return (
    <Link href={href} className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </Link>
  );
}

export const buttonClasses = (variant: Variant = "primary", size: Size = "md") => cn(base, variants[variant], sizes[size]);
