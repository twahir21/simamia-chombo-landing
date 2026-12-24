"use client";

import { useEffect, useReducer, useRef, useState, useSyncExternalStore, type Dispatch, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useT } from "../../_i18n/client";
import type { Msg } from "../../_i18n/translate";
import { Icon } from "../ui";
import { AppHeader, CurrentScreen, TabBar } from "./screens";
import { initialState, reducer, type DemoAction, type DemoStart, type DemoState } from "./state";

/** The device around any screen. Content is laid out for a 300px-wide phone. */
export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div lang="sw" className={`phone-frame relative w-[312px] shrink-0 rounded-[2.7rem] bg-[#10201d] p-1.5 shadow-(--shadow-phone) ${className}`}>
      <div className="relative flex h-[610px] flex-col overflow-hidden rounded-[2.3rem] bg-canvas-2 text-ink">
        <div className="flex h-9 shrink-0 items-center justify-between bg-white px-6 text-[11px] font-semibold tabular-nums" aria-hidden="true">
          <span>9:41</span>
          <span className="h-4 w-16 rounded-full bg-[#10201d]" />
          <span className="flex items-end gap-0.5">
            {[4, 6, 8, 10].map((h) => <i key={h} className="w-[3px] rounded-sm bg-ink" style={{ height: h }} />)}
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

/** One step of an auto-play script: press the control with this data-tap, and say why. */
export type Step = { tap: string; say: Msg; hold?: number };

