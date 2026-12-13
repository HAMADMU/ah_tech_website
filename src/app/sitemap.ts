import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  // Every page in English and Arabic, each listing its other-language version.
  return ["", "/services", "/about", "/contact"].flatMap((r) => {
    const languages = { "en-GB": `${site.url}${r || "/"}`, ar: `${site.url}/ar${r}` };
    return [`${site.url}${r}`, `${site.url}/ar${r}`].map((url) => ({
      url,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: r === "" ? 1 : 0.8,
      alternates: { languages },
    }));
  });
}
