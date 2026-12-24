import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang as rootLang } from "next/root-params";
import { EN } from "./en";
import { localPath, makeT, type Lang, type Msg } from "./translate";

export async function getLang(): Promise<Lang> {
  const lang = await rootLang();
  if (lang !== "sw" && lang !== "en") notFound();
  return lang;
}

/** Translator for Server Components. Client Components use `useT`. */
export async function getT() {
  const lang = await getLang();
  return makeT(lang, lang === "en" ? EN : undefined);
}

/** Title, description and the addresses of both languages for one page. */
export async function pageMeta(path: string, title?: Msg, description?: Msg, vars?: Record<string, string | number>): Promise<Metadata> {
  const t = await getT();
  return {
    ...(title && { title: t(title, vars) }),
    ...(description && { description: t(description, vars) }),
    alternates: {
      canonical: localPath(path, t.lang),
      languages: { sw: path, en: localPath(path, "en"), "x-default": path },
    },
  };
}
