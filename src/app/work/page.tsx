import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Accent } from "@/components/ui/SectionHeading";
import { WorkGrid } from "@/components/work/WorkGrid";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Work",
  description: "Sample website, e-commerce and web app projects showcasing AH Tech's design and development approach.",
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
        <p className="flex max-w-2xl items-start gap-2.5 rounded-2xl border border-dashed border-line-strong bg-white/[0.02] p-4 text-sm leading-relaxed text-muted">
          <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
          <span>
            <strong className="font-medium text-fg">Transparency note:</strong> the projects below are sample work created to
            demonstrate our capabilities. They are not real client engagements. Real case studies will appear here as we
            complete them.
          </span>
        </p>
      </PageHeader>

      <section className="container-x pb-24 md:pb-32" aria-label="Projects">
        <WorkGrid />
      </section>

      <CTA title={<>Your business could be <Accent>next</Accent>.</>} />
    </>
  );
}
