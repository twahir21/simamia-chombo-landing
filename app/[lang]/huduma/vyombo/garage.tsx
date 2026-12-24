"use client";

import { useRef } from "react";
import { useT } from "../../../_i18n/client";
import { sceneTimeline, useGsap } from "../../../_components/scene";
import { VehicleArt } from "../../../_components/vehicle-art";

const KINDS = [
  { kind: "Pikipiki", plate: "MC 482 DKT", chassis: "ME4KC2…71" },
  { kind: "Bajaji", plate: "T 915 DFR", chassis: "MD2A45…08" },
  { kind: "Guta", plate: "MC 903 EAB", chassis: "LZSHCK…33" },
] as const;

// Each vehicle is drawn as a line, then coloured in, then gets its registration.
function build({ q, root }: Parameters<Parameters<typeof useGsap>[1]>[0]) {
  const tl = sceneTimeline(root);
  q("[data-bay]").forEach((bay, i) => {
    const at = i * 0.8;
    tl.from(bay.querySelectorAll(".va-line path, .va-line circle"), { drawSVG: "0%", duration: 0.7, stagger: 0.02 }, at)
      .from(bay.querySelector("[data-paint]"), { clipPath: "inset(-10% 100% -10% 0)", duration: 0.5, ease: "power1.inOut" }, at + 0.7)
      .from(bay.querySelector("[data-tag]"), { yPercent: 60, autoAlpha: 0, duration: 0.3, ease: "power2.out" }, at + 0.95);
  });
  tl.to({}, { duration: 0.3 });
}

export function Garage() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, build);
  return (
    <section ref={ref} aria-labelledby="aina" className="scene bg-white [--scene:300svh]">
      <div className="scene-stage flex flex-col justify-center gap-8 pt-16 lg:gap-16">
        <h2 id="aina" className="mx-auto w-full max-w-6xl px-5 font-display text-[1.9rem] leading-[1.1] text-balance sm:text-5xl">
          {t("Aina tatu za vyombo, orodha moja")}
        </h2>
        <ul className="mx-auto grid grid-cols-1 w-full max-w-6xl gap-x-10 gap-y-3 px-5 lg:grid-cols-3">
          {KINDS.map((v) => (
            <li key={v.kind} data-bay className="flex items-center gap-5 lg:block">
              <div className="relative w-[44%] shrink-0 text-ink/60 lg:w-full">
                <VehicleArt kind={v.kind} line />
                <div data-paint className="absolute inset-0">
                  <VehicleArt kind={v.kind} />
                </div>
              </div>
              <div data-tag className="lg:mt-6 lg:border-t-4 lg:border-ink lg:pt-5">
                <p className="font-display text-xl sm:text-2xl">{t(v.kind)}</p>
                <p className="mt-1 w-fit rounded-md border-2 border-ink bg-[#ffd84d] px-2 text-[15px] font-bold tabular-nums">{v.plate}</p>
                <p className="mt-1.5 text-sm text-muted">Chassis {v.chassis}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
