"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Shared scroll animation for a page (GSAP + ScrollTrigger). Elements opt in with:
 *
 *   data-split              heading rises line by line
 *   data-reveal             panel opens from a clipped edge
 *   data-rows               direct children arrive one after another (lists only)
 *   data-parallax="60"      drifts this many px against the scroll
 *   data-strike             line draws from the left (notebook corrections)
 *   data-draw="x|y"         line scrubs with scroll through its section
 *
 * Content is only hidden by this script, so the page is complete without it.
 * Reduced-motion visitors get the static page.
 */
export function useScrollFx(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    const all = (selector: string) => root.querySelectorAll<HTMLElement>(selector);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      all("[data-split]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 0.9,
              ease: "expo.out",
              stagger: 0.09,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        });
      });

      all("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          clipPath: "inset(14% 6% 14% 6% round 28px)",
          y: 40,
          duration: 1.1,
          ease: "expo.out",
          clearProps: "clipPath,transform",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      all("[data-rows]").forEach((el) => {
        gsap.from(el.children, {
          x: -28,
          opacity: 0,
          duration: 0.7,
          ease: "expo.out",
          stagger: { amount: 0.4 },
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        });
      });

      all("[data-parallax]").forEach((el) => {
        const by = Number(el.dataset.parallax);
        gsap.fromTo(
          el,
          { y: by },
          { y: -by, ease: "none", scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: 0.4 } },
        );
      });

      all("[data-strike]").forEach((el, i) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: "0 50%",
          duration: 0.5,
          ease: "power2.inOut",
          delay: 0.4 + i * 0.25,
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        });
      });

      all("[data-draw]").forEach((el) => {
        const axis = el.dataset.draw === "y" ? "scaleY" : "scaleX";
        gsap.fromTo(
          el,
          { [axis]: 0 },
          {
            [axis]: 1,
            ease: "none",
            transformOrigin: axis === "scaleY" ? "50% 0" : "0 50%",
            scrollTrigger: { trigger: el.closest("section") ?? el, start: "top 70%", end: "bottom 70%", scrub: 0.5 },
          },
        );
      });
    });

    return () => mm.revert();
  }, [ref]);
}
