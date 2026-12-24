"use client";

import { useRef } from "react";
import { useT } from "../../../_i18n/client";
import type { Msg } from "../../../_i18n/translate";
import { sceneTimeline, useGsap } from "../../../_components/scene";

const COUNT = 240;
const NOTES: { at: number; text: Msg }[] = [
  { at: 0, text: "Kila mraba ni malipo moja ya TSh 10,000." },
  { at: 0.34, text: "Ukirekodi malipo, mraba unajaa na deni linapungua." },
  { at: 0.7, text: "Mraba wa mwisho ukijaa, chombo kinakuwa cha mteja." },
];

function build({ q, root }: Parameters<Parameters<typeof useGsap>[1]>[0]) {
  const cells = q("[data-cell]");
  const left = q("[data-left]")[0];
  const count = q("[data-count]")[0];
  const notes = q("[data-note]");
  const meter = { n: 0 };
  let shown = -1;
  const paint = () => {
    const n = Math.round(meter.n);
    if (n === shown) return;
    shown = n;
    cells.forEach((c, i) => c.toggleAttribute("data-on", i < n));
    count.textContent = String(n);
    left.textContent = ((COUNT - n) * 10_000).toLocaleString("en-US");
  };
  paint();
  const tl = sceneTimeline(root);
  tl.to(meter, { n: COUNT, duration: 1, onUpdate: paint }, 0);
  notes.forEach((note, i) => {
    if (i > 0) tl.from(note, { autoAlpha: 0, y: 20, duration: 0.06 }, NOTES[i].at);
    if (i < notes.length - 1) tl.to(note, { autoAlpha: 0, y: -20, duration: 0.06 }, NOTES[i + 1].at - 0.05);
  });
  tl.to({}, { duration: 0.12 });
}

/** All 240 payments of one contract, filling in as you scroll. */
export function PaymentField() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, build);
  return (
    <section ref={ref} aria-labelledby="malipo-240" className="scene bg-night text-white [--scene:340svh]">
      <div className="scene-stage flex items-center">
        <div className="mx-auto grid grid-cols-1 w-full max-w-6xl gap-7 px-5 pt-16 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-16 lg:pt-0">
          <div>
            <h2 id="malipo-240" className="font-display text-[1.9rem] leading-[1.1] text-balance sm:text-5xl">{t("Malipo 240, na hakuna hata moja linalosahaulika")}</h2>
            <div className="mt-4 grid text-[16px] leading-relaxed text-white/80 sm:text-lg">
              {NOTES.map((n) => <p key={n.text} data-note className="[grid-area:1/1] motion-reduce:[grid-area:auto]">{t(n.text)}</p>)}
            </div>
            <div className="mt-5 flex gap-10 tabular-nums lg:mt-10">
              <p><span className="block text-sm text-white/70">{t("Yamelipwa")}</span><span data-count className="text-3xl font-bold text-brand-mint sm:text-4xl">240</span></p>
              <p><span className="block text-sm text-white/70">{t("Deni lililobaki (TSh)")}</span><span data-left className="text-3xl font-bold sm:text-4xl">0</span></p>
            </div>
          </div>
          <div aria-hidden="true" className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px] sm:gap-1.5">
            {Array.from({ length: COUNT }, (_, i) => (
              <span key={i} data-cell data-on="" className="aspect-square rounded-[3px] bg-white/10 transition-[background-color,scale] duration-300 data-[on]:scale-100 data-[on]:bg-brand-mint sm:rounded-md [&:not([data-on])]:scale-75" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
