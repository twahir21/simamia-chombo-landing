"use client";

import { useReducer } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useT } from "../../_i18n/client";
import type { Msg } from "../../_i18n/translate";
import { ControlledPhone } from "../../_components/demo/phone";
import { initialState, reducer, summary, money, type Mission, type Role } from "../../_components/demo/state";
import { Cta } from "../../_components/motion-ui";
import { TRIAL_DAYS } from "../../_components/pricing-data";
import { Icon, REGISTER_URL } from "../../_components/ui";

const MISSIONS: { id: Mission; title: Msg; how: Msg }[] = [
  { id: "debts", title: "Ona nani amechelewa", how: "Kwenye Nyumbani, gusa kadi nyekundu ya Madeni." },
  { id: "pay", title: "Rekodi malipo ya mteja", how: "Gusa Rekodi kwa mteja yeyote, kisha Thibitisha na toa risiti." },
  { id: "sms", title: "Tuma ukumbusho", how: "Kwenye Madeni, gusa SMS, kisha Tuma SMS." },
  { id: "finish", title: "Maliza deni la mteja", how: "Kwenye Rekodi malipo, chagua Deni lote. Chombo kinakuwa chake." },
  { id: "staff", title: "Ingia kama mfanyakazi", how: "Badilisha hapa chini, kisha fungua mkataba. Kitufe cha Chukua chombo hakipo." },
];

/** The whole app with sample data. Nothing is sent or saved anywhere. */
export function Playground() {
  const t = useT();
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const s = summary(state);
  const complete = state.done.length === MISSIONS.length;
  const next = MISSIONS.find((m) => !state.done.includes(m.id));

  return (
    <div className="mx-auto grid grid-cols-1 max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_20rem] lg:gap-20">
      <div className="order-2 lg:order-1">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl sm:text-4xl">{t("Mambo matano ya kujaribu")}</h2>
          <p className="text-lg font-bold tabular-nums" aria-live="polite">{state.done.length}/{MISSIONS.length}</p>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white" aria-hidden="true">
          <motion.div initial={false} animate={{ scaleX: state.done.length / MISSIONS.length }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="h-full origin-left bg-brand-dark" />
        </div>
        <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
          {MISSIONS.map((m) => {
            const done = state.done.includes(m.id);
            return (
              <li key={m.id} className="flex gap-4 py-4">
                <span className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border-2 transition-colors duration-300 ${done ? "border-brand-dark bg-brand-dark text-white" : m === next ? "border-brand-dark" : "border-ink/25"}`}>
                  {done && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}><Icon.Check /></motion.span>}
                  <span className="sr-only">{t(done ? "Imefanyika" : "Bado")}</span>
                </span>
                <span>
                  <span className={`block text-lg font-semibold ${done ? "text-ink/70" : ""}`}>{t(m.title)}</span>
                  <span className="mt-0.5 block leading-relaxed text-ink/75">{t(m.how)}</span>
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div role="group" aria-label={t("Umeingia kama")} className="flex rounded-full bg-white p-1">
            {(["boss", "staff"] as Role[]).map((r) => (
              <button key={r} type="button" aria-pressed={state.role === r} onClick={() => dispatch({ type: "role", role: r })} className={`relative min-h-11 rounded-full px-5 text-[15px] font-semibold transition-colors ${state.role === r ? "text-white" : "text-ink/75"}`}>
                {state.role === r && <motion.span layoutId="nafasi" transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0 rounded-full bg-ink" />}
                <span className="relative">{t(r === "boss" ? "Boss" : "Mfanyakazi")}</span>
              </button>
            ))}
          </div>
          <button type="button" onClick={() => dispatch({ type: "reset" })} className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-semibold hover:bg-white">
            <Icon.Reset /> {t("Anza upya")}
          </button>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-6 tabular-nums">
          {([["Makusanyo ya wiki", s.week], ["Madeni yaliyochelewa", s.overdue]] as const).map(([k, v]) => (
            <div key={k}>
              <dt className="text-ink/75">{t(k)}</dt>
              <dd className="mt-1 text-2xl font-bold sm:text-3xl">
                <span className="sr-only">TSh </span>
                <motion.span key={String(v)} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="inline-block">
                  {money(v)}
                </motion.span>
              </dd>
            </div>
          ))}
        </dl>

        <AnimatePresence>
          {complete && (
            <motion.div initial={{ opacity: 0, clipPath: "inset(0 100% 0 0 round 24px)" }} animate={{ opacity: 1, clipPath: "inset(0 0% 0 0 round 24px)" }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="mt-10 rounded-3xl bg-night p-7 text-white">
              <p className="font-display text-2xl">{t("Umeshaijua app. Sasa weka vyombo vyako.")}</p>
              <Cta href={REGISTER_URL} variant="light" className="mt-5">{t("Jaribu Bure Siku {days}", { days: TRIAL_DAYS })} <Icon.Arrow /></Cta>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="order-1 flex flex-col items-center lg:sticky lg:top-24 lg:order-2 lg:self-start">
        <ControlledPhone state={state} dispatch={dispatch} />
        <p className="mt-4 text-center text-sm text-ink/75">{t("Takwimu ni za mfano. Hakuna kinachotumwa wala kuhifadhiwa.")}</p>
      </div>
    </div>
  );
}
