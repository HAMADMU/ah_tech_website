import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLElement> & { delay?: number; y?: number; as?: "div" | "li" };

/**
 * Plain wrapper. Content used to fade in on scroll; the taste-skill review
 * (2026-12-08) dropped scroll fades so every section reads at once.
 * Props kept so existing call sites still compile.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Reveal({ children, delay, y, as = "div", ...rest }: Props) {
  const Comp = as;
  return <Comp {...rest}>{children}</Comp>;
}
