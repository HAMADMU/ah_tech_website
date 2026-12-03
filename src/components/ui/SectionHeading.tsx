import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
};

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow", className)}>
      <span className="relative flex size-2" aria-hidden>
        <span className="absolute inset-0 rounded-full bg-green opacity-60 blur-[3px]" />
        <span className="relative size-2 rounded-full bg-green" />
      </span>
      {children}
    </p>
  );
}

export function SectionHeading({ eyebrow, title, description, align = "left", className, as: Tag = "h2" }: Props) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Eyebrow className={align === "center" ? "justify-center" : undefined}>{eyebrow}</Eyebrow>
      <Tag className="mt-6 text-h2 font-bold text-balance">{title}</Tag>
      {description && (
        <p className={cn("mt-6 text-lg leading-[1.7] text-muted text-pretty", align === "center" && "mx-auto max-w-2xl")}>{description}</p>
      )}
    </Reveal>
  );
}

/** Highlighted headline word (green in dark mode, green marker in light mode). */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="accent-word">{children}</span>;
}
