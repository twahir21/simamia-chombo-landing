import Link from "../../_i18n/link";
import { getT, pageMeta } from "../../_i18n/server";
import type { Msg } from "../../_i18n/translate";
import { PageHero } from "../../_components/page-hero";
import { PageShell } from "../../_components/page-shell";
import { CONTACT_PHONE_TEL, Icon, WHATSAPP_URL } from "../../_components/ui";

export const generateMetadata = () => pageMeta("/msaada", "Kituo cha msaada", "Pata msaada wa Simamia Chombo: jinsi ya kuanza, majibu ya maswali, WhatsApp na simu.");

const TOPICS: { href: string; label: Msg; about: Msg }[] = [
  { href: "/jinsi-ya-kuanza", label: "Jinsi ya kuanza", about: "Hatua za kuweka vyombo, wateja na mikataba yako ya kwanza." },
  { href: "/maswali", label: "Maswali", about: "Majibu ya maswali yanayoulizwa mara nyingi." },
  { href: "/mawasiliano", label: "Wasiliana nasi", about: "WhatsApp, simu, barua pepe au ujumbe ulioandaliwa tayari." },
];

/** Opened from "Kituo cha msaada" in the app: keep this address working. */
export default async function HelpPage() {
  const t = await getT();
  return (
    <PageShell>
      <PageHero title={t("Kituo cha msaada")} lead={t("Umekwama? Chagua unachohitaji, au ongea nasi moja kwa moja.")} />
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <h2 className="font-display text-2xl sm:text-3xl">{t("Ongea nasi sasa")}</h2>
        <div className="mt-5 flex max-w-3xl flex-col gap-3 sm:flex-row">
          <a href={WHATSAPP_URL} className="flex min-h-13 flex-1 items-center justify-center gap-2 rounded-full bg-brand-dark px-5 text-center font-semibold text-white">
            <Icon.Chat className="size-5" />
            {t("Tuandikie WhatsApp")}
          </a>
          <a href={`tel:${CONTACT_PHONE_TEL}`} className="flex min-h-13 flex-1 items-center justify-center gap-2 rounded-full border border-line px-5 text-center font-semibold text-brand-dark">
            <Icon.Phone className="size-5" />
            {t("Piga simu")}
          </a>
        </div>
        <ul className="mt-12 max-w-3xl divide-y divide-line border-y border-line">
          {TOPICS.map((topic) => (
            <li key={topic.href}>
              <Link href={topic.href} className="group flex items-center justify-between gap-5 py-6">
                <span>
                  <span className="block font-display text-xl group-hover:text-brand-dark sm:text-2xl">{t(topic.label)}</span>
                  <span className="mt-1.5 block text-[16px] leading-relaxed text-muted">{t(topic.about)}</span>
                </span>
                <Icon.Arrow className="size-5 shrink-0 text-brand-dark" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}
