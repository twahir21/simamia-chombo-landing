import { getT, pageMeta } from "../../../_i18n/server";
import { FinalCta } from "../../../_components/closing";
import { DemoPhone } from "../../../_components/demo/phone";
import { PAY_SCRIPT, PAY_START } from "../../../_components/demo/scripts";
import { Cta } from "../../../_components/motion-ui";
import { NextFeature } from "../../../_components/next-feature";
import { FeatureBreadcrumbs } from "../../../_components/json-ld";
import { PageHero } from "../../../_components/page-hero";
import { PageShell } from "../../../_components/page-shell";
import { Icon, REGISTER_URL } from "../../../_components/ui";
import { DebtDrop } from "./debt-drop";

export const generateMetadata = () => pageMeta("/huduma/malipo", "Kurekodi malipo na risiti", "Rekodi malipo ya Airtel Money, NMB au fedha taslimu pamoja na namba ya muamala. Deni linapungua palepale na risiti iko tayari.");

export default async function PaymentsPage() {
  const t = await getT();
  return (
    <PageShell>
      <FeatureBreadcrumbs href="/huduma/malipo" />
      <PageHero
        title={t("Pesa imeingia. Rekodi, na umemaliza.")}
        lead={t("Chagua mkataba, weka kiasi na njia ya malipo. Deni, hali ya mteja na risiti vinafuata vyenyewe.")}
        actions={<Cta href={REGISTER_URL}>{t("Anza kurekodi")} <Icon.Arrow /></Cta>}
        visual={<DemoPhone script={PAY_SCRIPT} start={PAY_START} />}
      />
      <DebtDrop />
      <section aria-labelledby="usalama-malipo" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="usalama-malipo" data-split className="max-w-3xl font-display text-[2rem] leading-[1.1] text-balance sm:text-5xl">
            {t("Hesabu ambayo huwezi kuibishia")}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_1fr]">
            <div data-reveal className="rounded-[2rem] bg-brand-light p-7 sm:p-10">
              <h3 className="font-display text-2xl">{t("Kiasi kikizidi deni, app inakataa")}</h3>
              <p className="mt-3 max-w-prose text-[17px] leading-relaxed text-ink/80">{t("Ukiandika sifuri moja zaidi kwa bahati mbaya, malipo hayahifadhiwi. App inakuonyesha deni lililobaki ili urekebishe.")}</p>
              <p className="mt-8 rounded-xl border-2 border-unpaid bg-white px-4 py-3 text-xl font-bold tabular-nums">11,000,000</p>
              <p className="mt-2 font-semibold text-unpaid">{t("Kiasi kimezidi deni lililobaki: TSh 1,100,000")}</p>
            </div>
            <div data-reveal className="flex flex-col justify-between rounded-[2rem] bg-night p-7 text-white sm:p-10">
              <h3 className="font-display text-2xl">{t("Jina la aliyerekodi linabaki")}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-white/80">{t("Kila malipo yana jina la aliyepokea. Ni boss pekee anayeweza kuyabadilisha au kuyafuta.")}</p>
              <Cta href="/wafanyakazi" variant="ghost-light" className="mt-8 self-start">{t("Ona ruhusa za wafanyakazi")}</Cta>
            </div>
          </div>
          <p className="mt-8 max-w-prose leading-relaxed text-muted">{t("Kwa sasa malipo ya simu na benki hayajirekodi yenyewe. Wewe au mfanyakazi wako mnayaandika pamoja na namba ya muamala.")}</p>
        </div>
      </section>
      <NextFeature after="/huduma/malipo" />
      <FinalCta />
    </PageShell>
  );
}
