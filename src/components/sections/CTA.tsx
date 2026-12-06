import { CalendarCheck, Clock, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { LogoMark } from "@/components/ui/Logo";
import { site } from "@/lib/site";

type Props = { title?: React.ReactNode; description?: string };

/** Closing call to action: a navy panel in both themes, so it always stands out. */
export function CTA({
  title = (
    <>
      Ready to grow your business <span className="text-indigo-soft">online?</span>
    </>
  ),
  description = "Tell us about your project and we'll come back with ideas and a clear plan, then talk costs through on a call. No pressure, no jargon.",
}: Props) {
  return (
    <section className="py-16 md:py-24" aria-labelledby="cta-heading">
      <div className="container-x">
        <Reveal className="relative isolate overflow-hidden rounded-[32px] bg-ink px-6 py-20 text-white sm:px-14 md:py-28">
          <div aria-hidden className="bg-dots absolute inset-0 -z-10 opacity-70 [--dot:rgb(255_255_255/0.1)] [mask-image:radial-gradient(ellipse_70%_80%_at_100%_100%,#000,transparent)]" />
          <div aria-hidden className="absolute -right-32 -bottom-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(79_70_229/0.35),transparent)] blur-2xl" />
          <LogoMark className="pointer-events-none absolute top-1/2 right-[6%] -z-10 hidden size-72 -translate-y-1/2 text-white/[0.08] lg:block" />
          <div className="max-w-3xl">
            <h2 id="cta-heading" className="font-display text-h2 font-bold text-balance text-white">
              {title}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-[1.7] text-white/70">{description}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/contact" size="lg" className="w-full sm:w-auto">
                Book a free consultation
              </ButtonLink>
              <span className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-white/15 px-6 text-[15px] font-medium text-white/85">
                <Mail className="size-[18px] text-indigo-soft" strokeWidth={2.25} aria-hidden />
                {site.email}
              </span>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-white/70">
              <li className="flex items-center gap-2">
                <CalendarCheck className="size-[18px] text-indigo-soft" strokeWidth={2.25} aria-hidden /> Free 30-minute discovery call
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-[18px] text-indigo-soft" strokeWidth={2.25} aria-hidden /> Reply {site.responseTime}
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
