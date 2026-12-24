import type { CSSProperties, ReactNode } from "react";

const fields = {
  mint: "bg-brand-light",
  plain: "bg-canvas-2",
  sun: "bg-late-bg",
  rose: "bg-unpaid-bg",
} as const;

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Opening of every inner page. The intro is CSS only, so it never waits for scripts.
 * `visual` sits beside the text; without it the text gets the full width.
 */
export function PageHero({
  title,
  lead,
  actions,
  visual,
  field = "mint",
}: {
  title: ReactNode;
  lead: ReactNode;
  actions?: ReactNode;
  visual?: ReactNode;
  field?: keyof typeof fields;
}) {
  return (
    <section className={`relative isolate overflow-clip pt-28 sm:pt-32 ${visual ? "pb-16 sm:pb-24" : "pb-14 sm:pb-20"} ${fields[field]}`}>
      <div className="bg-road absolute inset-0 -z-10" aria-hidden="true" />
      <div className={`mx-auto max-w-6xl px-5 ${visual ? "grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16" : ""}`}>
        <div className={visual ? "" : "max-w-4xl"}>
          <h1 className="hero-rise font-display text-[2.6rem] leading-[1.06] text-balance sm:text-6xl">{title}</h1>
          <div className="hero-rise mt-6 max-w-xl text-[17px] leading-relaxed text-ink/75 text-pretty sm:text-lg" style={delay(90)}>
            {lead}
          </div>
          {actions && (
            <div className="hero-rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={delay(180)}>
              {actions}
            </div>
          )}
        </div>
        {visual && (
          <div className="hero-device flex justify-center" style={delay(140)}>
            {visual}
          </div>
        )}
      </div>
    </section>
  );
}
