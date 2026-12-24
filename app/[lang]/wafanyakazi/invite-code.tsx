"use client";

import { useRef } from "react";
import { useT } from "../../_i18n/client";
import { gsap, useGsap } from "../../_components/scene";

const CODE = "K7P29Q";
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

// Each character rolls through letters before it stops, left to right.
function build({ q, root }: Parameters<Parameters<typeof useGsap>[1]>[0]) {
  q("[data-char]").forEach((el, i) => {
    const roll = { n: 0 };
    const steps = 10 + i * 5;
    gsap.to(roll, {
      n: steps,
      duration: 0.7 + i * 0.22,
      ease: "power2.out",
      onUpdate: () => { el.textContent = roll.n >= steps ? CODE[i] : LETTERS[(Math.floor(roll.n) * 7 + i * 5) % LETTERS.length]; },
      scrollTrigger: { trigger: root, start: "top 65%", once: true },
    });
  });
}

export function InviteCode() {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  useGsap(ref, build);
  return (
    <div ref={ref} role="img" aria-label={t("Mfano wa code ya mfanyakazi: K7P-29Q")} className="flex items-center gap-1.5 sm:gap-3">
      {[...CODE].map((c, i) => (
        <span key={i} className={`grid h-16 w-11 place-items-center rounded-xl bg-white font-display text-3xl text-brand-deeper sm:h-28 sm:w-20 sm:rounded-2xl sm:text-6xl ${i === 3 ? "ml-2 sm:ml-5" : ""}`}>
          <span data-char>{c}</span>
        </span>
      ))}
    </div>
  );
}
