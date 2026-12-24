"use client";

import { useRef } from "react";
import { useT } from "../../../_i18n/client";
import type { Msg } from "../../../_i18n/translate";
import { gsap, sceneTimeline, useGsap } from "../../../_components/scene";
import { STATUS, StatusBadge, type Status } from "../../../_components/ui";

// Neema's debt: 40,000 late, then three payments. Same customer as in the demo phone.
const START = 1_140_000;
const SLIPS: { method: Msg; ref?: string; by: string; amount: number; left: number }[] = [
  { method: "Airtel Money", ref: "CK48H2KL9", by: "Asha", amount: 40_000, left: 1_100_000 },
  { method: "NMB", ref: "NMB7731042", by: "Boss", amount: 100_000, left: 1_000_000 },
  { method: "Fedha taslimu", by: "Asha", amount: 1_000_000, left: 0 },
];
const BADGES: { status: Status }[] = [{ status: "late" }, { status: "ok" }, { status: "ok" }, { status: "done" }];

function build({ q, root }: Parameters<Parameters<typeof useGsap>[1]>[0]) {
  const left = q("[data-left]")[0];
  const bar = q("[data-bar]")[0];
  const badges = q("[data-badge]");
  const meter = { left: START };
  const show = () => {
    left.textContent = (Math.round(meter.left / 1000) * 1000).toLocaleString("en-US");
    bar.style.transform = `scaleX(${meter.left / START})`;
  };
  show();
  gsap.set(badges.slice(0, -1), { autoAlpha: 0 });
  gsap.set(badges.at(-1)!, { autoAlpha: 0 });
  gsap.set(badges[0], { autoAlpha: 1 });
  const tl = sceneTimeline(root);
  q("[data-slip]").forEach((slip, i) => {
    tl.from(slip, { y: () => -window.innerHeight * 0.6, rotate: i % 2 ? 9 : -9, autoAlpha: 0, duration: 0.5, ease: "power2.in" }, i)
      .to(meter, { left: SLIPS[i].left, duration: 0.35, ease: "power1.out", onUpdate: show }, i + 0.48)
      .to(q("[data-total]"), { y: 10, duration: 0.06 }, i + 0.48)
      .to(q("[data-total]"), { y: 0, duration: 0.14 }, i + 0.54)
      .to(badges[i], { autoAlpha: 0, duration: 0.04 }, i + 0.6)
      .to(badges[i + 1], { autoAlpha: 1, duration: 0.04 }, i + 0.64);
  });
  tl.to({}, { duration: 0.3 });
}

/** Payments land on the debt and it shrinks to nothing. */
export function DebtDrop() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, build);
  return (
    <section ref={ref} aria-labelledby="deni-linapungua" className="scene bg-brand-mint [--scene:380svh]">
      <div className="scene-stage flex items-center">
        <div className="mx-auto grid grid-cols-1 w-full max-w-6xl gap-8 short:gap-4 px-5 pt-16 lg:grid-cols-2 lg:items-center lg:gap-20 lg:pt-0">
          <div>
            <h2 id="deni-linapungua" className="font-display text-[1.9rem] leading-[1.1] text-balance sm:text-5xl">{t("Kila malipo yanalisukuma deni chini")}</h2>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-ink/80 sm:text-lg">{t("Unaandika kiasi na njia. Mfumo unafanya hesabu na kubadilisha hali ya mteja.")}</p>
          </div>
          <div>
            <ul className="space-y-2.5 short:max-sm:space-y-1.5">
              {SLIPS.map((s) => (
                <li key={s.method} data-slip className="flex items-center justify-between gap-4 rounded-2xl bg-white px-5 py-3.5 short:py-2 shadow-(--shadow-card)">
                  <span className="min-w-0">
                    <span className="block font-semibold">{t(s.method)}</span>
                    <span className="block truncate text-sm tabular-nums text-muted">{s.ref ?? t("Bila namba")} · {t("amerekodi {name}", { name: s.by })}</span>
                  </span>
                  <span className="whitespace-nowrap text-lg font-bold tabular-nums">{s.amount.toLocaleString("en-US")}</span>
                </li>
              ))}
            </ul>
            <div data-total className="mt-4 short:mt-2.5 rounded-2xl bg-night p-5 short:max-sm:p-4 text-white sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <p className="text-white/75">{t("Deni la Neema Mollel")}</p>
                <span className="grid justify-items-end">
                  {BADGES.map((b, i) => <span key={i} data-badge className={`[grid-area:1/1] ${i < BADGES.length - 1 ? "motion-reduce:hidden" : ""}`}><StatusBadge status={b.status} short={t(STATUS[b.status].label)} className="!text-[13px]" /></span>)}
                </span>
              </div>
              <p className="mt-1 text-4xl short:max-sm:text-3xl font-bold tabular-nums sm:text-5xl"><span className="mr-2 text-base font-medium text-white/70">TSh</span><span data-left>0</span></p>
              <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/15"><div data-bar className="h-full origin-left bg-brand-mint" style={{ transform: "scaleX(0)" }} /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
