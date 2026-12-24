"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useT } from "../../_i18n/client";
import type { Msg } from "../../_i18n/translate";
import { financials, FREQ_LABEL, money, RISK_LIMIT, type DemoStatus, type Freq } from "../../_components/demo/state";
import { STATUS, StatusBadge } from "../../_components/ui";

const FREQS: { id: Freq; installment: number; unit: Msg }[] = [
  { id: "daily", installment: 10_000, unit: "Siku" },
  { id: "weekly", installment: 70_000, unit: "Wiki" },
  { id: "monthly", installment: 300_000, unit: "Mwezi" },
];
const PERIODS = 12;
const ADVICE: Record<DemoStatus, Msg> = {
  ok: "Hakuna cha kufanya. Kila kipindi kimelipwa.",
  late: "Mtumie ukumbusho kabla deni halijakua.",
  none: "Mkataba umeanza bila malipo. Fuatilia mapema.",
  risk: "Umefika kikomo. Boss anaamua: kupiga simu, au kuchukua chombo.",
  done: "Deni limeisha. Chombo ni cha mteja.",
};
const FIELD: Record<DemoStatus, string> = { ok: "#e3f5ea", late: "#fdf1dc", none: "#fde7e4", risk: "#fde7e4", done: "#e7f6f3" };

/** Tap periods as paid or missed and see the status the app would give. */
export function Simulator() {
  const t = useT();
  const [paid, setPaid] = useState<boolean[]>(() => Array.from({ length: PERIODS }, (_, i) => i !== 9 && i !== 10));
  const [freq, setFreq] = useState(FREQS[0]);
  const f = financials({
    total: freq.installment * 24,
    installment: freq.installment,
    freq: freq.id,
    elapsed: PERIODS,
    paid: paid.filter(Boolean).length * freq.installment,
  });
  return (
    <motion.div initial={false} animate={{ backgroundColor: FIELD[f.status] }} transition={{ duration: 0.5 }} className="rounded-[2rem] p-5 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label={t("Njia ya kulipa")} className="flex rounded-full bg-white p-1">
          {FREQS.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === freq.id} onClick={() => setFreq(x)} className={`min-h-11 rounded-full px-3.5 text-sm font-semibold transition-colors sm:px-5 ${x.id === freq.id ? "bg-ink text-white" : "text-ink/75 hover:text-ink"}`}>
              {t(FREQ_LABEL[x.id])}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => setPaid(Array(PERIODS).fill(true))} className="min-h-11 rounded-full px-3 text-sm font-semibold underline-offset-4 hover:underline">{t("Alipe vyote")}</button>
          <button type="button" onClick={() => setPaid(Array(PERIODS).fill(false))} className="min-h-11 rounded-full px-3 text-sm font-semibold underline-offset-4 hover:underline">{t("Asilipe")}</button>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
        {paid.map((p, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={p}
            aria-label={`${t(freq.unit)} ${i + 1}: ${t(p ? "amelipa" : "amekosa")}`}
            onClick={() => setPaid((old) => old.map((v, n) => (n === i ? !v : v)))}
            className="group relative h-20 rounded-2xl bg-white text-left transition-transform active:scale-95"
          >
            <motion.span initial={false} animate={{ scaleY: p ? 1 : 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0 origin-bottom rounded-2xl bg-brand-dark" />
            <span className={`relative block px-2.5 pt-2 text-xs ${p ? "text-white/85" : "text-muted"}`}>{t(freq.unit)}</span>
            <span className={`relative block px-2.5 text-xl font-bold tabular-nums ${p ? "text-white" : "text-unpaid"}`}>{i + 1}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-ink/75">{t("Gusa kipindi kubadilisha: kijani amelipa, nyeupe amekosa.")}</p>

      <div className="mt-8 grid grid-cols-1 gap-6 border-t border-ink/10 pt-7 lg:grid-cols-[1.4fr_1fr]" aria-live="polite">
        <div className="min-h-32">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={f.status} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
              <StatusBadge status={f.status} short={t(STATUS[f.status].label)} className={`!px-5 !py-2 !text-xl sm:!text-2xl ${f.status === "risk" ? "" : "!bg-white"}`} />
              <p className="mt-4 max-w-md text-lg leading-relaxed">{t(ADVICE[f.status])}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <dl className="space-y-2 tabular-nums">
          <div className="flex justify-between gap-4"><dt className="text-ink/75">{t("Kilichochelewa")}</dt><dd className="font-bold">TSh {money(f.overdue)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-ink/75">{t("Vipindi vilivyokosa")}</dt><dd className="font-bold">{f.missed}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-ink/75">{t("Kikomo cha Hatari")}</dt><dd className="font-bold">{RISK_LIMIT[freq.id]}</dd></div>
        </dl>
      </div>
    </motion.div>
  );
}
