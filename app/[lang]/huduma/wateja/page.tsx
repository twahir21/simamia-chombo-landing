import { getT, pageMeta } from "../../../_i18n/server";
import { FinalCta } from "../../../_components/closing";
import { DemoPhone } from "../../../_components/demo/phone";
import { CUSTOMER_SCRIPT, CUSTOMER_START } from "../../../_components/demo/scripts";
import { Cta } from "../../../_components/motion-ui";
import { NextFeature } from "../../../_components/next-feature";
import { FeatureBreadcrumbs } from "../../../_components/json-ld";
import { PageHero } from "../../../_components/page-hero";
import { PageShell } from "../../../_components/page-shell";
import { Icon, REGISTER_URL } from "../../../_components/ui";
import { CallChain } from "./call-chain";
import { SearchDemo } from "./search-demo";

export const generateMetadata = () => pageMeta("/huduma/wateja", "Wateja na wadhamini", "Jina, simu na mdhamini wa kila mteja mahali pamoja. Tafuta kwa jina au namba na piga simu moja kwa moja kutoka kwenye app.");

export default async function CustomersPage() {
  const t = await getT();
  return (
    <PageShell>
      <FeatureBreadcrumbs href="/huduma/wateja" />
      <PageHero
        field="sun"
        title={t("Kila mteja, na anayemdhamini")}
        lead={t("Jina, namba ya simu, mdhamini na historia ya mikataba yake yote. Kila kitu kwenye ukurasa mmoja.")}
        actions={<Cta href={REGISTER_URL}>{t("Sajili mteja wa kwanza")} <Icon.Arrow /></Cta>}
        visual={<DemoPhone script={CUSTOMER_SCRIPT} start={CUSTOMER_START} />}
      />
      <CallChain />
      <section aria-labelledby="tafuta-kichwa" className="bg-canvas-2 py-20 sm:py-28">
        <div className="mx-auto grid grid-cols-1 max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="tafuta-kichwa" data-split className="font-display text-[2rem] leading-[1.1] text-balance sm:text-5xl">{t("Unakumbuka jina tu? Inatosha.")}</h2>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">
              {t("Andika sehemu ya jina, jina la mdhamini, au tarakimu za simu. Orodha inapungua unavyoandika.")}
            </p>
          </div>
          <SearchDemo />
        </div>
      </section>
      <NextFeature after="/huduma/wateja" />
      <FinalCta />
    </PageShell>
  );
}
