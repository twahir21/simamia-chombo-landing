import { getT, pageMeta } from "../../_i18n/server";
import { FinalCta } from "../../_components/closing";
import { Cta } from "../../_components/motion-ui";
import { PageHero } from "../../_components/page-hero";
import { PageShell } from "../../_components/page-shell";
import { Pricing } from "../../_components/pricing";
import { FROM_PRICE, TRIAL_DAYS, tsh } from "../../_components/pricing-data";
import { Icon, REGISTER_URL } from "../../_components/ui";
import { PlanPicker } from "./plan-picker";

export const generateMetadata = () => pageMeta("/bei", "Bei ya app ya mikataba ya pikipiki na bajaji", "Jaribu Simamia Chombo bure kwa siku {days}. Baada ya hapo ni kuanzia {price} kwa mwezi, kulingana na idadi ya vyombo vilivyo kwa wateja.", { days: TRIAL_DAYS, price: tsh(FROM_PRICE) });

export default async function PricingPage() {
  const t = await getT();
  return (
    <PageShell>
      <PageHero
        title={t("Siku {days} bure. Kisha lipia kulingana na vyombo vyako.", { days: TRIAL_DAYS })}
        lead={t("Kila bei ina kila kitu. Haijiongezi yenyewe: unalipia tu ukitaka kuendelea.")}
        actions={<Cta href={REGISTER_URL}>{t("Jaribu Bure Siku {days}", { days: TRIAL_DAYS })} <Icon.Arrow /></Cta>}
        visual={<PlanPicker />}
      />
      <Pricing />
      <FinalCta />
    </PageShell>
  );
}
