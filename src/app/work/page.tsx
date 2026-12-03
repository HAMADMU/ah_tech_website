import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Accent } from "@/components/ui/SectionHeading";
import { WorkGrid } from "@/components/work/WorkGrid";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Work",
  description: "Sample business, corporate and custom web projects showcasing AH Tech's design and development approach.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title={
          <>
            Work that makes businesses <Accent>look their best</Accent>.
          </>
        }
        description="A selection of concept projects that show how we think: clear messaging, considered design and fast, reliable engineering, tailored to each industry."
      >
        <p className="flex max-w-2xl items-start gap-2.5 rounded-2xl border border-dashed border-line-strong bg-surface p-5 text-sm leading-relaxed text-muted">
          <Info className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={2.25} aria-hidden />
          <span>
            <strong className="font-semibold text-heading">Transparency note:</strong> the projects below are sample work created to
            demonstrate our capabilities. They are not real client engagements. Real case studies will appear here as we
            complete them.
          </span>
        </p>
      </PageHeader>

      <section className="container-x pb-28 md:pb-40" aria-label="Projects">
        <WorkGrid />
      </section>

      <CTA title={<>Your business could be <span className="text-green">next</span>.</>} />
    </>
  );
}
