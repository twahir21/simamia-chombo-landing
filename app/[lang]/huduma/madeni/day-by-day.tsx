"use client";

import { useRef } from "react";
import { useT } from "../../../_i18n/client";
import { financials } from "../../../_components/demo/state";
import { gsap, sceneTimeline, useGsap } from "../../../_components/scene";
import { STATUS, StatusBadge, type Status } from "../../../_components/ui";

/** Baraka pays 10,000 a day and stopped after day 43. Days 43 to 51, worked out with the app's own rules. */
const DAYS = Array.from({ length: 9 }, (_, i) => {
  const elapsed = 43 + i;
  return { elapsed, ...financials({ total: 2_400_000, installment: 10_000, freq: "daily", elapsed, paid: 430_000 }) };
});
const LAST = DAYS.at(-1)!;
const STATUSES: Status[] = ["ok", "late", "risk"];

function build({ q, root }: Parameters<Parameters<typeof useGsap>[1]>[0]) {
  const text = (name: string) => q(`[data-out="${name}"]`)[0];
  const cells = q("[data-missed]");
  const badges = q("[data-badge]");
  const glow = q("[data-heat]");
  const clock = { i: 0 };
  let shown = -1;
  const show = () => {
    const i = Math.round(clock.i);
    if (i === shown) return;
    shown = i;
    const d = DAYS[i];
    text("day").textContent = String(d.elapsed);
    text("due").textContent = d.due.toLocaleString("en-US");
    text("late").textContent = d.overdue.toLocaleString("en-US");
    text("missed").textContent = String(d.missed);
    cells.forEach((c, n) => c.toggleAttribute("data-on", n < d.missed));
    badges.forEach((b, n) => gsap.set(b, { autoAlpha: STATUSES[n] === d.status ? 1 : 0 }));
  };
  show();
  sceneTimeline(root)
    .to(clock, { i: DAYS.length - 1, duration: 1, onUpdate: show }, 0)
    .fromTo(glow, { opacity: 0 }, { opacity: 1, duration: 1 }, 0)
    .to({}, { duration: 0.15 });
}

export function DayByDay() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, build);
  return (
    <section ref={ref} aria-labelledby="siku-kwa-siku" className="scene bg-night text-white [--scene:360svh]">
      <div className="scene-stage flex items-center">
        <div data-heat className="absolute inset-0 bg-[linear-gradient(160deg,transparent_30%,rgb(180_35_24/0.6))]" aria-hidden="true" />
        <div className="relative mx-auto grid grid-cols-1 w-full max-w-6xl gap-8 short:gap-4 px-5 pt-16 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20 lg:pt-0">
          <div>
            <h2 id="siku-kwa-siku" className="font-display text-[1.9rem] leading-[1.1] text-balance sm:text-5xl">{t("Baraka ameacha kulipa. Mfumo unahesabu kila siku.")}</h2>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-white/80 sm:text-lg">{t("Anatakiwa kulipa TSh 10,000 kwa siku. Endelea kushuka uone siku zikipita.")}</p>
          </div>
          <div>
            <div className="flex items-end justify-between gap-4">
              <p className="font-display text-6xl short:max-sm:text-5xl leading-none tabular-nums sm:text-8xl"><span className="mr-3 text-2xl sm:text-4xl">{t("Siku")}</span><span data-out="day">{LAST.elapsed}</span></p>
              <span className="grid justify-items-end">
                {STATUSES.map((s) => <span key={s} data-badge className={`[grid-area:1/1] ${s === LAST.status ? "" : "motion-reduce:hidden"}`}><StatusBadge status={s} short={t(STATUS[s].label)} className="!px-3.5 !py-1.5 !text-[15px]" /></span>)}
              </span>
            </div>
            <div className="mt-8 short:mt-4 grid grid-cols-8 gap-1.5" aria-hidden="true">
              {DAYS.slice(1).map((d) => (
                <span key={d.elapsed} data-missed data-on="" className="h-12 short:max-sm:h-8 rounded-lg bg-white/12 transition-[background-color,transform] duration-300 data-[on]:bg-[#f0786a] sm:h-16 [&:not([data-on])]:scale-90" />
              ))}
            </div>
            <dl className="mt-8 short:mt-4 divide-y divide-white/15 border-y border-white/15 tabular-nums">
              {([
                ["Kilichotakiwa hadi leo", "due", LAST.due],
                ["Kilicholipwa", "paid", LAST.due - LAST.overdue],
                ["Kilichochelewa", "late", LAST.overdue],
                ["Vipindi vilivyokosa", "missed", LAST.missed],
              ] as const).map(([k, id, v]) => (
                <div key={id} className="flex items-baseline justify-between gap-4 py-2.5 short:max-sm:py-1.5">
                  <dt className="text-white/80">{t(k)}</dt>
                  <dd data-out={id} className={`text-xl font-bold ${id === "late" ? "text-[#ffb4a8]" : ""}`}>{v.toLocaleString("en-US")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
