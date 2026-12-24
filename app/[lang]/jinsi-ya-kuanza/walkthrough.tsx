"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useT } from "../../_i18n/client";
import type { Msg } from "../../_i18n/translate";
import { PhoneFrame } from "../../_components/demo/phone";
import { AppHeader } from "../../_components/demo/screens";
import { TRIAL_DAYS } from "../../_components/pricing-data";
import { Icon, StatusBadge } from "../../_components/ui";
import { VehicleArt } from "../../_components/vehicle-art";

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-white px-3 py-2.5">
      <p className="text-[11px] text-muted">{label}</p>
      <p className="text-[13.5px] font-medium">{value}</p>
    </div>
  );
}
const Fake = ({ children }: { children: ReactNode }) => <p className="rounded-xl bg-brand-dark py-3 text-center text-[13px] font-semibold text-white">{children}</p>;

const STEPS: { title: Msg; body: Msg; screen: ReactNode }[] = [
  {
    title: "Fungua akaunti ya Boss",
    body: "Jisajili kwa namba ya simu na jina la biashara yako. Siku {days} za kwanza ni bure.",
    screen: (
      <>
        <p className="text-[19px] font-bold">Mimi ni Boss</p>
        <Field label="Jina la biashara" value="Simamia Motors" />
        <Field label="Jina lako" value="Hamisi Rajabu" />
        <Field label="Barua pepe" value="hamisi@mfano.co.tz" />
        <Field label="Nenosiri" value="••••••••••" />
        <Fake>Fungua akaunti</Fake>
      </>
    ),
  },
  {
    title: "Weka namba za kupokea malipo",
    body: "Airtel Money, NMB au nyingine. App inaziweka kwenye SMS za ukumbusho ili mteja ajue pa kulipa.",
    screen: (
      <>
        <p className="text-[19px] font-bold">Njia za kupokea malipo</p>
        <Field label="Airtel Money" value="0712 *** 678 · Simamia Motors" />
        <Field label="NMB" value="2041 **** 118 · Simamia Motors" />
        <Field label="Fedha taslimu" value="Ofisini" />
        <Fake>Ongeza njia</Fake>
      </>
    ),
  },
  {
    title: "Sajili vyombo na wateja",
    body: "Chombo kinahitaji aina, chassis na namba ya usajili. Mteja anahitaji jina, simu na mdhamini.",
    screen: (
      <>
        <p className="text-[19px] font-bold">Sajili chombo</p>
        <div className="rounded-xl bg-white p-6"><VehicleArt kind="Bajaji" /></div>
        <Field label="Namba ya usajili" value="T 915 DFR" />
        <Field label="Namba ya chassis" value="MD2A45…08" />
        <Fake>Hifadhi chombo</Fake>
      </>
    ),
  },
  {
    title: "Funga mkataba",
    body: "Chagua mteja na chombo, weka jumla na kiasi cha kila malipo. Ona idadi ya malipo kabla ya kuhifadhi.",
    screen: (
      <>
        <p className="text-[19px] font-bold">Mkataba mpya</p>
        <Field label="Mteja" value="Neema Mollel" />
        <Field label="Jumla atakayolipa" value="TSh 1,940,000" />
        <Field label="Kila siku" value="TSh 20,000" />
        <p className="rounded-xl bg-brand-light px-3 py-2.5 text-[13px] text-brand-dark">Malipo <b>97</b> kabla ya deni kuisha</p>
        <Fake>Hifadhi mkataba</Fake>
      </>
    ),
  },
  {
    title: "Pokea malipo ya kwanza",
    body: "Rekodi, na hali ya mteja inaonekana mara moja. Kuanzia hapa, mfumo unahesabu.",
    screen: (
      <>
        <span className="mt-6 grid size-14 place-items-center rounded-full bg-ok-bg text-ok"><Icon.Check className="size-6" /></span>
        <p className="text-[19px] font-bold">Malipo yamehifadhiwa</p>
        <Field label="Kiasi" value="TSh 20,000" />
        <Field label="Deni lililobaki" value="TSh 1,920,000" />
        <div className="flex items-center justify-between px-1 pt-1 text-[13px]">Neema Mollel <StatusBadge status="ok" /></div>
      </>
    ),
  },
];

/** Steps scroll past while one phone stays and changes screen. */
export function Walkthrough() {
  const t = useT();
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 55%", "end 55%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const items = listRef.current?.children;
    if (!items) return;
    // A step is active while it crosses the middle of the screen.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.index))),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    [...items].forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="mx-auto grid grid-cols-1 max-w-6xl px-5 lg:grid-cols-[1fr_21rem] lg:gap-20">
      <div className="relative">
        <div className="absolute bottom-0 left-[1.35rem] top-0 w-1 rounded-full bg-line" aria-hidden="true">
          <motion.div style={{ scaleY: line }} className="h-full w-full origin-top rounded-full bg-brand-dark" />
        </div>
        <ol ref={listRef}>
          {STEPS.map((s, i) => (
            <li key={s.title} data-index={i} className="relative flex flex-col justify-center py-14 pl-20 lg:min-h-[78svh] lg:py-0 lg:pl-24">
              <span className={`absolute left-0 top-14 grid size-12 place-items-center rounded-full border-4 border-white text-lg font-bold transition-colors duration-300 lg:top-1/2 lg:-translate-y-1/2 ${i <= active ? "bg-brand-dark text-white" : "bg-line text-ink"}`}>{i + 1}</span>
              <h2 className={`font-display text-[1.8rem] leading-[1.1] transition-colors duration-300 sm:text-5xl ${i === active ? "text-ink" : "lg:text-muted"}`}>{t(s.title)}</h2>
              <p className="mt-4 max-w-md text-[17px] leading-relaxed text-muted">{t(s.body, { days: TRIAL_DAYS })}</p>
              <div inert aria-hidden="true" lang="sw" className="mt-7 space-y-2.5 rounded-3xl bg-canvas-2 p-4 lg:hidden">{s.screen}</div>
            </li>
          ))}
        </ol>
      </div>
      <div className="hidden lg:block" aria-hidden="true">
        <div className="sticky top-[calc(50svh-17rem)] h-fit" inert>
          <PhoneFrame>
            <AppHeader />
            <div className="relative flex-1 overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  initial={{ y: "35%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-12%", opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 space-y-2.5 bg-canvas-2 p-4"
                >
                  {STEPS[active].screen}
                </motion.div>
              </AnimatePresence>
            </div>
          </PhoneFrame>
        </div>
      </div>
    </div>
  );
}
