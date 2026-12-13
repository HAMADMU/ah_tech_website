import type { Metadata } from "next";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

type Page = "home" | "services" | "about" | "contact";
const paths: Record<Page, string> = { home: "/", services: "/services", about: "/about", contact: "/contact" };

/** Canonical link plus hreflang links, so search engines pair each English page with its Arabic version. */
export function alternatesFor(locale: Locale, page: Page): Metadata["alternates"] {
  const path = paths[page];
  return {
    canonical: localePath(locale, path),
    languages: { "en-GB": localePath("en", path), ar: localePath("ar", path), "x-default": localePath("en", path) },
  };
}

export function pageMetadata(locale: Locale, page: Exclude<Page, "home">): Metadata {
  const t = getDictionary(locale).meta[page];
  return { title: t.title, description: t.description, alternates: alternatesFor(locale, page) };
}

export function rootMetadata(locale: Locale): Metadata {
  const m = getDictionary(locale).meta;
  return {
    metadataBase: new URL(site.url),
    title: { default: m.siteTitle, template: `%s | ${site.name}` },
    description: m.description,
    keywords: m.keywords,
    authors: [{ name: site.name }],
    creator: site.name,
    openGraph: {
      type: "website",
      locale: m.ogLocale,
      alternateLocale: locale === "en" ? ["ar_AR"] : ["en_GB"],
      url: localePath(locale, "/"),
      siteName: site.name,
      title: m.siteTitle,
      description: m.description,
    },
    twitter: { card: "summary_large_image", title: m.siteTitle, description: m.description },
    alternates: alternatesFor(locale, "home"),
    robots: { index: true, follow: true },
  };
}
