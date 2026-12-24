"use client";

import { useState } from "react";
import { useT } from "../_i18n/client";
import Link from "../_i18n/link";
import { AnimatePresence, motion } from "motion/react";
import { StaticPhone } from "./demo/static-phone";
import { FEATURES } from "./features-data";
import { Icon } from "./ui";

/** Big list of the feature pages. On wide screens the phone shows the one you point at. */
export function FeatureIndex() {
  const t = useT();
  const [active, setActive] = useState(0);
  return (
    <section aria-labelledby="huduma" className="overflow-clip bg-white py-24 sm:py-32">
      <div className="mx-auto grid grid-cols-1 max-w-6xl gap-x-16 px-5 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h2 id="huduma" data-split className="font-display text-[2.1rem] leading-[1.1] text-balance sm:text-5xl">
            {t("Kila hatua ya mkataba ina mahali pake")}
          </h2>
          <ul data-rows className="mt-10 border-t border-line">
            {FEATURES.map((f, i) => (
              <li key={f.href} className="border-b border-line">
                <Link
                  href={f.href}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-center justify-between gap-6 py-5"
                >
                  <span>
                    <span className={`block font-display text-2xl transition-colors duration-300 sm:text-[1.9rem] ${i === active ? "lg:text-brand-dark" : ""}`}>{t(f.title)}</span>
                    <span className="mt-1.5 block max-w-md leading-relaxed text-muted">{t(f.body)}</span>
                  </span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-brand-dark group-hover:bg-brand-dark group-hover:text-white">
                    <Icon.Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative hidden lg:block">
          <div className="sticky top-28 grid justify-items-center rounded-[2rem] bg-brand-light pt-14">
            <div className="h-[500px] overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <StaticPhone start={FEATURES[active].start} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
