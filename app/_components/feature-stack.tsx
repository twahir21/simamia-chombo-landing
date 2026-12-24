"use client";

import { useRef } from "react";
import { useT } from "../_i18n/client";
import Link from "../_i18n/link";
import { StaticPhone } from "./demo/static-phone";
import { FEATURES } from "./features-data";
import { gsap, useGsap } from "./scene";
import { Icon } from "./ui";

const FIELDS = [
  "bg-brand-dark text-white",
  "bg-late-bg",
  "bg-night text-white",
  "bg-brand-mint",
  "bg-unpaid text-white",
  "bg-brand-light",
];

// Each panel sinks back as the next one covers it.
function build({ q }: Parameters<Parameters<typeof useGsap>[1]>[0]) {
  const panels = q("[data-panel]");
  panels.slice(0, -1).forEach((panel, i) => {
    gsap.to(panel.firstElementChild, {
      scale: 0.92,
      ease: "none",
      scrollTrigger: { trigger: panels[i + 1], start: "top bottom", end: "top 15%", scrub: true },
    });
  });
  q("[data-device]").forEach((device) => {
    gsap.from(device, {
      y: 160,
      rotate: 5,
      ease: "none",
      scrollTrigger: { trigger: device.closest("[data-panel]"), start: "top bottom", end: "top 15%", scrub: 0.5 },
    });
  });
}

/** The six features as large panels that stack on each other while scrolling. */
export function FeatureStack() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, build);
  return (
    <section ref={ref} aria-label={t("Huduma zote")} className="bg-canvas-2 px-3 pb-24 pt-6 sm:px-5">
      {FEATURES.map((f, i) => (
        <article key={f.href} data-panel className="sticky mx-auto max-w-6xl pb-5 motion-reduce:static" style={{ top: `${76 + i * 10}px` }}>
          <div className={`grid min-h-[34rem] origin-top overflow-hidden rounded-[2rem] sm:grid-cols-[1.1fr_1fr] sm:gap-6 ${FIELDS[i]}`}>
            <div className="flex flex-col items-start p-7 sm:justify-between sm:p-12">
              <h2 className="font-display text-[2.2rem] leading-[1.05] text-balance sm:text-6xl">{t(f.title)}</h2>
              <div>
                <p className="mt-4 max-w-md text-[17px] leading-relaxed opacity-90">{t(f.body)}</p>
                <Link
                  href={f.href}
                  className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-ink transition-colors hover:bg-brand-light"
                >
                  {t("Fungua {name}", { name: t(f.title) })} <Icon.Arrow />
                </Link>
              </div>
            </div>
            <div className="flex h-72 justify-center overflow-hidden sm:h-auto sm:pt-14">
              <div data-device>
                <StaticPhone start={f.start} />
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
