"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useT } from "../../../_i18n/client";
import type { Msg, T } from "../../../_i18n/translate";
import { FREQ_LABEL, money, type Freq } from "../../../_components/demo/state";

// Sensible instalment ranges for each frequency, in TSh.
const RANGE: Record<Freq, { min: number; max: number; step: number; start: number }> = {
  daily: { min: 5_000, max: 50_000, step: 1_000, start: 10_000 },
  weekly: { min: 30_000, max: 300_000, step: 5_000, start: 70_000 },
  monthly: { min: 100_000, max: 1_000_000, step: 10_000, start: 300_000 },
};
const UNIT: Record<Freq, Msg> = { daily: "siku {n}", weekly: "wiki {n}", monthly: "miezi {n}" };

function duration(days: number, t: T) {
  const months = Math.round(days / 30.4);
  if (months < 1) return t("takriban siku {n}", { n: days });
  if (months < 12) return t("takriban miezi {n}", { n: months });
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return rest ? t("takriban mwaka {y} na miezi {m}", { y: years, m: rest }) : t("takriban mwaka {y}", { y: years });
}

function Slider({ id, label, value, min, max, step, onChange }: { id: string; label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[15px] font-medium text-muted">{label}</label>
        <output htmlFor={id} className="text-lg font-bold tabular-nums">TSh {money(value)}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={`TSh ${money(value)}`}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range"
        style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
      />
    </div>
  );
}

/** Contract preview: count and length, with the same formula as the app (total ÷ instalment, rounded up). */
export function Calculator() {
  const t = useT();
  const [freq, setFreq] = useState<Freq>("daily");
  const [total, setTotal] = useState(2_400_000);
  const [installment, setInstallment] = useState(RANGE.daily.start);
  const count = Math.ceil(total / installment);
  const last = total - (count - 1) * installment;
  const days = count * { daily: 1, weekly: 7, monthly: 30.4 }[freq];

  return (
    <div className="w-full max-w-md rounded-[2rem] bg-white p-6 shadow-(--shadow-phone) sm:p-8">
      <p className="font-display text-2xl">{t("Panga mkataba wako")}</p>
      <div role="group" aria-label={t("Njia ya kulipa")} className="mt-5 grid grid-cols-3 rounded-full bg-canvas-2 p-1">
        {(Object.keys(RANGE) as Freq[]).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={freq === f}
            onClick={() => { setFreq(f); setInstallment(RANGE[f].start); }}
            className={`relative min-h-11 rounded-full text-sm font-semibold transition-colors ${freq === f ? "text-white" : "text-ink/75"}`}
          >
            {freq === f && <motion.span layoutId="njia" transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0 rounded-full bg-brand-dark" />}
            <span className="relative">{t(FREQ_LABEL[f])}</span>
          </button>
        ))}
      </div>
      <div className="mt-6 space-y-3">
        <Slider id="jumla" label={t("Jumla ya mkataba")} value={total} min={500_000} max={12_000_000} step={100_000} onChange={setTotal} />
        <Slider id="awamu" label={t("Kila malipo")} value={installment} {...RANGE[freq]} onChange={setInstallment} />
      </div>
      <div className="mt-5 rounded-2xl bg-night p-5 text-white" aria-live="polite">
        <div className="flex items-end justify-between gap-3">
          <p>
            <span className="block text-sm text-white/70">{t("Malipo")}</span>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={count}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.05 } }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="block text-5xl font-bold tabular-nums"
              >
                {money(count)}
              </motion.span>
            </AnimatePresence>
          </p>
          <p className="pb-1 text-right text-[15px] leading-snug text-white/85">
            {t(UNIT[freq], { n: money(count) })}
            {(freq !== "monthly" || count > 12) && <span className="block">{duration(Math.round(days), t)}</span>}
          </p>
        </div>
        {last !== installment && <p className="mt-3 border-t border-white/15 pt-3 text-sm text-white/75">{t("Malipo ya mwisho yatakuwa TSh {amount}.", { amount: money(last) })}</p>}
      </div>
    </div>
  );
}
