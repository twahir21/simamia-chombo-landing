import { getT, pageMeta } from "../../_i18n/server";
import type { Msg } from "../../_i18n/translate";
import { PageHero } from "../../_components/page-hero";
import { PageShell } from "../../_components/page-shell";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL, Icon, WHATSAPP_URL } from "../../_components/ui";
import { MessageForm } from "./message-form";

export const generateMetadata = () => pageMeta("/mawasiliano", "Wasiliana nasi", "Zungumza na timu ya Simamia Chombo kwa WhatsApp, simu au barua pepe.");

const WAYS: { href: string; icon: typeof Icon.Chat; label: Msg; value: string }[] = [
  { href: WHATSAPP_URL, icon: Icon.Chat, label: "WhatsApp", value: CONTACT_PHONE },
  { href: `tel:${CONTACT_PHONE_TEL}`, icon: Icon.Phone, label: "Piga simu", value: CONTACT_PHONE },
  { href: `mailto:${CONTACT_EMAIL}`, icon: Icon.Mail, label: "Barua pepe", value: CONTACT_EMAIL },
];

export default async function ContactPage() {
  const t = await getT();
  return (
    <PageShell>
      <PageHero field="plain" title={t("Zungumza nasi")} lead={t("Unataka kuanza, umekwama, au una swali? Chagua njia iliyo rahisi kwako.")} />
      <section aria-label={t("Njia za mawasiliano")} className="bg-canvas-2 pb-16 sm:pb-24">
        <ul data-rows className="mx-auto max-w-6xl border-t border-line px-5">
          {WAYS.map((w) => (
            <li key={w.label} className="border-b border-line">
              <a href={w.href} className="group flex flex-wrap items-center gap-x-5 gap-y-1 py-6 sm:py-8">
                <span className="grid size-12 place-items-center rounded-full bg-brand-light text-brand-dark transition-colors group-hover:bg-brand-dark group-hover:text-white"><w.icon className="size-5" /></span>
                <span className="font-display text-2xl sm:text-4xl">{t(w.label)}</span>
                <span className="w-full text-[17px] tabular-nums text-muted transition-colors group-hover:text-brand-dark sm:ml-auto sm:w-auto sm:text-xl">{w.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="andika" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="andika" data-split className="mb-12 max-w-3xl font-display text-[2rem] leading-[1.1] text-balance sm:text-5xl">{t("Andaa ujumbe wa WhatsApp")}</h2>
          <MessageForm />
        </div>
      </section>
    </PageShell>
  );
}
