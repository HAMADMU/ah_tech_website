import { Geist_Mono, IBM_Plex_Sans_Arabic, Inter, Space_Grotesk } from "next/font/google";

export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
export const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap", weight: ["400", "500", "600", "700"] });
export const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

/**
 * Arabic: IBM Plex Sans Arabic. Clean, open letterforms that stay readable at small sizes
 * and hold up in bold headings, close in spirit to Inter and Space Grotesk.
 * Listed after the Latin fonts everywhere, so Latin words keep Inter / Space Grotesk and only
 * Arabic letters use it. Not preloaded: browsers fetch it only on pages that show Arabic text
 * (the Arabic site, plus the one-word "العربية" switch on English pages).
 */
export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  preload: false,
});
