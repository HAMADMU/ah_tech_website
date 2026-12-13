import type { ReactNode } from "react";
import type { Viewport } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { ThemeProvider, themeScript } from "@/components/theme/ThemeProvider";
import { dirOf, getDictionary, htmlLang, type Locale } from "@/lib/i18n";
import { geistMono, inter, plexArabic, space } from "@/lib/fonts";
import { site } from "@/lib/site";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
    { media: "(prefers-color-scheme: light)", color: "#faf7f2" },
  ],
};

/** The <html> page frame shared by the English and Arabic sites. */
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getDictionary(locale);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: t.meta.description,
    url: site.url,
    email: site.email,
    areaServed: "GB",
    availableLanguage: ["English", "Arabic"],
    address: { "@type": "PostalAddress", addressLocality: "Manchester", addressCountry: "GB" },
    serviceType: ["Web design", "Website development", "Corporate websites", "Website redesign", "Website optimisation"],
  };

  return (
    <html
      lang={htmlLang[locale]}
      dir={dirOf(locale)}
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${space.variable} ${geistMono.variable} ${plexArabic.variable}`}
    >
      <head>
        {/* Sets the theme before first paint: saved choice, else the OS setting. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[100] focus:rounded-full focus:bg-indigo focus:px-4 focus:py-2 focus:text-sm focus:text-on-indigo"
        >
          {t.common.skipToContent}
        </a>
        <ThemeProvider>
          <MotionProvider>
            <Header locale={locale} />
            <main id="main">{children}</main>
            <Footer locale={locale} />
          </MotionProvider>
        </ThemeProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </body>
    </html>
  );
}
