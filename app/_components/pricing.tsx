import { getT } from "../_i18n/server";
import type { Msg } from "../_i18n/translate";
import Link from "../_i18n/link";
import { Cta } from "./motion-ui";
import { AI_PACK, FROM_PRICE, MONTH_AI_CREDITS, PRICE_TIERS, REFUND_DAYS, TRIAL_DAYS, tsh } from "./pricing-data";
import { Icon, REGISTER_URL, WHATSAPP_URL } from "./ui";

const included: Msg[] = [
  "Vyombo, wateja na mikataba yote",
  "Wafanyakazi bila kikomo",
  "Bima, LATRA, matengenezo na faida ya kila chombo",
  "Kurekodi malipo na kuona historia yote",
  "Hali ya kila mteja na deni lililobaki",
  "SMS za ukumbusho kutoka kwenye simu yako",
];

export async function Pricing() {
  const t = await getT();
  const payText = encodeURIComponent(t("Habari, nataka kulipia kifurushi cha Simamia Chombo."));
  return (
    <section id="bei" aria-labelledby="bei-kichwa" className="scroll-mt-16 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <h2 id="bei-kichwa" data-split className="font-display text-[2rem] leading-[1.1] text-balance sm:text-[2.6rem]">
            {t("Unachopata, na bei zote mahali pamoja")}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.15fr]">
          <div data-reveal className="flex flex-col rounded-2xl bg-night p-6 text-white sm:p-8">
            <p className="font-semibold text-brand-mint">{t("Kuanzia, kwa mwezi")}</p>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-2 tabular-nums">
              <span className="text-5xl font-bold">{tsh(FROM_PRICE)}</span>
            </p>
            <p className="mt-2 text-white/70">{t("Baada ya siku {days} za bure", { days: TRIAL_DAYS })}</p>
            <ul className="mb-8 mt-6 space-y-3">
              {included.map((f) => (
                <li key={f} className="flex gap-3">
                  <Icon.Check className="mt-1 size-4 shrink-0 text-brand-mint" />
                  {t(f)}
                </li>
              ))}
            </ul>
            <Cta href={REGISTER_URL} variant="light" className="mt-auto">
              {t("Jaribu Bure Siku {days}", { days: TRIAL_DAYS })} <Icon.Arrow />
            </Cta>
          </div>

          <div className="rounded-2xl border border-line p-6 sm:p-8">
            <h3 className="font-display text-xl">{t("Bei kwa mwezi")}</h3>
            <p className="mt-2 leading-relaxed text-muted">{t("Unalipia vyombo vilivyo kwa wateja tu. Vilivyobaki kwako havihesabiwi.")}</p>
            <table className="mt-4 w-full text-left">
              <caption className="sr-only">{t("Bei kwa mwezi kulingana na idadi ya vyombo")}</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">{t("Vyombo vilivyo kwa wateja")}</th>
                  <th scope="col">{t("Bei")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {PRICE_TIERS.map((p) => (
                  <tr key={p.name}>
                    <th scope="row" className="py-3 font-medium">{t(p.name)}</th>
                    <td className="whitespace-nowrap py-3 text-right font-bold tabular-nums">{tsh(p.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              {t("Kulipia kifurushi,")}{" "}
              <a href={`${WHATSAPP_URL}?text=${payText}`} className="font-semibold text-brand-dark underline-offset-4 hover:underline">
                {t("tuandikie WhatsApp")}
              </a>
              . {t("Hukuridhika na malipo yako ya kwanza? Omba ndani ya siku {days}, tunarudisha pesa yote.", { days: REFUND_DAYS })}{" "}
              <Link href="/kurudishiwa-pesa" className="font-semibold text-brand-dark underline-offset-4 hover:underline">
                {t("Soma sera")}
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-x-10 gap-y-5 rounded-2xl bg-brand-light p-6 sm:p-8 md:grid-cols-[1.6fr_1fr] md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h3 className="font-display text-xl">{t("Token za AI")}</h3>
              <span className="rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-brand-dark">{t("Inakuja hivi karibuni")}</span>
            </div>
            <p className="mt-2 max-w-prose leading-relaxed text-ink/80">
              {t("Msaidizi wa AI bado hajaanza kwenye Simamia Chombo. Akianza, kifurushi cha mwezi kitakuja na token {n}, na utaweza kununua za ziada ukizihitaji.", { n: MONTH_AI_CREDITS })}
            </p>
          </div>
          <p className="md:text-right">
            <span className="block text-2xl font-bold tabular-nums">{tsh(AI_PACK.price)}</span>
            <span className="text-ink/80">{t("kwa token {n} za ziada", { n: AI_PACK.credits })}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
