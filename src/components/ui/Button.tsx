import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,color,box-shadow,transform,border-color] duration-300 ease-out-expo active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-green text-green-ink shadow-[0_0_0_0_rgba(57,255,20,0)] hover:shadow-[0_0_0_5px_var(--glow),0_14px_40px_-10px_rgba(57,255,20,0.7)] hover:-translate-y-0.5",
  secondary: "border border-line-strong bg-surface text-heading hover:border-green hover:text-heading hover:-translate-y-0.5",
  ghost: "text-heading hover:text-accent",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-[15px]",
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
        <span
          className={cn(
            "flex items-center justify-center rounded-full transition-transform duration-300 ease-out-expo group-hover/btn:rotate-45",
            variant === "primary" ? "size-6 bg-green-ink text-green" : "size-6 bg-navy text-green",
          )}
          aria-hidden
        >
          <ArrowUpRight className="size-3.5" strokeWidth={2.5} />
        </span>
      )}
    </Link>
  );
}

export const buttonClasses = (variant: Variant = "primary", size: Size = "md") => cn(base, variants[variant], sizes[size]);
