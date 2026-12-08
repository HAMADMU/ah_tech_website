"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "border-b transition-[background-color,border-color,backdrop-filter] duration-200",
          scrolled || open ? "border-line bg-bg/80 backdrop-blur-xl backdrop-saturate-150" : "border-transparent",
        )}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4 md:h-20">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="isolate flex items-center gap-1 rounded-full border border-line bg-surface p-1.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative block rounded-full px-4 py-2 text-[14px] font-medium transition-colors",
                      isActive(item.href) ? "text-white" : "text-muted hover:text-heading",
                    )}
                  >
                    {isActive(item.href) && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-indigo"
                        transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
                      />
                    )}
                    {item.label}
                    {isActive(item.href) && <span className="ml-1.5 inline-block size-1.5 rounded-full bg-on-indigo align-middle" aria-hidden />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <ButtonLink href="/contact" className="max-sm:hidden">
              Book a free call
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-surface text-heading transition-transform duration-150 ease-out-ui active:scale-[0.95] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="size-5" strokeWidth={2.25} /> : <Menu className="size-5" strokeWidth={2.25} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)", transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] } }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)", transition: { duration: 0.2, ease: [0.23, 1, 0.32, 1] } }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto bg-bg md:top-20 lg:hidden"
          >
            <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,transparent,#000)]" />
            <nav aria-label="Mobile" className="container-x relative flex h-full flex-col pt-6 pb-10">
              <ul>
                {[{ label: "Home", href: "/" }, ...nav].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="group flex items-center justify-between border-b border-line py-5 font-display text-4xl font-bold tracking-tight text-heading"
                    >
                      <span className="flex items-center gap-3">
                        {item.label}
                      </span>
                      <span className="flex size-10 items-center justify-center rounded-full bg-indigo-tint text-accent transition-transform duration-200 ease-out-ui group-hover:rotate-45">
                        <ArrowUpRight className="size-5" strokeWidth={2.25} aria-hidden />
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto space-y-4 pt-10">
                <ButtonLink href="/contact" size="lg" className="w-full">
                  Book a free call
                </ButtonLink>
                <p className="flex items-center justify-center gap-2 text-sm text-muted">
                  <Mail className="size-4 text-accent" aria-hidden /> {site.email}
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
