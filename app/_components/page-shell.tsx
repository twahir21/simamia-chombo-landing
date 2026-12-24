"use client";

import { useRef, ViewTransition, type ReactNode } from "react";
import { useScrollFx } from "./scroll-fx";

/** Wraps the content of every page: route transition plus the shared scroll animation. */
export function PageShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollFx(ref);
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div ref={ref}>{children}</div>
    </ViewTransition>
  );
}
