"use client";

import { createContext, use, useMemo, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { barePath, makeT, type Dict, type Lang, type T } from "./translate";

const Context = createContext<T>(makeT("sw"));

/** The layout passes `dict` for English only, so Swahili pages do not download it. */
export function LangProvider({ lang, dict, children }: { lang: Lang; dict?: Dict; children: ReactNode }) {
  const t = useMemo(() => makeT(lang, dict), [lang, dict]);
  return <Context value={t}>{children}</Context>;
}

/** Translator for Client Components. Server Components use `getT`. */
export const useT = () => use(Context);

/** Current page without its language, such as "/bei". */
export const usePath = () => barePath(usePathname());
