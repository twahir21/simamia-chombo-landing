import { getT, pageMeta } from "../../../_i18n/server";
import type { Msg } from "../../../_i18n/translate";
import { FinalCta } from "../../../_components/closing";
import { Cta } from "../../../_components/motion-ui";
import { NextFeature } from "../../../_components/next-feature";
import { FeatureBreadcrumbs } from "../../../_components/json-ld";
import { PageHero } from "../../../_components/page-hero";
import { PageShell } from "../../../_components/page-shell";
import { Icon, REGISTER_URL } from "../../../_components/ui";
import { Calculator } from "./calculator";
import { PaymentField } from "./payment-field";

export const generateMetadata = () => pageMeta("/huduma/mikataba", "Mikataba ya pikipiki na bajaji kwa awamu", "Panga mkataba wa pikipiki, bajaji au guta: malipo ya kila siku, wiki au mwezi. Ona idadi ya malipo kabla ya kuhifadhi.");

const RULES: { q: Msg; a: Msg }[] = [
  { q: "Mteja akilipa nusu", a: "Nusu hiyo inapunguza deni. Kilichobaki kinaonekana kama kilichochelewa." },
  { q: "Mteja akilipa zaidi ya awamu moja", a: "Kiasi chote kinapunguza deni, na tarehe ya malipo yajayo inasogea mbele." },
  { q: "Mteja akikosa kipindi", a: "Kipindi kinahesabiwa kuwa kimekosa. Mfumo hauongezi faini." },
  { q: "Ukikosea kuandika mkataba", a: "Boss anauhariri au kuusitisha kabla ya malipo ya kwanza. Kama tayari una malipo, anayafuta kwanza, kisha anayarekodi upya." },
  { q: "Deni likiisha", a: "Mkataba unakamilika wenyewe na chombo kinakuwa cha mteja." },
];

export default async function ContractsPage() {
  const t = await getT();
  return (
    <PageShell>
      <FeatureBreadcrumbs href="/huduma/mikataba" />
      <PageHero
        title={t("Panga mkataba, ona mwisho wake kabla ya kuusaini")}
        lead={t("Chagua kulipa kila siku, wiki au mwezi. Sogeza vitelezi uone idadi ya malipo ikibadilika, kama inavyofanya kwenye app.")}
        actions={<Cta href={REGISTER_URL}>{t("Funga mkataba wa kwanza")} <Icon.Arrow /></Cta>}
        visual={<Calculator />}
      />
      <PaymentField />
      <section aria-labelledby="kanuni" className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid grid-cols-1 max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 id="kanuni" data-split className="font-display text-[2rem] leading-[1.1] text-balance sm:text-5xl lg:sticky lg:top-32 lg:self-start">
            {t("Maisha hayaendi kwa ratiba. Mkataba unaelewa.")}
          </h2>
          <dl data-rows className="border-t border-line">
            {RULES.map((r) => (
              <div key={r.q} className="border-b border-line py-6">
                <dt className="font-display text-xl sm:text-2xl">{t(r.q)}</dt>
                <dd className="mt-2 max-w-prose text-[17px] leading-relaxed text-muted">{t(r.a)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <NextFeature after="/huduma/mikataba" />
      <FinalCta />
    </PageShell>
  );
}
