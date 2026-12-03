import { projects } from "@/lib/data";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/work/ProjectCard";

export function FeaturedWork() {
  const [first, second, third] = projects;
  return (
    <section className="py-24 md:py-36" aria-labelledby="work-heading">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <span id="work-heading">
                Design that <Accent>performs</Accent>.
              </span>
            }
            description="A look at the kind of work we create. These are concept projects built to showcase our approach, craft and range."
          />
          <Reveal delay={0.1}>
            <ButtonLink href="/work" variant="secondary">
              View all projects
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2">
          <Reveal className="md:col-span-2">
            <ProjectCard project={first} size="lg" priority />
          </Reveal>
          <Reveal>
            <ProjectCard project={second} />
          </Reveal>
          <Reveal delay={0.1} className="md:mt-24">
            <ProjectCard project={third} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
