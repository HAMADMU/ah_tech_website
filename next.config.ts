import type { NextConfig } from "next";

// On Vercel, fall back to the project's live address (custom domain once added,
// otherwise the free .vercel.app one) so SEO links work before NEXT_PUBLIC_SITE_URL is set.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "");

const nextConfig: NextConfig = {
  ...(siteUrl ? { env: { NEXT_PUBLIC_SITE_URL: siteUrl } } : {}),
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // Two page frames (English and right-to-left Arabic) means no single root layout,
    // so unknown addresses get their own bilingual 404 page (src/app/global-not-found.tsx).
    globalNotFound: true,
    // Tree-shake icon and animation imports for smaller bundles.
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
