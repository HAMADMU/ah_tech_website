"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/cn";
import { getDictionary, type Locale } from "@/lib/i18n";

export function ThemeToggle({ locale, className }: { locale: Locale; className?: string }) {
  const { theme, toggle } = useTheme();
  const t = getDictionary(locale).theme;
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? t.toLight : t.toDark}
      title={isDark ? t.light : t.dark}
      className={cn(
        "group relative inline-flex size-11 items-center justify-center overflow-hidden rounded-full border border-line-strong bg-surface text-heading transition-[border-color,box-shadow,transform,translate,scale,rotate] duration-150 ease-out-ui hover:border-indigo active:scale-[0.95] hover:shadow-[0_0_0_4px_var(--glow)]",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 18, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
          className="flex"
        >
          {isDark ? (
            <Moon className="size-[19px] transition-colors group-hover:text-accent" strokeWidth={2} aria-hidden />
          ) : (
            <Sun className="size-5 text-[#e8a400] transition-colors group-hover:text-accent" strokeWidth={2.2} aria-hidden />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
