import type { Metadata } from "next";
import { themeScript } from "@/components/theme/ThemeProvider";
import { geistMono, inter, plexArabic, space } from "@/lib/fonts";
import { site } from "@/lib/site";
import "./globals.css";

/**
 * 404 page for any address that doesn't exist. The site has two page frames (English and
 * Arabic), so this one stands on its own and speaks both languages.
 */
export const metadata: Metadata = {
  title: `Page not found | ${site.name}`,
  metadataBase: new URL(site.url),
  robots: { index: false },
};

const btn =
  "inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition-[background-color,transform,translate,scale] duration-150 ease-out-ui active:scale-[0.97]";

export default function GlobalNotFound() {
  return (
    <html
      lang="en-GB"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${space.variable} ${geistMono.variable} ${plexArabic.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        <main className="flex min-h-dvh items-center">
          <div className="container-x text-center">
            <p className="font-mono text-sm text-accent">404</p>
            <h1 className="mt-4 text-5xl font-semibold tracking-tight md:text-7xl">This page took a wrong turn.</h1>
            <p className="mx-auto mt-5 max-w-md text-lg text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href="/" className={`${btn} bg-indigo text-on-indigo hover:bg-indigo-strong`}>
                Back home
              </a>
              <a href="/contact" className={`${btn} border border-line-strong bg-surface text-heading`}>
                Contact us
              </a>
            </div>

            <div lang="ar" dir="rtl" className="mx-auto mt-16 max-w-md border-t border-line pt-10">
              <p className="font-display text-2xl font-semibold leading-[1.4]">هذه الصفحة غير موجودة.</p>
              <p className="mt-3 text-lg leading-[1.8] text-muted">ربما نُقلت الصفحة التي تبحث عنها أو لم تعد موجودة.</p>
              <a href="/ar" className={`${btn} mt-6 bg-indigo text-on-indigo hover:bg-indigo-strong`}>
                العودة إلى الرئيسية
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
