"use client";

import type { MouseEvent } from "react";
import { usePath, useT } from "../_i18n/client";
import Link from "../_i18n/link";
import { Logo } from "./ui";
import { getLenis } from "./smooth-scroll";

/** Logo that opens the home page, or glides back to the top when already there. */
export function LogoLink({ onNavigateTop, size }: { onNavigateTop?: () => void; size?: "md" | "lg" }) {
  const t = useT();
  const pathname = usePath();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Leave open-in-new-tab clicks and links from other pages to the browser and Next.js.
    if (pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateTop?.();
    const lenis = getLenis();
    if (lenis) {
      // The mobile menu stops Lenis. Start it first: a later start() would cancel the glide.
      lenis.start();
      lenis.scrollTo(0);
    } else {
      window.scrollTo(0, 0);
    }
  };

  return (
    <Link href="/" onClick={onClick} aria-label={t("Simamia Chombo, ukurasa wa mwanzo")} className="inline-block rounded-lg">
      <Logo size={size} />
    </Link>
  );
}
