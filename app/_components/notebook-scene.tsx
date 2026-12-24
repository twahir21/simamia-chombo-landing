"use client";

import { useRef } from "react";
import { useT } from "../_i18n/client";
import type { Msg } from "../_i18n/translate";
import { StaticPhone } from "./demo/static-phone";
import type { DemoStart } from "./demo/state";
import { sceneTimeline, useGsap } from "./scene";

const LINES: { text: Msg; strike: boolean }[] = [
  { text: "Juma 10,000 — jumanne au jumatano?", strike: false },
  { text: "Neema alisema atalipa ijumaa…", strike: true },
  { text: "Baraka ?? simu haipatikani", strike: false },
  { text: "Deni la Neema = 1,140,000 − ??", strike: true },
  { text: "Mdhamini wa Baraka — namba iko wapi?", strike: false },
];

const CONTRACTS: DemoStart = { tab: "contracts" };

function build({ q, root }: Parameters<Parameters<typeof useGsap>[1]>[0]) {
  const tl = sceneTimeline(root);
  tl.from(q("[data-line]"), { clipPath: "inset(0 100% 0 0)", stagger: 0.16, duration: 0.2 })
    .from(q("[data-cross]"), { scaleX: 0, transformOrigin: "0 50%", stagger: 0.15, duration: 0.15 }, 0.55)
    // The book tips over and falls behind; the phone comes up through the same place.
    .to(q("[data-book]"), { rotateX: 58, rotateZ: -9, scale: 0.7, y: 90, autoAlpha: 0, filter: "blur(5px)", duration: 0.6, ease: "power2.in" }, 1.15)
    .to(q("[data-before]"), { yPercent: -40, autoAlpha: 0, duration: 0.3 }, 1.2)
    .from(q("[data-after]"), { yPercent: 40, autoAlpha: 0, duration: 0.4 }, 1.45)
    .from(q("[data-app]"), { yPercent: 70, rotateX: -32, autoAlpha: 0, duration: 0.7, ease: "power2.out" }, 1.45)
    .fromTo(q("[data-app] [data-tap^='contract-']"), { x: 60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: 0.08, duration: 0.25, ease: "power2.out" }, 1.8)
    .to({}, { duration: 0.35 });
}

/** The same customers, first in a notebook and then in the app. */
export function NotebookScene() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, build);
  return (
    <section ref={ref} aria-label={t("Kutoka daftari hadi app")} className="scene bg-paper [--scene:320svh]">
      <div className="scene-stage flex items-center short:pt-16 motion-reduce:pt-24">
        <div className="mx-auto grid grid-cols-1 w-full max-w-6xl gap-6 px-5 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
          <div className="grid motion-reduce:gap-8">
            <div data-before className="[grid-area:1/1] motion-reduce:[grid-area:auto]">
              <h2 className="font-display text-[1.9rem] leading-[1.1] text-balance sm:text-5xl">{t("Daftari halikuambii nani amechelewa.")}</h2>
              <p className="mt-4 max-w-md text-[16px] leading-relaxed text-[#6b5f48] sm:text-lg">{t("Unapiga simu, unahesabu kwa mkono, unasahau.")}</p>
            </div>
            <div data-after className="[grid-area:1/1] motion-reduce:[grid-area:auto]">
              <h2 className="font-display text-[1.9rem] leading-[1.1] text-balance sm:text-5xl">
                Simamia Chombo <span className="text-brand-dark">{t("inakuambia.")}</span>
              </h2>
              <p className="mt-4 max-w-md text-[16px] leading-relaxed text-[#6b5f48] sm:text-lg">{t("Wateja wale wale. Deni, hali na mdhamini wa kila mmoja, bila kupiga hesabu.")}</p>
            </div>
          </div>

          <div className="grid h-[440px] place-items-center [perspective:1200px] motion-reduce:!h-auto motion-reduce:gap-10 sm:h-[620px] short:h-[342px] short:sm:h-[500px] short:max-lg:mt-0">
            <div data-book className="w-full max-w-md [grid-area:1/1] motion-reduce:[grid-area:auto]">
              <div className="ruled -rotate-2 rounded-r-2xl rounded-l-md border border-paper-line px-5 pb-10 pl-14 pt-6 short:max-sm:pb-5 short:max-sm:pt-4 shadow-[0_30px_60px_-30px_rgb(80_60_20/0.55)]">
                <p className="font-semibold text-[#8a7a58]">{t("Daftari la madeni")}</p>
                <ul className="mt-3 font-hand text-[1.4rem] leading-[2.25rem] short:max-sm:text-[1.05rem] short:max-sm:leading-[2.25rem] text-[#3b3a5a] sm:text-[1.7rem]">
                  {LINES.map((l) => (
                    <li key={l.text} data-line className="relative w-fit">
                      {t(l.text)}
                      {l.strike && <span data-cross aria-hidden="true" className="absolute inset-x-0 top-1/2 h-[2px] -rotate-1 bg-[#c2410c]/75" />}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div data-app className="[grid-area:1/1] motion-reduce:[grid-area:auto]">
              <StaticPhone start={CONTRACTS} className="origin-center max-sm:-my-24 max-sm:scale-[0.7] short:-my-[134px]! short:scale-[0.56] short:sm:-my-14! short:sm:scale-[0.8]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
