# AH Tech: Agency Website

A premium, conversion-focused marketing site for a founder-led web design and development studio.
Built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint       # type-check
```

Requires Node.js 20.9 or newer.

## Technology choices

| Choice | Why |
| --- | --- |
| **Next.js 16 (App Router)** | Static pre-rendering for every page (fast, cheap to host, great SEO), built-in metadata, sitemap, robots and Open Graph image generation, plus an API route for the contact form. |
| **React 19 + TypeScript** | Typed, reusable components; content is typed so mistakes are caught at build time. |
| **Tailwind CSS v4** | Design tokens live in one place (`src/app/globals.css` → `@theme`). No runtime CSS-in-JS cost. |
| **Framer Motion** | Scroll reveals, the animated hero, layout animations (nav pill, portfolio filter) and accordions. Respects the visitor's "reduce motion" setting via `MotionConfig`. |
| **Lucide** | Consistent, tree-shaken icons. |
| **next/font** | Inter (body), Space Grotesk (headlines), Geist Mono (labels) are self-hosted (the logo wordmark is an SVG traced from the brand artwork) at build time, so there are no layout shifts or third-party font requests. |

No other runtime dependencies: class merging, validation and email sending are done with small local helpers.

## Project structure

```
src/
  app/
    layout.tsx              Root layout, fonts, global metadata, JSON-LD, skip link
    page.tsx                Homepage
    services/page.tsx       Services (anchor sections per service)
    about/page.tsx          Story, founders, values
    contact/page.tsx        Contact page
    api/contact/route.ts    Contact form endpoint
    sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg, not-found.tsx
    globals.css             Tailwind + design tokens
  components/
    layout/                 Header (with mobile menu), Footer
    sections/               Hero, HeroVisual, ServicesOverview, WhyUs,
                            Process, FAQ, CTA, PageHeader, TechMarquee
    ui/                     Button, Logo, Reveal, SectionHeading, MotionProvider
    ContactForm.tsx
  lib/
    site.ts                 Brand config: name, email, phone, founders, socials
    data.ts                 All copy: services, process, FAQs
    contact.ts              Shared validation (browser + server)
    cn.ts
```

## English and Arabic

The site has two languages. English stays at the usual addresses (`/`, `/services`, `/about`, `/contact`) and Arabic lives under `/ar` (`/ar`, `/ar/services`, ...), laid out right to left. The button in the header switches to the same page in the other language.

- All the words on the site are in `src/lib/i18n/en.ts` (English) and `src/lib/i18n/ar.ts` (Arabic). Both files have the same shape, and the build fails if a line is missing from one of them.
- Pages: `src/app/(en)/...` and `src/app/ar/...` are thin wrappers around the shared page layouts in `src/components/pages/`.
- Arabic font: IBM Plex Sans Arabic. Latin words on Arabic pages (AH Tech, email, Google) keep Inter and Space Grotesk.
- Contact form enquiries say which language the visitor used ("Site language" in the email), so you know to reply in Arabic.
- Unknown addresses show a bilingual 404 page (`src/app/global-not-found.tsx`).

## Dark and light mode

- The theme is set by `data-theme="light" | "dark"` on `<html>`. A tiny inline script in `layout.tsx` applies it before
  the first paint, so there is no flash.
- The theme follows the sun: light from sunrise to sunset, dark otherwise. Sunrise and sunset are calculated in the
  browser for Manchester (`LAT`/`LNG` in `ThemeProvider.tsx`), with no location prompt, and the site switches live if
  the page is open at that moment.
- The sun/moon toggle in the header still works. A manual choice is saved in `localStorage` (`ah-theme`) until the
  next sunrise or sunset, then the site goes back to following the sun.
- Logic lives in `src/components/theme/` (`ThemeProvider`, `ThemeToggle`). Both themes are designed separately:
  dark uses near-black with navy sections, light uses white with light-grey sections.

## Services

Business websites, corporate websites, website redesigns and website
optimisation. Every build is responsive (covered as an included feature and in the FAQ). Edit them in `data.ts`.

## Customising the brand

1. **Name, contact details, founders, socials** → `src/lib/site.ts`.
2. **Colours and typography** → the tokens at the top of `src/app/globals.css`. `:root` is the light theme and
   `[data-theme="dark"]` redefines the same tokens for dark. Colour system is 60-30-10: Warm Cream `#FAF7F2` (base, cards `#FFFFFF`
   with `1px #E5E7EB` borders), Carbon Ink `#111827` (text, dividers, dark banners; slate `#4B5563` for metadata) and
   Electric Indigo `#4F46E5` (CTAs, active nav, badges, key highlights; hover `#4338CA`). Fonts are set in `src/app/layout.tsx`.
