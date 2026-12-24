"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

type Tools = { q: (selector: string) => HTMLElement[]; root: HTMLElement; wide: boolean };

/**
 * Runs GSAP work for one section and cleans it up. Skipped for reduced motion, so the
 * markup must already show the finished picture.
 *
 * Long scenes use `.scene` (tall) + `.scene-stage` (CSS sticky) from globals.css instead of
 * ScrollTrigger's `pin`, which moves DOM nodes that React owns.
 *
 * `build` must be defined outside the component.
 */
export function useGsap(ref: RefObject<HTMLElement | null>, build: (t: Tools) => void) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 1024px)" }, (ctx) => {
      const c = ctx.conditions as { motion: boolean; wide: boolean };
      if (c.motion) build({ q: gsap.utils.selector(root) as Tools["q"], root, wide: c.wide });
    });
    return () => mm.revert();
  }, [ref, build]);
}

/** Timeline scrubbed over the whole height of a `.scene`. */
export const sceneTimeline = (root: HTMLElement) =>
  gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.6 },
  });

export { gsap, ScrollTrigger };
