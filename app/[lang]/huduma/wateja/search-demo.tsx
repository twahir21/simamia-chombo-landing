"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useT } from "../../../_i18n/client";
import { financials, initialState } from "../../../_components/demo/state";
import { Icon, STATUS, StatusBadge } from "../../../_components/ui";

const PEOPLE = initialState().contracts;
const TRY = ["Neema", "Elia", "0756"];

/** Same search as the app: customer name, guarantor name or phone digits. */
export function SearchDemo() {
  const t = useT();
  const [query, setQuery] = useState("");
  const text = query.trim().toLowerCase();
  const digits = query.replace(/\D/g, "");
  const found = PEOPLE.filter(
    (p) => !text || `${p.name} ${p.guarantor}`.toLowerCase().includes(text) || (digits.length > 0 && p.phone.replace(/\D/g, "").includes(digits)),
  );
  return (
    <div>
      <label htmlFor="tafuta" className="font-semibold">{t("Tafuta mteja kwenye demo hii")}</label>
      <div className="relative mt-2">
        <Icon.Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input
          id="tafuta"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("Jina, mdhamini au simu")}
          className="h-14 w-full rounded-2xl border border-line bg-white pl-12 pr-4 text-lg placeholder:text-muted"
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {TRY.map((x) => (
          <button key={x} type="button" onClick={() => setQuery(x)} className="min-h-11 rounded-full border border-line bg-white px-4 text-sm font-medium transition-colors hover:border-brand-dark hover:text-brand-dark">
            {x}
          </button>
        ))}
      </div>
      <p role="status" className="mt-5 text-sm text-muted">
        {found.length === 0 ? t("Hakuna kilichopatikana. Jaribu jina lingine.") : t("Wateja {n} kati ya {total}", { n: found.length, total: PEOPLE.length })}
      </p>
      <ul className="mt-2 min-h-[27rem]">
        <AnimatePresence initial={false} mode="popLayout">
          {found.map((p) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-between gap-3 border-b border-line bg-canvas-2 py-3.5"
            >
              <span className="min-w-0">
                <span className="block truncate font-semibold">{p.name}</span>
                <span className="block truncate text-sm tabular-nums text-muted">{p.phone} · {t("Mdhamini")}: {p.guarantor}</span>
              </span>
              <StatusBadge status={financials(p).status} short={t(STATUS[financials(p).status].label)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
