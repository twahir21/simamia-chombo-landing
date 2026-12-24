"use client";

import { useState } from "react";
import { useT } from "../../_i18n/client";
import type { Msg } from "../../_i18n/translate";
import { Icon, WHATSAPP_URL } from "../../_components/ui";

const TOPICS: Msg[] = ["Nataka kuanza", "Nahitaji msaada", "Swali la malipo", "Jambo lingine"];

/** Builds a WhatsApp message. Nothing is sent from this site: WhatsApp opens with the text. */
export function MessageForm() {
  const t = useT();
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const message = `${t("Habari Simamia Chombo.")}${name.trim() ? ` ${t("Naitwa {name}.", { name: name.trim() })}` : ""} ${t(topic)}.${text.trim() ? ` ${text.trim()}` : ""}`;
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
      <div className="space-y-6">
        <fieldset>
          <legend className="font-semibold">{t("Unataka kuzungumzia nini?")}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {TOPICS.map((x) => (
              <label key={x} className="cursor-pointer">
                <input type="radio" name="mada" checked={topic === x} onChange={() => setTopic(x)} className="peer sr-only" />
                <span className="grid min-h-11 place-items-center rounded-full border border-line px-4 font-medium transition-colors hover:border-brand-dark peer-checked:border-brand-dark peer-checked:bg-brand-dark peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">{t(x)}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block">
          <span className="font-semibold">{t("Jina lako")}</span>
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={60} className="mt-2 h-13 w-full rounded-2xl border border-line px-4 text-lg" />
        </label>
        <label className="block">
          <span className="font-semibold">{t("Ujumbe")}</span>
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} maxLength={500} className="mt-2 w-full rounded-2xl border border-line p-4 text-lg" />
        </label>
      </div>
      <div className="self-start rounded-[2rem] bg-brand-light p-6 sm:p-8">
        <p className="text-ink/75">{t("Ujumbe wako utakuwa hivi:")}</p>
        <p className="mt-3 rounded-2xl rounded-br-md bg-white p-4 leading-relaxed break-words shadow-(--shadow-card)">{message}</p>
        <a href={`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`} className="mt-5 flex min-h-13 items-center justify-center gap-2 rounded-full bg-brand-dark px-6 font-semibold text-white transition-colors hover:bg-brand-deeper">
          <Icon.Chat /> {t("Fungua WhatsApp")}
        </a>
      </div>
    </div>
  );
}