function PhoneApp({ state, dispatch, scrollable }: { state: DemoState; dispatch: Dispatch<DemoAction>; scrollable: boolean }) {
  const key = state.stack.length ? JSON.stringify(state.stack.at(-1)) : state.tab;
  const deep = state.stack.length > 0;
  return (
    <>
      <AppHeader />
      <div className="relative min-h-0 flex-1">
        <AnimatePresence initial={false}>
          <motion.div
            key={key}
            data-screen
            data-lenis-prevent={scrollable ? "" : undefined}
            initial={{ x: deep ? 48 : 0, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute inset-0 bg-canvas-2 [scrollbar-width:none] ${scrollable ? "overflow-y-auto" : "overflow-hidden"}`}
          >
            <CurrentScreen state={state} dispatch={dispatch} />
          </motion.div>
        </AnimatePresence>
        <AnimatePresence>
          {state.toast && (
            <motion.p
              key={state.toast}
              role="status"
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-x-3 top-3 z-20 rounded-xl bg-night px-3.5 py-3 text-[12.5px] font-medium text-white"
            >
              {state.toast}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <TabBar tab={state.tab} onTab={(tab) => dispatch({ type: "tab", tab })} />
    </>
  );
}

const REDUCED = "(prefers-reduced-motion: reduce)";
const onReducedChange = (notify: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};
/** Motion's own hook answers differently on the server, which breaks hydration of the play button. */
const useReducedMotion = () => useSyncExternalStore(onReducedChange, () => window.matchMedia(REDUCED).matches, () => false);

/** Toasts leave by themselves. */
function useToastTimeout(toast: string | null, dispatch: Dispatch<DemoAction>) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => dispatch({ type: "toast", text: null }), 3200);
    return () => clearTimeout(t);
  }, [toast, dispatch]);
}

/** The phone with its state owned by the caller (the /onyesho page reads missions from it). */
export function ControlledPhone({ state, dispatch }: { state: DemoState; dispatch: Dispatch<DemoAction> }) {
  useToastTimeout(state.toast, dispatch);
  return (
    <PhoneFrame>
      <PhoneApp state={state} dispatch={dispatch} scrollable />
    </PhoneFrame>
  );
}

const sleep = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => { clearTimeout(t); reject(signal.reason); }, { once: true });
  });

/**
 * A working demo phone. With a `script` it plays by itself: a finger moves to each real
 * button and clicks it. The first touch, click or key from the visitor hands over control.
 * It plays only while on screen, and never for visitors who asked for reduced motion.
 */
export function DemoPhone({ script, start, tone = "dark" }: { script?: Step[]; start?: DemoStart; tone?: "dark" | "light" }) {
  const t = useT();
  const [state, dispatch] = useReducer(reducer, start, initialState);
  const [wantsAuto, setWantsAuto] = useState(true);
  const [step, setStep] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const fingerRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(rootRef, { amount: 0.35 });
  const auto = Boolean(script) && wantsAuto && !reduced;
  useToastTimeout(state.toast, dispatch);

  useEffect(() => {
    const root = rootRef.current;
    const finger = fingerRef.current;
    if (!auto || !inView || !script || !root || !finger) return;
    const stop = new AbortController();
    const { signal } = stop;

    const press = async (tap: string) => {
      // The leaving screen can still be in the page for a moment; the newest one is last.
      const el = [...root.querySelectorAll<HTMLElement>(`[data-tap="${tap}"]`)].at(-1);
      if (!el) return;
      const screen = el.closest<HTMLElement>("[data-screen]");
      if (screen) {
        const over = el.getBoundingClientRect().bottom - screen.getBoundingClientRect().bottom + 24;
        if (over > 0) {
          screen.scrollTo({ top: screen.scrollTop + over, behavior: "smooth" });
          await sleep(550, signal);
        }
      }
      const frame = root.getBoundingClientRect();
      const box = el.getBoundingClientRect();
      const scale = frame.width / root.offsetWidth || 1;
      finger.style.opacity = "1";
      finger.style.transform = `translate(${(box.left + box.width / 2 - frame.left) / scale}px, ${(box.top + box.height / 2 - frame.top) / scale}px)`;
      await sleep(720, signal);
      finger.dataset.down = "";
      el.dataset.pressed = "";
      await sleep(170, signal);
      delete finger.dataset.down;
      delete el.dataset.pressed;
      el.click();
    };

    (async () => {
      while (!signal.aborted) {
        dispatch({ type: "reset", start });
        setStep(0);
        await sleep(1100, signal);
        for (const [i, s] of script.entries()) {
          setStep(i);
          await press(s.tap);
          await sleep(s.hold ?? 1500, signal);
        }
        finger.style.opacity = "0";
        await sleep(2200, signal);
      }
    })().catch(() => {});

    return () => {
      stop.abort();
      finger.style.opacity = "0";
      delete finger.dataset.down;
    };
  }, [auto, inView, script, start]);

  const takeOver = (e: { nativeEvent: Event }) => {
    if (auto && e.nativeEvent.isTrusted) setWantsAuto(false);
  };

  const text = tone === "light" ? "text-white/75" : "text-muted";
  return (
    <div className="flex w-[312px] max-w-full flex-col items-center">
      <div ref={rootRef} role="group" aria-label={t("Demo ya Simamia Chombo. Takwimu ni za mfano.")} className="relative" onPointerDownCapture={takeOver} onKeyDownCapture={takeOver}>
        <PhoneFrame>
          <PhoneApp state={state} dispatch={dispatch} scrollable={!auto} />
        </PhoneFrame>
        <span ref={fingerRef} aria-hidden="true" className="demo-finger" />
      </div>
      <div className={`mt-4 flex min-h-11 w-full items-center gap-3 text-[13.5px] leading-snug ${text}`}>
        {script && !reduced && (
          <button
            type="button"
            onClick={() => setWantsAuto((v) => !v)}
            aria-label={t(auto ? "Simamisha demo" : "Cheza demo yenyewe")}
            className={`grid size-11 shrink-0 place-items-center rounded-full border transition-colors ${tone === "light" ? "border-white/25 text-white hover:bg-white/10" : "border-line bg-white text-ink hover:border-brand/50"}`}
          >
            {auto ? <Icon.Pause /> : <Icon.Play />}
          </button>
        )}
        <p>{t((auto && script?.[step]?.say) || "Bonyeza chochote kwenye simu. Takwimu ni za mfano.")}</p>
      </div>
    </div>
  );
}
