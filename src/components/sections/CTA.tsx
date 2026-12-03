import { CalendarCheck, Clock, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

type Props = { title?: React.ReactNode; description?: string };

export function CTA({
  title = (
    <>
      Ready to grow your business <Accent>online</Accent>?
    </>
  ),
  description = "Tell us about your project and we'll come back with ideas, a clear plan and a fixed quote. No pressure, no jargon.",
}: Props) {
  return (
    <section className="py-16 md:py-24" aria-labelledby="cta-heading">
      <div className="container-x">
        <Reveal className="noise relative isolate overflow-hidden rounded-[28px] border border-line bg-ink-2 px-6 py-16 text-center sm:px-12 md:py-24">
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_100%,#000,transparent)]" />
            <div className="absolute -bottom-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,106,61,0.35),transparent)] blur-2xl" />
          </div>
          <h2 id="cta-heading" className="mx-auto max-w-3xl text-h2 font-semibold text-balance">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">{description}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact" size="lg" className="w-full sm:w-auto">
              Book a free consultation
            </ButtonLink>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] text-muted transition-colors hover:text-fg sm:w-auto"
            >
              <Mail className="size-4" aria-hidden />
              {site.email}
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-subtle">
            <li className="flex items-center gap-2">
              <CalendarCheck className="size-4" aria-hidden /> Free 30-minute discovery call
            </li>
            <li className="flex items-center gap-2">
              <Clock className="size-4" aria-hidden /> Reply {site.responseTime}
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
