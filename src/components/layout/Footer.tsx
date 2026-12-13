import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Logo, LogoMark } from "@/components/ui/Logo";
import { nav, site } from "@/lib/site";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg">
      <LogoMark
        mono
        className="pointer-events-none absolute -end-64 -bottom-72 hidden size-[30rem] text-heading opacity-[0.03] lg:block"
      />
      <div className="container-x relative grid gap-14 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo locale={locale} />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">{t.meta.description}</p>
          <a
            href={`mailto:${site.email}`}
            className="group mt-10 inline-flex items-center gap-3 font-display text-2xl font-bold tracking-tight text-heading transition-colors hover:text-accent sm:text-3xl"
          >
            {site.email}
            <span className="flex size-10 items-center justify-center rounded-full bg-indigo text-on-indigo transition-transform duration-200 ease-out-ui group-hover:rotate-45 rtl:-scale-x-100 rtl:group-hover:-rotate-45">
              <ArrowUpRight className="size-5" strokeWidth={2.5} aria-hidden />
            </span>
          </a>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
          <FooterCol title={t.footer.studio}>
            <FooterLink href={localePath(locale, "/")}>{t.nav.home}</FooterLink>
            {nav.map((n) => (
              <FooterLink key={n.href} href={localePath(locale, n.href)}>
                {t.nav[n.key]}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title={t.footer.services}>
            {t.services.map((s) => (
              <FooterLink key={s.id} href={`${localePath(locale, "/services")}#${s.id}`}>
                {s.title}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title={t.footer.contact}>
            <li className="flex items-center gap-2 text-sm text-muted">
              <Mail className="size-4 text-accent" aria-hidden /> {site.email}
            </li>
            <li className="flex items-center gap-2 text-sm text-muted">
              <MapPin className="size-4 text-accent" aria-hidden /> {t.common.location}
            </li>
            <li className="flex flex-wrap gap-2 pt-2">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-4 text-sm font-medium text-muted transition-colors hover:border-indigo hover:text-heading"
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
            © {year} {site.legalName}. {t.footer.rights}
          </p>
          <p className="flex items-center gap-2 font-medium text-muted">
            <span className="size-2 animate-pulse-soft rounded-full bg-indigo" aria-hidden />
            {t.footer.taking}
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow">{title}</h2>
      <ul className="mt-4 space-y-0.5 break-words">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="group inline-flex min-h-11 items-center gap-1.5 py-1 text-[15px] text-muted transition-colors hover:text-heading">
        <span className="h-px w-3 origin-left scale-x-0 rtl:origin-right bg-indigo transition-transform duration-200 ease-out-ui group-hover:scale-x-100" aria-hidden />
        {children}
      </Link>
    </li>
  );
}
