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
| **next/font** | Geist, Geist Mono and Instrument Serif are self-hosted at build time, so there are no layout shifts or third-party font requests. |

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

## Customising the brand

1. **Name, contact details, founders, socials** → `src/lib/site.ts`.
2. **Colours and typography** → the `@theme` block in `src/app/globals.css` (`--color-accent` is the brand orange).
   Fonts are set in `src/app/layout.tsx`.
3. **Logo** → replace `LogoMark` in `src/components/ui/Logo.tsx` and `src/app/icon.svg` with your SVG.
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
CONTACT_TO_EMAIL=hello@yourdomain.co.uk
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
