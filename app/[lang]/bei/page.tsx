import { getT, pageMeta } from "../../_i18n/server";
import { FinalCta } from "../../_components/closing";
import { Cta } from "../../_components/motion-ui";
import { PageHero } from "../../_components/page-hero";
import { PageShell } from "../../_components/page-shell";
import { Pricing } from "../../_components/pricing";
import { MONTH_PRICE, TRIAL_DAYS, tsh } from "../../_components/pricing-data";
import { Icon, REGISTER_URL } from "../../_components/ui";
import { PlanPicker } from "./plan-picker";

export const generateMetadata = () => pageMeta("/bei", "Bei ya app ya mikataba ya pikipiki na bajaji", "Jaribu Simamia Chombo bure kwa siku {days}, kisha {price} kwa mwezi. Vifurushi vya siku, wiki, mwezi, miezi 3, miezi 6 na mwaka.", { days: TRIAL_DAYS, price: tsh(MONTH_PRICE) });

export default async function PricingPage() {
  const t = await getT();
  return (
    <PageShell>
      <PageHero
        title={t("Siku {days} bure. Kisha chagua muda wako.", { days: TRIAL_DAYS })}
        lead={t("Kifurushi kimoja chenye kila kitu. Hakijiongezi chenyewe: unalipia tu ukitaka kuendelea.")}
        actions={<Cta href={REGISTER_URL}>{t("Jaribu Bure Siku {days}", { days: TRIAL_DAYS })} <Icon.Arrow /></Cta>}
        visual={<PlanPicker />}
      />
      <Pricing />
      <FinalCta />
    </PageShell>
  );
}
