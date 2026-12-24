"use client";

import { usePath, useT } from "../_i18n/client";
import { localPath, type Lang } from "../_i18n/translate";

const LANGS: { id: Lang; name: string }[] = [
  { id: "sw", name: "Kiswahili" },
  { id: "en", name: "English" },
];

/**
 * Same page in the other language. Plain links on purpose: a full load also updates <html lang>.
 * The compact form shows only the other language on the smallest screens.
 */
export function LangSwitch({ full, className = "" }: { full?: boolean; className?: string }) {
  const t = useT();
  const path = usePath();
  return (
    <div role="group" aria-label={t("Lugha")} className={`flex rounded-full border border-line bg-white p-0.5 ${className}`}>
      {LANGS.map(({ id, name }) => {
        const active = id === t.lang;
        return (
          <a
            key={id}
            href={localPath(path, id)}
            suppressHydrationWarning // the 404 page is prerendered at another address
            hrefLang={id}
            lang={id}
            aria-label={full ? undefined : name}
            aria-current={active ? "true" : undefined}
            className={`grid place-items-center rounded-full font-semibold transition-colors ${full ? "min-h-11 flex-1 text-[15px]" : "h-9 min-w-9 px-2 text-xs"} ${
              active ? `bg-brand-light text-brand-dark ${full ? "" : "max-sm:hidden"}` : "text-ink/75 hover:text-brand-dark"
            }`}
          >
            {full ? name : id.toUpperCase()}
          </a>
        );
      })}
    </div>
  );
}

/** Text link to the current page in another language. */
export function LangLink({ lang, children }: { lang: Lang; children: string }) {
  return (
    <a href={localPath(usePath(), lang)} hrefLang={lang} className="font-semibold text-brand-dark hover:underline">
      {children}
    </a>
  );
}
