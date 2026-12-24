"use client";

import { useEffect, useRef, useState } from "react";
import { usePath, useT } from "../_i18n/client";
import Link from "../_i18n/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { FEATURE_LINKS, Icon, LOGIN_URL, NAV_LINKS, REGISTER_URL } from "./ui";
import { LangSwitch } from "./lang-switch";
import { LogoLink } from "./logo-link";
import { getLenis } from "./smooth-scroll";

type Open = "huduma" | "menu" | null;
const EASE = [0.16, 1, 0.3, 1] as const;

export function Nav() {
  const t = useT();
  const pathname = usePath();
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  // Remember the page a menu was opened on: following a link closes it by itself.
  const [menu, setMenu] = useState<{ open: Open; at: string }>({ open: null, at: "" });
  const open = menu.at === pathname ? menu.open : null;
  const headerRef = useRef<HTMLElement>(null);
  const toggle = (which: Exclude<Open, null>) => setMenu({ open: open === which ? null : which, at: pathname });
  const close = () => setMenu({ open: null, at: "" });

  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > 12;
    if (next !== scrolled) setScrolled(next);
  });

  // Close with Escape or a press outside. Lock page scroll while the full mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenu({ open: null, at: "" });
      headerRef.current?.querySelector<HTMLElement>(`[aria-controls="${open === "menu" ? "menyu-simu" : "menyu-huduma"}"]`)?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenu({ open: null, at: "" });
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    const prev = document.body.style.overflow;
    if (open === "menu") {
      getLenis()?.stop();
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
      if (open === "menu") {
        getLenis()?.start();
        document.body.style.overflow = prev;
      }
    };
  }, [open]);

  const solid = scrolled || open !== null;
  const inFeatures = pathname.startsWith("/huduma");
  const link = (active: boolean) => `transition-colors hover:text-brand-dark ${active ? "font-semibold text-brand-dark" : "text-ink/75"}`;

  return (
    <header
      ref={headerRef}
      style={{ viewTransitionName: "site-header" }}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${solid ? "border-line bg-white" : "border-transparent"}`}
    >
      <nav aria-label={t("Urambazaji mkuu")} className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <LogoLink size="lg" onNavigateTop={close} />

        <ul className="hidden items-center gap-5 text-sm xl:flex">
          <li>
            <button
              type="button"
              onClick={() => toggle("huduma")}
              aria-expanded={open === "huduma"}
              aria-controls="menyu-huduma"
              className={`flex min-h-11 cursor-pointer items-center gap-1 ${link(inFeatures)}`}
            >
              {t("Huduma")}
              <Icon.Down className={`size-3.5 transition-transform duration-300 ${open === "huduma" ? "rotate-180" : ""}`} />
            </button>
          </li>
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={pathname === l.href ? "page" : undefined} className={link(pathname === l.href)}>
                {t(l.label)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <LangSwitch />
          <a href={LOGIN_URL} className="hidden rounded-full px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:text-brand-dark sm:block">
            {t("Ingia")}
          </a>
          <motion.a
            href={REGISTER_URL}
            whileTap={{ scale: 0.96 }}
            className="inline-flex h-10 items-center rounded-full bg-brand-dark px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-deeper"
          >
            {t("Jaribu Bure")}
          </motion.a>
          <button
            type="button"
            onClick={() => toggle("menu")}
            aria-expanded={open === "menu"}
            aria-controls="menyu-simu"
            aria-label={t(open === "menu" ? "Funga menyu" : "Fungua menyu")}
            className="ml-1 grid size-11 place-items-center rounded-full text-ink hover:bg-canvas-2 xl:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <motion.path initial={false} animate={{ d: open === "menu" ? "M6 6L18 18" : "M4 8L20 8" }} />
              <motion.path initial={false} animate={{ d: open === "menu" ? "M6 18L18 6" : "M4 16L20 16" }} />
            </svg>
          </button>
        </div>
      </nav>

      {/* How far down the page you are */}
      <motion.div style={{ scaleX: scrollYProgress }} aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-brand" />

      <AnimatePresence>
        {open === "huduma" && (
          <motion.div
            key="huduma"
            id="menyu-huduma"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.2 } }}
            transition={{ duration: 0.45, ease: EASE }}
            className="absolute inset-x-0 top-full hidden border-b border-line bg-white xl:block"
          >
            <div className="mx-auto grid max-w-6xl grid-cols-[1fr_2.6fr] gap-12 px-5 py-8">
              <div>
                <p className="font-display text-2xl leading-tight">{t("Kutoka kutoa chombo hadi deni kuisha")}</p>
                <Link href="/huduma" onClick={close} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-dark hover:underline">
                  {t("Ona huduma zote")} <Icon.Arrow />
                </Link>
              </div>
              <ul className="grid grid-cols-3 gap-x-6 gap-y-1">
                {FEATURE_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={close}
                      aria-current={pathname === l.href ? "page" : undefined}
                      className="block rounded-xl px-3 py-3 transition-colors hover:bg-brand-light aria-[current=page]:bg-brand-light"
                    >
                      <span className="block font-semibold">{t(l.label)}</span>
                      <span className="mt-0.5 block text-sm text-muted">{t(l.hint)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}

        {open === "menu" && (
          <motion.div
            id="menyu-simu"
            key="menu"
            data-lenis-prevent
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.2 } }}
            transition={{ duration: 0.5, ease: EASE }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-white px-5 pb-10 pt-4 xl:hidden"
          >
            <ul>
              {([{ href: "/huduma", label: "Huduma zote" }, ...NAV_LINKS, { href: "/mawasiliano", label: "Wasiliana nasi" }] as const).map((l, i) => (
                <motion.li key={l.href} initial={{ x: -18, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.45, delay: 0.08 + i * 0.035, ease: EASE }}>
                  <Link
                    href={l.href}
                    onClick={close}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className="flex min-h-13 items-center justify-between border-b border-line font-display text-xl aria-[current=page]:text-brand-dark"
                  >
                    {t(l.label)} <Icon.Arrow className="size-4 text-muted" />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <ul className="mt-6 grid grid-cols-2 gap-x-4">
              {FEATURE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={close} className="flex min-h-11 items-center text-[15px] font-medium text-ink/80 aria-[current=page]:text-brand-dark" aria-current={pathname === l.href ? "page" : undefined}>
                    {t(l.label)}
                  </Link>
                </li>
              ))}
            </ul>
            <LangSwitch full className="mt-6" />
            <a href={LOGIN_URL} className="mt-3 flex min-h-12 items-center justify-center rounded-full border border-line font-semibold">
              {t("Ingia kwenye akaunti")}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
