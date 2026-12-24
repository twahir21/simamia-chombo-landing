"use client";

import { useRef } from "react";
import { useT } from "../_i18n/client";
import type { Msg } from "../_i18n/translate";
import { gsap, sceneTimeline, useGsap } from "./scene";
import { STATUS, StatusBadge, type Status } from "./ui";
import { VehicleArt } from "./vehicle-art";

/*
 * The life of one contract as a road: TSh 2,400,000, paid 10,000 a day (240 payments).
 * The bajaji fills with colour as it is paid off, because that is when it changes owner.
 */
const TOTAL = 2_400_000;
const STOPS: { day: Msg; title: Msg; body: Msg; paid: number; status: Status; short?: Msg }[] = [
  { day: "Siku 0", title: "Mkataba unafungwa", body: "Jumla TSh 2,400,000. Malipo ya TSh 10,000 kila siku, mara 240.", paid: 0, status: "ok", short: "Umeanza" },
  { day: "Siku 60", title: "Kila siku inahesabiwa", body: "Unarekodi malipo. Mfumo unapunguza deni na kuangalia tarehe.", paid: 600_000, status: "ok" },
  { day: "Siku 95", title: "Mteja anakosa siku tatu", body: "Hali inabadilika yenyewe. Kilichochelewa ni TSh 30,000, bila faini.", paid: 920_000, status: "late" },
  { day: "Siku 96", title: "Unamtumia ukumbusho", body: "SMS imeandikwa tayari: jina, kiasi na namba ya kulipia.", paid: 920_000, status: "late" },
  { day: "Siku 97", title: "Analipa malimbikizo", body: "Deni linapungua palepale, na hali inarudi kuwa nzuri.", paid: 970_000, status: "ok" },
  { day: "Siku 240", title: "Chombo ni cha mteja", body: "Deni limeisha. Mkataba unakamilika wenyewe.", paid: TOTAL, status: "done" },
];
const LAST = STOPS.length - 1;

function build({ q, root }: Parameters<Parameters<typeof useGsap>[1]>[0]) {
  const world = q("[data-world]")[0];
  const fill = q("[data-fill]")[0];
  const paidEl = q("[data-paid]")[0];
  const bar = q("[data-bar]")[0];
  const badges = q("[data-badge]");
  const cards = q("[data-stop]");
  const meter = { paid: 0 };
  const step = () => cards[1].offsetLeft - cards[0].offsetLeft;

  const show = () => {
    const part = meter.paid / TOTAL;
    paidEl.textContent = Math.round(meter.paid / 10_000) * 10_000 === 0 ? "0" : (Math.round(meter.paid / 10_000) * 10_000).toLocaleString("en-US");
    bar.style.transform = `scaleX(${part})`;
    fill.style.clipPath = `inset(-10% ${100 - part * 100}% -10% 0)`;
  };
  show();
  gsap.set(q("[data-wheel]"), { transformOrigin: "50% 50%" });
  gsap.set(badges.slice(1), { autoAlpha: 0 });
  gsap.set(cards.slice(1), { opacity: 0.25 });

  const tl = sceneTimeline(root);
  STOPS.forEach((s, i) => {
    if (i === 0) return;
    const at = i - 1;
    // Slow down into each stop, like a rider would.
    tl.to(world, { x: () => -step() * i, duration: 0.8, ease: "power1.inOut" }, at)
      .to(q("[data-wheel]"), { rotation: 540 * i, duration: 0.8, ease: "power1.inOut" }, at)
      .to(meter, { paid: s.paid, duration: 0.8, ease: "power1.inOut", onUpdate: show }, at)
      .to(cards[i - 1], { opacity: 0.25, duration: 0.25 }, at + 0.2)
      .to(cards[i], { opacity: 1, duration: 0.25 }, at + 0.5)
      .to(badges[i - 1], { autoAlpha: 0, duration: 0.05 }, at + 0.55)
      .to(badges[i], { autoAlpha: 1, duration: 0.05 }, at + 0.6);
  });
  tl.to(q("[data-hills]"), { xPercent: -28, duration: LAST }, 0)
    .to(q("[data-lane]"), { x: () => -step() * LAST, duration: LAST }, 0)
    .to({}, { duration: 0.35 });
}

