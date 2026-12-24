"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { getLenis } from "./smooth-scroll";

const PULL = 70; // px
const WAITS = [6000, 12000, 24000]; // ms of stillness before each nudge; the length is the limit per page
const MIN_BELOW = 300; // px that must be left below, or there is nothing worth showing
const SCROLL_KEYS = ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "];

/**
 * Pulls the page up a little and drops it back when a visitor sits still, to show there is
 * more below. It moves the real scroll position, because a transform on the page would break
 * the sticky scenes. Ends for the page once the visitor scrolls or plays with the demo phone.
 * Reduced motion: there is no Lenis instance, so nothing moves.
 */
export function ScrollNudge() {
  const pathname = usePathname();

  useEffect(() => {
    let count = 0;
    let pulling = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const wait = () => {
      clearTimeout(timer);
      if (count < WAITS.length) timer = setTimeout(nudge, WAITS[count]);
    };

    const nudge = () => {
      const lenis = getLenis();
      const busy =
        !lenis ||
        lenis.isStopped ||
        document.hidden ||
        document.activeElement?.matches("input, textarea, select") ||
        document.querySelector("header [aria-expanded='true']");
      if (busy || lenis.limit - lenis.scroll < MIN_BELOW) return wait();

      const from = lenis.scroll;
      count++;
      pulling = true;
      lenis.scrollTo(from + PULL, {
        duration: 0.6,
        easing: gsap.parseEase("power2.out"),
        onComplete: () => {
          if (!pulling) return;
          lenis.scrollTo(from, {
            duration: 0.9,
            easing: gsap.parseEase("bounce.out"),
            onComplete: () => {
              pulling = false;
              wait();
            },
          });
        },
      });
    };

    /** Hold the page where it is, so a press lands on what the visitor aimed at. */
    const hold = () => {
      if (!pulling) return;
      pulling = false;
      const lenis = getLenis();
      // scrollTo(current position) returns early and leaves the animation running.
      lenis?.stop();
      lenis?.start();
    };

    const events = new AbortController();
    const options = { passive: true, capture: true, signal: events.signal };

    // Lenis itself drops the running pull when a wheel or touch scroll starts.
    const end = () => {
      pulling = false;
      clearTimeout(timer);
      events.abort();
    };

    const onPress = (e: Event) => {
      if (!e.isTrusted) return; // the demo phone clicks its own buttons
      hold();
      const scrolls = e instanceof KeyboardEvent && SCROLL_KEYS.includes(e.key);
      if (scrolls || (e.target as Element).closest?.(".phone-frame")) end();
      else wait();
    };

    window.addEventListener("wheel", end, options);
    window.addEventListener("touchmove", end, options);
    window.addEventListener("pointerdown", onPress, options);
    window.addEventListener("keydown", onPress, options);
    window.addEventListener("pointermove", () => { if (!pulling) wait(); }, options);
    wait();

    return () => {
      hold();
      end();
    };
  }, [pathname]);

  return null;
}
