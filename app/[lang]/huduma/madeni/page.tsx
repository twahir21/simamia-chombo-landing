import { getT, pageMeta } from "../../../_i18n/server";
import type { Msg } from "../../../_i18n/translate";
import { FinalCta } from "../../../_components/closing";
import { DemoPhone } from "../../../_components/demo/phone";
import { DEBT_SCRIPT, DEBT_START } from "../../../_components/demo/scripts";
import { Cta } from "../../../_components/motion-ui";
import { NextFeature } from "../../../_components/next-feature";
import { FeatureBreadcrumbs } from "../../../_components/json-ld";
import { PageHero } from "../../../_components/page-hero";
import { PageShell } from "../../../_components/page-shell";
import { Icon } from "../../../_components/ui";
import { DayByDay } from "./day-by-day";

export const generateMetadata = () => pageMeta("/huduma/madeni", "Madeni ya wateja na waliochelewa kulipa", "Ona nani amechelewa, kwa kiasi gani na vipindi vingapi. Simamia Chombo inahesabu kila siku, bila faini.");

const LIMITS: { n: string; unit: Msg; freq: Msg }[] = [
  { n: "7", unit: "siku", freq: "Anayelipa kila siku" },
  { n: "3", unit: "wiki", freq: "Anayelipa kila wiki" },
  { n: "2", unit: "miezi", freq: "Anayelipa kila mwezi" },
];

export default async function DebtsPage() {
  const t = await getT();
  return (
    <PageShell>
      <FeatureBreadcrumbs href="/huduma/madeni" />
      <PageHero
        field="rose"
        title={t("Usisubiri mwezi uishe kujua nani hajalipa")}
        lead={t("Orodha ya madeni inaonyesha kiasi kilichochelewa na vipindi vilivyokosa. Aliyekosa zaidi yuko juu.")}
        actions={<Cta href="/hali">{t("Elewa hali tano za wateja")} <Icon.Arrow /></Cta>}
        visual={<DemoPhone script={DEBT_SCRIPT} start={DEBT_START} />}
      />
      <DayByDay />
      <section aria-labelledby="kikomo" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="kikomo" data-split className="max-w-3xl font-display text-[2rem] leading-[1.1] text-balance sm:text-5xl">{t("Lini mteja anakuwa Hatari?")}</h2>
          <p className="mt-5 max-w-prose text-[17px] leading-relaxed text-muted">{t("Kikomo kinategemea jinsi anavyolipa. Akikifikia, hali yake inakuwa nyekundu na unaamua cha kufanya.")}</p>
          <ul data-rows className="mt-12 grid grid-cols-1 gap-y-10 sm:grid-cols-3">
            {LIMITS.map((l) => (
              <li key={l.unit} className="border-t-4 border-unpaid pt-5 sm:mr-6">
                <p className="font-display text-unpaid"><span className="text-8xl leading-none sm:text-9xl">{l.n}</span> <span className="text-3xl">{t(l.unit)}</span></p>
                <p className="mt-3 text-[17px] text-ink/80">{t(l.freq)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <NextFeature after="/huduma/madeni" />
      <FinalCta />
    </PageShell>
  );
}
