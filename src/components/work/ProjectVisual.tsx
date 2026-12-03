import type { Project } from "@/lib/data";
import { cn } from "@/lib/cn";

/**
 * Code-drawn website mockups for the sample projects, so the portfolio
 * looks complete without stock imagery. Swap for real screenshots via
 * next/image once you have client work to show.
 */
export function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  const { palette: p } = project;
  return (
    <div
      aria-hidden
      className={cn("relative isolate overflow-hidden", className)}
      style={{ background: `radial-gradient(120% 80% at 50% 0%, ${p.accent}33, transparent 60%), #0e0e11` }}
    >
      <div className="absolute inset-x-[7%] top-[12%] bottom-0 overflow-hidden rounded-t-xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/10 transition-transform duration-700 ease-out-expo group-hover:-translate-y-2">
        <div className="flex items-center gap-1.5 bg-[#1b1b20] px-3 py-2">
          <span className="size-1.5 rounded-full bg-white/20" />
          <span className="size-1.5 rounded-full bg-white/20" />
          <span className="size-1.5 rounded-full bg-white/20" />
        </div>
        <div className="h-full" style={{ background: p.bg, color: p.fg }}>
          {project.layout === "editorial" && <Editorial project={project} />}
          {project.layout === "store" && <Store project={project} />}
          {project.layout === "saas" && <Saas project={project} />}
          {project.layout === "listing" && <Listing project={project} />}
        </div>
      </div>
    </div>
  );
}

function Nav({ project, dark }: { project: Project; dark?: boolean }) {
  const { palette: p } = project;
  return (
    <div className="flex items-center justify-between px-[6%] py-[4%]">
      <span className="text-[clamp(9px,1.3vw,13px)] font-semibold tracking-tight">{project.name}</span>
      <div className="flex items-center gap-[6%]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="hidden h-1 w-6 rounded-full sm:block" style={{ background: p.muted, opacity: 0.5 }} />
        ))}
        <span
          className="rounded-full px-2.5 py-1 text-[clamp(7px,0.9vw,10px)] font-medium whitespace-nowrap"
          style={{ background: dark ? p.accent : p.fg, color: dark ? p.bg : p.bg }}
        >
          {project.layout === "store" ? "Cart (2)" : project.layout === "editorial" ? "Book a table" : "Get started"}
        </span>
      </div>
    </div>
  );
}

function Editorial({ project }: { project: Project }) {
  const { palette: p } = project;
  return (
    <div>
      <Nav project={project} dark />
      <div className="grid grid-cols-[1.1fr_1fr] gap-[5%] px-[6%] pt-[3%]">
        <div>
          <p className="text-[clamp(7px,0.85vw,10px)] tracking-[0.2em] uppercase" style={{ color: p.accent }}>
            Wood-fired · Seasonal
          </p>
          <p className="mt-2 font-serif text-[clamp(22px,3.6vw,46px)] leading-[0.95] tracking-tight">
            Fire, flavour
            <br />
            <em>&amp; friends.</em>
          </p>
          <div className="mt-[8%] space-y-[6px]">
            {["Small plates", "From the fire", "Desserts"].map((m) => (
              <div key={m} className="flex items-center justify-between border-b pb-1 text-[clamp(7px,0.9vw,11px)]" style={{ borderColor: `${p.muted}40`, color: p.muted }}>
                <span>{m}</span>
                <span>→</span>
              </div>
            ))}
          </div>
        </div>
        <div
          className="aspect-[3/4] rounded-lg"
          style={{ background: `radial-gradient(circle at 40% 30%, ${p.accent}, #7a2f18 55%, ${p.surface})` }}
        />
      </div>
    </div>
  );
}