export function Journey() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, build);
  return (
    <section ref={ref} aria-labelledby="safari" className="scene bg-night text-white [--scene:340svh]">
      <div className="scene-stage flex flex-col">
        <div className="mx-auto grid grid-cols-1 w-full max-w-6xl gap-5 px-5 pt-20 sm:pt-24 short:pt-[4.5rem] short:gap-3 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 id="safari" className="font-display text-[1.9rem] leading-[1.08] text-balance sm:text-5xl">
            {t("Safari ya mkataba mmoja, kutoka siku ya kwanza")}
          </h2>
          <div className="motion-reduce:hidden" aria-hidden="true">
            <div className="flex items-end justify-between gap-3">
              <p className="tabular-nums">
                <span className="text-sm text-white/65">{t("Imelipwa TSh")}</span>{" "}
                <span data-paid className="block text-3xl font-bold sm:text-4xl">2,400,000</span>
              </p>
              <span className="relative grid justify-items-end">
                {STOPS.map((s) => (
                  <span key={s.day} data-badge className="[grid-area:1/1]">
                    <StatusBadge status={s.status} short={t(s.short ?? STATUS[s.status].label)} className="!px-3 !py-1 !text-[13px]" />
                  </span>
                ))}
              </span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15">
              <div data-bar className="h-full origin-left bg-brand-mint" />
            </div>
          </div>
        </div>

        <div className="relative mt-auto h-[64%] motion-reduce:mt-12 motion-reduce:h-auto">
          <svg data-hills viewBox="0 0 2400 300" preserveAspectRatio="none" className="absolute bottom-24 left-0 h-[78%] w-[260%] motion-reduce:hidden sm:w-[170%]" aria-hidden="true">
            <path d="M0 300V190Q160 90 330 170T700 150Q880 40 1080 150T1500 130Q1680 60 1860 160T2400 110V300Z" fill="#112925" />
            <path d="M0 300V240Q220 170 420 230T900 215Q1120 150 1330 225T1830 205Q2080 160 2400 230V300Z" fill="#16352f" />
          </svg>

          <ol data-world className="absolute bottom-52 left-5 flex motion-reduce:static motion-reduce:mx-auto motion-reduce:grid motion-reduce:max-w-6xl motion-reduce:gap-8 motion-reduce:px-5 sm:bottom-60 sm:left-[max(1.25rem,calc(50vw-36rem+1.25rem))] motion-reduce:lg:grid-cols-3 lg:bottom-72 short:bottom-32 short:sm:bottom-44 short:lg:bottom-52">
            {STOPS.map((s) => (
              <li key={s.day} data-stop className="w-[86vw] shrink-0 pr-8 motion-reduce:w-auto! sm:w-[30rem] lg:w-[38rem]">
                <p className="inline-block rounded-md bg-white px-2.5 py-1 text-sm font-bold tabular-nums text-night">{t(s.day)}</p>
                <h3 className="mt-3 short:mt-2 font-display text-2xl sm:text-[2rem]">{t(s.title)}</h3>
                <p className="mt-2 max-w-sm leading-relaxed text-white/75">{t(s.body)}</p>
              </li>
            ))}
          </ol>

          <div className="absolute inset-x-0 bottom-0 h-24 short:h-16 bg-[#223d38] motion-reduce:hidden" aria-hidden="true">
            <div data-lane className="absolute left-0 top-1/2 h-1.5 w-[4400px] bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0.55)_0_60px,transparent_60px_120px)]" />
          </div>
          <div className="absolute bottom-10 short:bottom-6 left-5 w-52 [--va-dark:#050f0d] [--va-stroke:rgb(5_15_13/0.4)] [--va-body:var(--color-brand-mint)] motion-reduce:hidden sm:left-[max(1.25rem,calc(50vw-36rem+1.25rem))] sm:w-64 lg:w-[23rem] short:w-36 short:sm:w-52 short:lg:w-60" aria-hidden="true">
            <VehicleArt kind="Bajaji" line className="text-white/75" />
            <div data-fill className="absolute inset-0">
              <VehicleArt kind="Bajaji" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