3. **Logo** → the dot-grid mark is drawn as vector in `src/components/ui/Logo.tsx` (the four core dots are green, the rest
   follow the text colour, so it works on both themes). Ready-made files are in `public/brand/`:
   `ah-tech-mark-light.svg` / `ah-tech-logo-light.png` for light backgrounds, `ah-tech-mark-dark.svg` /
   `ah-tech-logo-dark.png` for dark backgrounds (transparent PNGs), plus versions on white and navy and an app icon.
4. **Copy, FAQs** → `src/lib/data.ts`.
5. **Social sharing image** → `src/app/opengraph-image.tsx`.
6. **Site URL** → set `NEXT_PUBLIC_SITE_URL` (used for canonical URLs, sitemap and Open Graph).

## Before launch: placeholders to replace

- **Founder photos** (`site.founders`; names and bios are real). Photos currently show monogram placeholders in
  `src/app/about/page.tsx`.
- **Phone number, email, location** in `site.ts`.

## Going live

The site is set up for **Vercel** (free Hobby plan) with **Resend** (free plan, 3,000 emails a month) for the contact form.

### 1. Hosting on Vercel

1. Sign in at vercel.com with the GitHub account that owns this repo.
2. **Add New → Project**, pick `ah_tech_website`, keep the detected Next.js settings, and add the
   environment variables below before pressing **Deploy**.
3. Every push to `main` redeploys automatically. Pull requests get their own preview link.

### 2. Contact form email (Resend)

The form (`src/components/ContactForm.tsx`) validates in the browser, then POSTs JSON to `/api/contact`.
The API route re-validates on the server, drops bots via a hidden honeypot field, limits bursts
(5 per visitor per 10 minutes), and emails the enquiry through Resend with reply-to set to the visitor.

| Variable | Needed | Value |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, in production | API key from resend.com → API Keys (starts `re_`) |
| `CONTACT_TO_EMAIL` | No | Inbox for enquiries. Defaults to `site.email` (albakriandhamad@gmail.com) |
| `CONTACT_FROM_EMAIL` | No, until a domain is verified | e.g. `AH Tech Website <website@yourdomain.co.uk>`. Defaults to Resend's test sender |
| `NEXT_PUBLIC_SITE_URL` | No | Public address, e.g. `https://www.yourdomain.co.uk`. On Vercel it defaults to the live address |

**Before you own a domain:** create the Resend account with **albakriandhamad@gmail.com**. Resend's
test sender (`onboarding@resend.dev`) only delivers to the email the account was created with, so
enquiries reach that inbox with no domain needed.

**After buying a domain:** in Resend → Domains, add it and copy the DNS records it shows into your
domain's DNS (Vercel → Domains if the domain is managed there). Once verified, set `CONTACT_FROM_EMAIL`
to an address on that domain and redeploy. This also lets you send to any inbox.

If `RESEND_API_KEY` is missing in production the form shows an error with the email address instead of
pretending it sent. Locally (`npm run dev`) it logs the enquiry to the terminal.

To use another provider (Postmark, SendGrid, Slack webhook, a CRM), replace the `fetch("https://api.resend.com/emails", ...)`
block in `src/app/api/contact/route.ts`.

### 3. Custom domain

1. Buy the domain (a `.co.uk` costs about £5 to £12 a year), either inside Vercel (Domains → Buy) or at a registrar.
2. Vercel → your project → **Settings → Domains → Add**, enter `www.yourdomain.co.uk` and let it add the bare domain as a redirect.
3. If bought elsewhere, copy the DNS records Vercel shows into the registrar's DNS settings
   (usually an `A` record `76.76.21.21` for the bare domain and a `CNAME` `cname.vercel-dns.com` for `www`;
   always use the exact values Vercel displays). HTTPS is set up automatically.
4. Set `NEXT_PUBLIC_SITE_URL` to the new address and redeploy.

It also runs on any Node host (`npm run build && npm start`), Netlify, or a Docker container.

## Accessibility & performance notes

- Semantic landmarks, skip-to-content link, visible focus rings, labelled form fields with linked error messages,
  `aria-expanded` / `aria-controls` on the menu and FAQ, `aria-current` on navigation.
- Decorative animations are `aria-hidden`; all motion respects `prefers-reduced-motion`.
- Every page is statically pre-rendered; fonts are self-hosted; icons and animation imports are tree-shaken;
  portfolio visuals are pure CSS, so there are no heavy images.
- Security headers are set in `next.config.ts`.


No portfolio, testimonials or prices are shown yet: costs are discussed with each client on a call. Add a portfolio back once there is real client work.
