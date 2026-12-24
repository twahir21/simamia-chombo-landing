import type { EN } from "./en";

export type Lang = "sw" | "en";
/** Swahili text that has an English entry in en.ts. */
export type Msg = keyof typeof EN;
export type Dict = Record<Msg, string>;
type Vars = Record<string, string | number>;

/**
 * Text is looked up by its Swahili wording. `{name}` is replaced from `vars`, and
 * `{name:day|days}` picks the singular when that value is 1.
 */
export function makeT(lang: Lang, dict?: Dict) {
  const t = (msg: Msg, vars: Vars = {}) =>
    (dict ? dict[msg] : msg).replace(/\{(\w+)(?::([^|}]*)\|([^}]*))?\}/g, (_, name: string, one?: string, many?: string) =>
      one === undefined ? String(vars[name]) : String(vars[name]) === "1" ? one : many!,
    );
  return Object.assign(t, { lang });
}
export type T = ReturnType<typeof makeT>;

/** Address of a page in a language: Swahili has no prefix. Other links are returned as they are. */
export const localPath = (path: string, lang: Lang) =>
  lang === "sw" || !path.startsWith("/") ? path : path === "/" ? "/en" : `/en${path}`;

/** A pathname without its language. Prerendering sees the internal `/sw` prefix, the browser does not. */
export const barePath = (pathname: string) => pathname.replace(/^\/(sw|en)(?=\/|$)/, "") || "/";
