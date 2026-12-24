"use client";

import { useRef } from "react";
import { useT } from "../../../_i18n/client";
import { sceneTimeline, useGsap } from "../../../_components/scene";
import { Icon } from "../../../_components/ui";

// The call to the customer fails; the line carries on to the guarantor.
function build({ q, root }: Parameters<Parameters<typeof useGsap>[1]>[0]) {
  sceneTimeline(root)
    .from(q("[data-link='1']"), { clipPath: "inset(0 0 100% 0)", duration: 0.5 }, 0.1)
    .from(q("[data-node='2']"), { autoAlpha: 0, y: 30, duration: 0.4, ease: "power2.out" }, 0.5)
    .from(q("[data-missed]"), { autoAlpha: 0, scale: 0.8, duration: 0.25, ease: "power2.out" }, 0.95)
    .from(q("[data-link='2']"), { clipPath: "inset(0 0 100% 0)", duration: 0.5 }, 1.25)
    .from(q("[data-node='3']"), { autoAlpha: 0, y: 30, duration: 0.4, ease: "power2.out" }, 1.65)
    .from(q("[data-answered]"), { autoAlpha: 0, scale: 0.8, duration: 0.25, ease: "power2.out" }, 2.1)
    .to({}, { duration: 0.4 });
}

function Person({ initials, name, role, children }: { initials: string; name: string; role: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 max-[359px]:gap-3">
      <span className="grid size-14 short:max-sm:size-12 shrink-0 place-items-center rounded-full bg-white text-lg font-bold text-brand-deeper sm:size-16">{initials}</span>
      <div className="min-w-0 flex-1">
        <p className="text-lg font-semibold sm:text-xl">{name}</p>
        <p className="text-white/80 max-[359px]:text-sm">{role}</p>
      </div>
      {children}
    </div>
  );
}

const line = "my-2 ml-7 block h-14 w-0 border-l-[3px] border-dashed border-white/60 sm:ml-8 sm:h-20 short:max-sm:my-1 short:max-sm:h-6";

export function CallChain() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, build);
  return (
    <section ref={ref} aria-labelledby="mdhamini" className="scene bg-brand-deeper text-white [--scene:260svh]">
      <div className="scene-stage flex items-center">
        <div className="mx-auto grid grid-cols-1 w-full max-w-6xl gap-10 short:gap-5 px-5 pt-16 lg:grid-cols-2 lg:items-center lg:gap-20 lg:pt-0">
          <div>
            <h2 id="mdhamini" className="font-display text-[1.9rem] leading-[1.1] text-balance sm:text-5xl">{t("Mteja hapokei? Mdhamini yuko mguso mmoja mbali.")}</h2>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-white/85 sm:text-lg">
              {t("Unapomsajili mteja, unaweka jina, simu na mahali alipo mdhamini wake. Hutafuti namba kwenye karatasi.")}
            </p>
          </div>
          <div>
            <Person initials="W" name={t("Wewe")} role="Boss, Simamia Motors" />
            <span data-link="1" className={line} aria-hidden="true" />
            <div data-node="2">
              <Person initials="BM" name="Baraka Mushi" role={`${t("Mteja")} · 0688 *** 317`}>
                <span data-missed className="flex items-center gap-1.5 rounded-full bg-unpaid px-3 py-1.5 text-sm font-semibold"><Icon.X className="size-3.5" />{t("Hapokei")}</span>
              </Person>
            </div>
            <span data-link="2" className={line} aria-hidden="true" />
            <div data-node="3">
              <Person initials="EM" name="Elia Mushi" role={`${t("Mdhamini")} · 0754 *** 210`}>
                <span data-answered className="flex items-center gap-1.5 rounded-full bg-brand-mint px-3 py-1.5 text-sm font-semibold text-night"><Icon.Phone className="size-3.5" />{t("Amepokea")}</span>
              </Person>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