function Store({ project }: { project: Project }) {
  const { palette: p } = project;
  const items = ["#2f6b3b", "#c9b48a", "#3c4a5c"];
  return (
    <div>
      <Nav project={project} />
      <div className="px-[6%]">
        <div className="flex items-end justify-between">
          <p className="text-[clamp(16px,2.6vw,32px)] leading-none font-semibold tracking-tight">Built for the wild.</p>
          <span className="hidden text-[clamp(7px,0.9vw,10px)] sm:block" style={{ color: p.muted }}>
            Shop all →
          </span>
        </div>
        <div className="mt-[4%] flex gap-1.5">
          {["All", "Jackets", "Packs", "Boots"].map((c, i) => (
            <span
              key={c}
              className="rounded-full px-2 py-0.5 text-[clamp(6px,0.8vw,9px)]"
              style={{ background: i === 0 ? p.fg : p.surface, color: i === 0 ? p.bg : p.muted }}
            >
              {c}
            </span>
          ))}
        </div>
        <div className="mt-[4%] grid grid-cols-3 gap-[3%]">
          {items.map((c, i) => (
            <div key={i} className="rounded-lg p-[6%]" style={{ background: p.surface }}>
              <div className="flex aspect-square items-center justify-center rounded-md" style={{ background: p.bg }}>
                <div className="h-3/5 w-2/5 rounded-t-[40%] rounded-b-md" style={{ background: c }} />
              </div>
              <span className="mt-2 block h-1 w-3/4 rounded-full" style={{ background: p.fg, opacity: 0.7 }} />
              <span className="mt-1 block text-[clamp(6px,0.8vw,9px)] font-semibold" style={{ color: p.accent }}>
                £{[189, 145, 220][i]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Saas({ project }: { project: Project }) {
  const { palette: p } = project;
  const bars = [30, 45, 38, 60, 52, 74, 66, 88, 80, 95];
  return (
    <div>
      <Nav project={project} dark />
      <div className="px-[6%] text-center">
        <p className="mx-auto text-[clamp(16px,2.8vw,34px)] leading-[1] font-semibold tracking-tight">
          {project.slug === "kinetic-studio" ? "Move with intent." : "Books that balance themselves."}
        </p>
        <p className="mx-auto mt-2 max-w-[70%] text-[clamp(7px,0.9vw,11px)]" style={{ color: p.muted }}>
          {project.slug === "kinetic-studio" ? "Strength, HIIT & yoga classes. First week free." : "Smart bookkeeping for UK sole traders."}
        </p>
        <div className="mx-auto mt-[5%] w-[86%] rounded-t-lg border p-[3%]" style={{ background: p.surface, borderColor: `${p.muted}30` }}>
          <div className="flex items-center justify-between">
            <span className="h-1.5 w-16 rounded-full" style={{ background: p.muted, opacity: 0.6 }} />
            <span className="rounded px-1.5 py-0.5 text-[clamp(6px,0.75vw,9px)]" style={{ background: `${p.accent}25`, color: p.accent }}>
              {project.slug === "kinetic-studio" ? "Today · 6 classes" : "+12.4% this month"}
            </span>
          </div>
          <div className="mt-[4%] flex h-16 items-end gap-[3%] sm:h-20">
            {bars.map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-sm"
                style={{ height: `${h}%`, background: i === bars.length - 1 ? p.accent : `${p.muted}40` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Listing({ project }: { project: Project }) {
  const { palette: p } = project;
  const isDental = project.slug === "clearview-dental";
  return (
    <div>
      <Nav project={project} />
      <div className="px-[6%]">
        <p className="text-[clamp(16px,2.6vw,32px)] leading-[1] font-semibold tracking-tight">
          {isDental ? "Smile with confidence." : "Find your place by the sea."}
        </p>
        <div className="mt-[4%] flex items-center gap-2 rounded-full border px-3 py-1.5" style={{ background: p.surface, borderColor: `${p.muted}30` }}>
          <span className="size-2 rounded-full" style={{ background: p.accent }} />
          <span className="text-[clamp(6px,0.85vw,10px)]" style={{ color: p.muted }}>
            {isDental ? "Choose a treatment & time…" : "Search by town, postcode or price…"}
          </span>
          <span className="ml-auto rounded-full px-2 py-0.5 text-[clamp(6px,0.8vw,9px)] text-white" style={{ background: p.accent }}>
            {isDental ? "Book" : "Search"}
          </span>
        </div>
        <div className="mt-[4%] grid grid-cols-[1.3fr_1fr] gap-[3%]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg" style={{ background: isDental ? `${p.accent}18` : "#dfe6e2" }}>
            {isDental ? (
              <div className="grid h-full grid-cols-4 gap-1 p-[6%]">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span
                    key={i}
                    className="rounded"
                    style={{ background: [2, 5, 9].includes(i) ? p.accent : p.surface, opacity: [2, 5, 9].includes(i) ? 1 : 0.9 }}
                  />
                ))}
              </div>
            ) : (
              <>
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:14px_14px]" />
                <div className="absolute right-0 bottom-0 h-1/2 w-2/3 rounded-tl-[60%] bg-[#bcd3df]" />
                {[
                  [20, 30],
                  [55, 25],
                  [40, 60],
                ].map(([l, t], i) => (
                  <span key={i} className="absolute size-2.5 rounded-full ring-2 ring-white" style={{ left: `${l}%`, top: `${t}%`, background: p.accent }} />
                ))}
              </>
            )}
          </div>
          <div className="space-y-[6%]">
            {[0, 1].map((i) => (
              <div key={i} className="rounded-md p-[6%]" style={{ background: p.surface }}>
                <div className="aspect-[2/1] rounded" style={{ background: `${p.accent}${i ? "30" : "55"}` }} />
                <span className="mt-1.5 block h-1 w-4/5 rounded-full" style={{ background: p.fg, opacity: 0.6 }} />
                <span className="mt-1 block h-1 w-1/2 rounded-full" style={{ background: p.muted, opacity: 0.5 }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
