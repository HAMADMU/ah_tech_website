import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo, LogoMark } from "@/components/ui/Logo";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg">
      <LogoMark
        mono
        className="pointer-events-none absolute -right-64 -bottom-72 hidden size-[30rem] text-heading opacity-[0.03] lg:block"
      />
      <div className="container-x relative grid gap-14 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">{site.description}</p>
          <a
            href={`mailto:${site.email}`}
            className="group mt-10 inline-flex items-center gap-3 font-display text-2xl font-bold tracking-tight text-heading transition-colors hover:text-accent sm:text-3xl"
          >
            {site.email}
            <span className="flex size-10 items-center justify-center rounded-full bg-green text-green-ink transition-transform duration-500 ease-out-expo group-hover:rotate-45">
              <ArrowUpRight className="size-5" strokeWidth={2.5} aria-hidden />
            </span>
          </a>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
          <FooterCol title="Studio">
            <FooterLink href="/">Home</FooterLink>
            {nav.map((n) => (
              <FooterLink key={n.href} href={n.href}>
                {n.label}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Services">
            {services.map((s) => (
              <FooterLink key={s.id} href={`/services#${s.id}`}>
                {s.title}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Contact">
            <li className="flex items-center gap-2 text-sm text-muted">
              <Mail className="size-4 text-accent" aria-hidden /> {site.email}
            </li>
            <li className="flex items-center gap-2 text-sm text-muted">
              <Phone className="size-4 text-accent" aria-hidden /> {site.phone}
            </li>
            <li className="flex items-center gap-2 text-sm text-muted">
              <MapPin className="size-4 text-accent" aria-hidden /> {site.location}
            </li>
            <li className="flex flex-wrap gap-2 pt-2">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line-strong px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-green hover:text-heading"
                >
                  {s.label}
                </a>
              ))}
            </li>
          </FooterCol>
        </div>
      </div>

      <div className="relative border-t border-line">
        <div className="container-x flex flex-col gap-3 py-7 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p className="flex items-center gap-2 font-medium text-muted">
            <span className="size-2 animate-pulse-soft rounded-full bg-green shadow-[0_0_10px_var(--green)]" aria-hidden />
            Taking on new projects
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow font-mono">{title}</h2>
      <ul className="mt-5 space-y-1.5 break-words">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="group inline-flex min-h-9 items-center gap-1.5 py-1 text-sm text-muted transition-colors hover:text-heading">
        <span className="h-px w-0 bg-green transition-all duration-300 group-hover:w-3" aria-hidden />
        {children}
      </Link>
    </li>
  );
}
