import { getT } from "../_i18n/server";
import type { Msg } from "../_i18n/translate";
import { STATUS, type Status } from "./ui";

type Cell = 1 | 0 | -1 | null; // paid, partly paid, missed, upcoming

const items: { status: Status; rule: Msg; meaning: Msg; cells: Cell[] }[] = [
  {
    status: "ok",
    rule: "Hana malipo yaliyochelewa.",
    meaning: "Kila kipindi kilichopita kimelipwa. Hakuna cha kufanya.",
    cells: [1, 1, 1, 1, 1, 1, 1, 1, null, null, null, null],
  },
  {
    status: "late",
    rule: "Ana kiasi kilichochelewa, ingawa amewahi kulipa.",
    meaning: "Mtumie ukumbusho au mpigie simu kabla deni halijakua.",
    cells: [1, 1, 1, 0, 1, -1, -1, 1, null, null, null, null],
  },
  {
    status: "none",
    rule: "Hajalipa chochote, na kipindi kimoja au zaidi kimepita.",
    meaning: "Mkataba umeanza lakini hakuna malipo. Fuatilia mapema.",
    cells: [-1, -1, -1, null, null, null, null, null, null, null, null, null],
  },
  {
    status: "risk",
    rule: "Vipindi vilivyokosa vimefika kikomo: siku 7, wiki 3 au miezi 2.",
    meaning: "Boss anaona mara moja, na anaweza kuamua kuchukua chombo.",
    cells: [1, 1, -1, -1, -1, -1, -1, -1, -1, null, null, null],
  },
  {
    status: "done",
    rule: "Amelipa jumla yote ya mkataba.",
    meaning: "Mkataba unakamilika wenyewe na chombo kinakuwa cha mteja.",
    cells: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  },
];

const cellClass = (c: Cell) =>
  c === 1
    ? "bg-brand"
    : c === 0
      ? "bg-[linear-gradient(90deg,var(--color-brand)_50%,rgb(255_255_255/0.12)_50%)]"
      : c === -1
        ? "bg-[#f0786a]"
        : "bg-white/[0.06] ring-1 ring-white/10";

export async function Statuses() {
  const t = await getT();
  return (
    <section id="hali" aria-labelledby="hali-kichwa" className="scroll-mt-16 bg-night py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 id="hali-kichwa" data-split className="font-display text-[2rem] leading-[1.1] text-balance sm:text-[2.6rem]">
            {t("Hali tano. Unajua cha kufanya kwa kila mteja.")}
          </h2>
          <p className="text-[17px] leading-relaxed text-white/70 text-pretty">
            {t("Kila mteja anapewa hali kulingana na malipo yake halisi. Huna haja ya kupiga hesabu au kukumbuka nani alisema nini.")}
          </p>
        </div>

        <ul data-rows className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {items.map((it) => {
            const s = STATUS[it.status];
            return (
              <li key={it.status} className="grid grid-cols-1 gap-x-8 gap-y-4 py-6 md:grid-cols-[11rem_1fr] lg:grid-cols-[11rem_15rem_1fr] lg:items-center">
                <div>
                  <span className={`inline-block rounded-full px-3 py-1 text-[13px] font-semibold ${s.className}`}>{t(s.label)}</span>
                  {/* The app shows the Swahili name. */}
                  {t.lang === "en" && <span lang="sw" className="mt-1.5 block text-[13px] text-white/65">{s.label}</span>}
                </div>
                <div className="grid max-w-xs grid-cols-12 gap-1" aria-hidden="true">
                  {it.cells.map((c, j) => (
                    <span key={j} className={`h-6 rounded ${cellClass(c)}`} />
                  ))}
                </div>
                <div className="md:col-span-2 lg:col-span-1">
                  <p className="font-semibold leading-snug">{t(it.rule)}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/70">{t(it.meaning)}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/65" aria-hidden="true">
          <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-sm bg-brand" />{t("Kipindi kimelipwa")}</span>
          <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-sm bg-[linear-gradient(90deg,var(--color-brand)_50%,rgb(255_255_255/0.12)_50%)]" />{t("Nusu")}</span>
          <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-sm bg-[#f0786a]" />{t("Kipindi kimekosa")}</span>
          <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-sm bg-white/10" />{t("Kipindi kinakuja")}</span>
        </div>
      </div>
    </section>
  );
}
