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
    work/page.tsx           Portfolio with category filter
    work/[slug]/page.tsx    Sample project detail pages (statically generated)
    about/page.tsx          Story, founders, values
    contact/page.tsx        Contact page
    api/contact/route.ts    Contact form endpoint
    sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg, not-found.tsx
    globals.css             Tailwind + design tokens
  components/
    layout/                 Header (with mobile menu), Footer
    sections/               Hero, HeroVisual, ServicesOverview, FeaturedWork, WhyUs,
                            Process, Testimonials, FAQ, CTA, PageHeader, TechMarquee
    work/                   ProjectCard, ProjectVisual (code-drawn mockups), WorkGrid
    ui/                     Button, Logo, Reveal, SectionHeading, MotionProvider
    ContactForm.tsx
  lib/
    site.ts                 Brand config: name, email, phone, founders, socials
    data.ts                 All copy: services, prices, projects, process, FAQs, testimonials
    contact.ts              Shared validation (browser + server)
    cn.ts
```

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

Business websites, corporate websites, landing pages, website redesigns, custom web development and website
optimisation. Every build is responsive (covered as an included feature and in the FAQ). Edit them in `data.ts`.

## Customising the brand

1. **Name, contact details, founders, socials** → `src/lib/site.ts`.
2. **Colours and typography** → the tokens at the top of `src/app/globals.css`. `:root` is the light theme and
   `[data-theme="dark"]` redefines the same tokens for dark. Brand palette: Black `#050505`, Light Navy `#18243A`,
   Bright Green `#39FF14` (used sparingly for CTAs, hovers, highlights and small accents). Fonts are set in `src/app/layout.tsx`.
3. **Logo** → the dot-grid mark is drawn as vector in `src/components/ui/Logo.tsx` (the four core dots are green, the rest
   follow the text colour, so it works on both themes). Ready-made files are in `public/brand/`:
   `ah-tech-mark-light.svg` / `ah-tech-logo-light.png` for light backgrounds, `ah-tech-mark-dark.svg` /
   `ah-tech-logo-dark.png` for dark backgrounds (transparent PNGs), plus versions on white and navy and an app icon.
4. **Copy, prices, FAQs** → `src/lib/data.ts`.
5. **Social sharing image** → `src/app/opengraph-image.tsx`.
6. **Site URL** → set `NEXT_PUBLIC_SITE_URL` (used for canonical URLs, sitemap and Open Graph).

## Before launch: placeholders to replace

- **Testimonials** (`testimonials` in `data.ts`) are clearly marked placeholders, and the section shows a
  "Placeholder testimonials" label. Replace with real, permissioned client quotes and then remove the label in
  `src/components/sections/Testimonials.tsx`.
- **Portfolio projects** are sample/concept work and are labelled "Sample project" throughout. Swap in real case
  studies as you complete them. To use real screenshots, replace `<ProjectVisual>` with `next/image`.
- **Founder names, bios and photos** (`site.founders`). Photos currently show monogram placeholders in
  `src/app/about/page.tsx`.
- **Phone number, email, location** in `site.ts`.
- **Prices and timelines** in `data.ts` are sensible starting points for the UK market. Adjust to your pricing.

## Connecting the contact form

The form (`src/components/ContactForm.tsx`) validates in the browser, then POSTs JSON to `/api/contact`.
The API route re-validates on the server, rejects spam via a hidden honeypot field, and then:

- **Without configuration**: logs the enquiry to the server console and returns success (handy in development).
- **With Resend** (recommended, free tier available): sends you a formatted email with reply-to set to the visitor.

### Option A: Resend (already wired up)

1. Create an account at resend.com and verify your sending domain.
2. Create an API key.
3. Add environment variables (locally in `.env.local`, and in your host's dashboard):

```bash
RESEND_API_KEY=re_xxxxxxxx
CONTACT_TO_EMAIL=albakriandhamad@gmail.com
CONTACT_FROM_EMAIL="AH Tech Website <website@yourdomain.co.uk>"
```

That's it. No extra packages are needed, because the route calls Resend's REST API with `fetch`.

### Option B: Other providers

Replace the `fetch("https://api.resend.com/emails", ...)` block in `src/app/api/contact/route.ts` with your provider:

- **Postmark / SendGrid / Mailgun**: same pattern, different endpoint and auth header.
- **CRM (HubSpot, Pipedrive)**: POST the enquiry to their contacts/leads API.
- **Slack**: POST a message to an incoming webhook URL for instant notifications.
- **Formspree / Basin (no backend)**: change the form's `fetch` URL in `ContactForm.tsx` to your form endpoint.

For extra protection on a busy site, add rate limiting (for example Upstash Ratelimit) or Cloudflare Turnstile.

## Deployment

Works out of the box on **Vercel** (import the repo, add env vars, deploy). It also runs on any Node host
(`npm run build && npm start`), Netlify, or a Docker container.

## Accessibility & performance notes

- Semantic landmarks, skip-to-content link, visible focus rings, labelled form fields with linked error messages,
  `aria-expanded` / `aria-controls` on the menu and FAQ, `aria-current` on navigation.
- Decorative animations are `aria-hidden`; all motion respects `prefers-reduced-motion`.
- Every page is statically pre-rendered; fonts are self-hosted; icons and animation imports are tree-shaken;
  portfolio visuals are pure CSS, so there are no heavy images.
- Security headers are set in `next.config.ts`.
