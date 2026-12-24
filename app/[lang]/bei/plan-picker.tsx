"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useT } from "../../_i18n/client";
import type { Msg } from "../../_i18n/translate";
import { PLANS, tsh } from "../../_components/pricing-data";
import { WHATSAPP_URL } from "../../_components/ui";
import { Icon } from "../../_components/ui";

/** Pick a period and see what it costs per day. */
export function PlanPicker() {
  const t = useT();
  const [name, setName] = useState<Msg>("Mwezi 1");
  const plan = PLANS.find((p) => p.name === name) ?? PLANS[0];
  const text = encodeURIComponent(t("Habari, nataka kulipia Simamia Chombo: {plan}, {price}.", { plan: t(plan.name), price: tsh(plan.price) }));
  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-(--shadow-phone) sm:p-9">
      <fieldset>
        <legend className="font-display text-2xl">{t("Utalipia muda gani?")}</legend>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {PLANS.map((p) => (
            <label key={p.name} className="relative cursor-pointer">
              <input type="radio" name="muda" value={p.name} checked={p.name === name} onChange={() => setName(p.name)} className="peer sr-only" />
              <span className="grid min-h-13 place-items-center rounded-2xl border border-line px-2 text-[15px] font-semibold transition-colors hover:border-brand-dark peer-checked:border-brand-dark peer-checked:bg-brand-dark peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">{t(p.name)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-8 overflow-hidden" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={plan.name} initial={{ y: 36, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
            <p className="text-[2.7rem] font-bold leading-none tabular-nums sm:text-6xl">{tsh(plan.price)}</p>
            <p className="mt-3 text-lg text-muted">
              {t("Takriban {price} kwa siku", { price: tsh(Math.round(plan.price / plan.days)) })}
              {plan.saves ? <span className="font-semibold text-ok">. {t("Unaokoa {amount}", { amount: tsh(plan.saves) })}.</span> : "."}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
      <a href={`${WHATSAPP_URL}?text=${text}`} className="mt-7 flex min-h-13 items-center justify-center gap-2 rounded-full border border-line px-5 text-center font-semibold transition-colors hover:border-brand-dark hover:text-brand-dark">
        <Icon.Chat /> {t("Lipia {plan} kwa WhatsApp", { plan: t(plan.name) })}
      </a>
    </div>
  );
}
