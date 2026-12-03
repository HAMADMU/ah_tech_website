import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Info } from "lucide-react";
import { projects } from "@/lib/data";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { SampleBadge } from "@/components/work/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { CTA } from "@/components/sections/CTA";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} (Sample Project)`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="pt-32 md:pt-40">
        <div className="container-x">
          <Link href="/work" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
            <ArrowLeft className="size-4" aria-hidden /> All work
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <SampleBadge />
            <span className="text-sm text-subtle">
              {project.category} · {project.industry}
            </span>
          </div>
          <h1 className="mt-6 text-[clamp(2.5rem,6.4vw,5.5rem)] leading-[1] font-semibold tracking-[-0.045em]">{project.name}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">{project.summary}</p>
        </div>
        <Reveal className="container-x mt-14">
          <div className="overflow-hidden rounded-3xl border border-line">
            <ProjectVisual project={project} className="aspect-[16/9]" />
          </div>
        </Reveal>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <dl className="grid grid-cols-2 gap-6 lg:grid-cols-1">
              <Meta label="Industry" value={project.industry} />
              <Meta label="Service" value={project.category} />
              <div>
                <dt className="eyebrow">Stack</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            <p className="mt-10 flex items-start gap-2 rounded-2xl border border-dashed border-line-strong p-4 text-sm leading-relaxed text-muted">
              <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              This is a concept project created to demonstrate our approach. It is not a real client engagement.
            </p>
          </aside>

          <div className="space-y-16 lg:col-span-8">
            <Block title="The challenge">{project.challenge}</Block>
            <Block title="Our approach">{project.approach}</Block>
            <div className="grid gap-10 sm:grid-cols-2">
              <List title="Key features" items={project.highlights} />
              <List title="Design goals" items={project.goals} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <Link href={`/work/${next.slug}`} className="group container-x flex items-center justify-between gap-6 py-14 md:py-20">
          <div>
            <p className="eyebrow">Next project</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight transition-colors group-hover:text-accent-soft md:text-5xl">{next.name}</p>
          </div>
          <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-500 group-hover:border-fg group-hover:bg-fg group-hover:text-ink">
            <ArrowRight className="size-5" aria-hidden />
          </span>
        </Link>
      </section>

      <CTA />
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="eyebrow">{label}</dt>
      <dd className="mt-3 text-lg">{value}</dd>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
      <p className="mt-5 text-lg leading-relaxed text-muted">{children}</p>
    </Reveal>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <Reveal>
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <ul className="mt-5 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2.5 text-muted">
            <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
            {i}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
