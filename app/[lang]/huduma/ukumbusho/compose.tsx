"use client";

import { useRef } from "react";
import { useT } from "../../../_i18n/client";
import type { Msg } from "../../../_i18n/translate";
import { sceneTimeline, useGsap } from "../../../_components/scene";
import { Icon } from "../../../_components/ui";

const FIELDS: { id: string; label: Msg; value: string }[] = [
  { id: "jina", label: "Mteja", value: "Neema Mollel" },
  { id: "kiasi", label: "Kilichochelewa", value: "TSh 40,000" },
  { id: "chombo", label: "Chombo", value: "T 915 DFR" },
  { id: "namba", label: "Namba ya kupokea", value: "Airtel Money 0712 *** 678" },
];
// The app writes this in Swahili, so it is not translated. Message text in order; a number points at the field that fills the gap.
const PARTS: (string | number)[] = ["Habari ", 0, ", unadaiwa ", 1, " kwa chombo ", 2, ". Lipa kupitia: ", 3, " (Simamia Motors). Asante."];

function build({ q, root }: Parameters<Parameters<typeof useGsap>[1]>[0]) {
  const tl = sceneTimeline(root);
  const parts = q("[data-part]");
  tl.from(q("[data-bubble]"), { clipPath: "inset(0 0 100% 0 round 28px)", duration: 0.3 }, 0);
  let at = 0.2;
  PARTS.forEach((p, i) => {
    if (typeof p === "string") {
      tl.from(parts[i], { opacity: 0, duration: 0.2 }, at);
      at += 0.2;
      return;
    }
    const field = q(`[data-field="${p}"]`)[0];
    // The record lights up, then its value turns up in the message.
    tl.fromTo(field, { backgroundColor: "rgba(255,255,255,0)", x: 0 }, { backgroundColor: "#7ee8d4", x: 14, duration: 0.18 }, at)
      .from(parts[i], { opacity: 0, x: -26, filter: "blur(4px)", duration: 0.25, ease: "power2.out" }, at + 0.14);
    at += 0.42;
  });
  tl.from(q("[data-send]"), { autoAlpha: 0, y: 24, duration: 0.25, ease: "power2.out" }, at).to({}, { duration: 0.3 });
}

/** The reminder writes itself from the customer's record. */
export function Compose() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, build);
  return (
    <section ref={ref} aria-labelledby="ujumbe" className="scene bg-late-bg [--scene:320svh]">
      <div className="scene-stage flex items-center">
        <div className="mx-auto w-full max-w-6xl px-5 pt-16">
          <h2 id="ujumbe" className="max-w-3xl font-display text-[1.9rem] leading-[1.1] text-balance sm:text-5xl">{t("Ujumbe unajiandika kutoka kwenye mkataba")}</h2>
          <div className="mt-7 short:mt-4 grid grid-cols-1 gap-6 short:max-lg:gap-4 lg:mt-14 short:lg:mt-10 lg:grid-cols-[1fr_1.5fr] lg:items-start lg:gap-16">
            <dl>
              {FIELDS.map((f, i) => (
                <div key={f.id} data-field={i} className="flex items-baseline justify-between gap-3 rounded-lg border-b border-ink/15 bg-brand-mint px-3 py-2 short:max-sm:py-1.5 sm:py-3.5">
                  <dt className="text-sm text-ink/75 sm:text-base">{t(f.label)}</dt>
                  <dd className="text-right font-semibold tabular-nums">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div>
              <p data-bubble lang="sw" className="rounded-[28px] rounded-bl-md bg-white p-5 short:max-sm:p-4 text-[17px] short:max-sm:text-[15px] leading-relaxed shadow-(--shadow-card) sm:p-9 sm:text-2xl sm:leading-relaxed">
                {PARTS.map((p, i) => typeof p === "string"
                  ? <span key={i} data-part>{p}</span>
                  : <b key={i} data-part className="inline-block font-bold text-brand-dark">{FIELDS[p].value}</b>)}
              </p>
              <p data-send className="mt-4 short:max-sm:mt-3 flex w-fit items-center gap-2 rounded-full bg-brand-dark px-6 py-3 font-semibold text-white sm:ml-auto"><Icon.Chat /> {t("Tuma SMS")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
