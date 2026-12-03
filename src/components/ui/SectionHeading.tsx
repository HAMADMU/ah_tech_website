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

export function SectionHeading({ eyebrow, title, description, align = "left", className, as: Tag = "h2" }: Props) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className="eyebrow">
        <span className="size-1.5 rounded-full bg-accent" aria-hidden />
        {eyebrow}
      </p>
      <Tag className="mt-5 text-h2 font-semibold text-balance">{title}</Tag>
      {description && (
        <p className={cn("mt-5 text-lg leading-relaxed text-muted text-pretty", align === "center" && "mx-auto max-w-2xl")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}

/** Serif italic accent for headline words. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal tracking-[-0.01em] text-accent-soft italic">{children}</em>;
}
