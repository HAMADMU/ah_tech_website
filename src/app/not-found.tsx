import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80dvh] items-center pt-24">
      <div className="container-x text-center">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight md:text-7xl">This page took a wrong turn.</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-10 flex justify-center gap-3">
          <ButtonLink href="/">Back home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary" arrow={false}>
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
