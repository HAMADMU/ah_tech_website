import { CircleCheck, Compass, PenTool, CodeXml, Rocket } from "lucide-react";

const stepIcons = [Compass, PenTool, CodeXml, Rocket];
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { getDictionary, type Locale } from "@/lib/i18n";

export function Process({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).process;
  return (
    <section className="py-28 md:py-40" aria-labelledby="process-heading">
      <div className="container-x">
        <SectionHeading
          title={
            <span id="process-heading">
              {t.titleStart}
              <Accent>{t.titleAccent}</Accent>
              {t.titleEnd}
            </span>
          }
          description={t.description}
        />

        <ol className="relative mt-16 grid gap-12 md:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* Progress rail */}
          <div aria-hidden className="absolute start-[27px] top-0 bottom-0 w-[2px] bg-line lg:start-0 lg:end-0 lg:top-[27px] lg:bottom-auto lg:h-[2px] lg:w-full">
          </div>

          {t.steps.map((step, i) => {
            const StepIcon = stepIcons[i];
            return (
            <Reveal as="li" key={step.title} delay={i * 0.1} className="group relative ps-20 lg:ps-0 lg:pt-24">
              <span className="icon-tile absolute start-0 top-0 size-14 rounded-full">
                <StepIcon className="size-6" strokeWidth={2} aria-hidden />
              </span>
              <p className="text-sm font-semibold text-subtle">{t.step} {i + 1} · <span className="text-accent">{step.duration}</span></p>
              <h3 className="mt-3 text-[28px] font-bold tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{step.description}</p>
              <ul className="mt-5 space-y-2">
                {step.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5 text-sm font-medium text-heading">
                    <CircleCheck className="size-[18px] text-accent" strokeWidth={2.25} aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
