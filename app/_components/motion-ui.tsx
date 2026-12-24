"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useT } from "../_i18n/client";
import { localPath } from "../_i18n/translate";
import { motion } from "motion/react";

const MotionLink = motion.create(Link);

type CtaProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light" | "ghost-light";
  className?: string;
};

const variants = {
  primary:
    "bg-brand-dark text-white shadow-[0_8px_24px_-8px_rgb(8_125_109/0.55)] hover:bg-brand-deeper",
  secondary: "border border-line bg-white text-ink hover:border-brand/40 hover:text-brand-dark",
  light: "bg-white text-brand-deeper hover:bg-brand-light",
  "ghost-light": "border border-white/25 text-white hover:bg-white/10",
};

/** Call-to-action link with Motion hover/press feedback. */
export function Cta({ href, children, variant = "primary", className = "" }: CtaProps) {
  const t = useT();
  // Pages of this site use the router; the app, WhatsApp and #anchors are plain links.
  const Tag = href.startsWith("/") ? MotionLink : motion.a;
  return (
    <Tag
      href={localPath(href, t.lang)}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </Tag>
  );
}
