import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,color,box-shadow,transform,translate,scale,rotate,border-color] duration-150 ease-out-ui active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-indigo text-on-indigo hover:bg-indigo-strong hover:-translate-y-0.5",
  secondary: "border border-line-strong bg-surface text-heading hover:border-heading hover:text-heading hover:-translate-y-0.5",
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
            "flex items-center justify-center rounded-full transition-transform duration-200 ease-out-ui group-hover/btn:rotate-45 rtl:-scale-x-100 rtl:group-hover/btn:-rotate-45",
            variant === "primary" ? "size-6 bg-on-indigo text-indigo" : "size-6 bg-ink text-on-indigo",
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
