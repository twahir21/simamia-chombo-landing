import type { Metadata } from "next";
import { FinalCta } from "../_components/closing";
import { Cta } from "../_components/motion-ui";
import { PageHero } from "../_components/page-hero";
import { PageShell } from "../_components/page-shell";
import { Pricing } from "../_components/pricing";
import { MONTH_PRICE, TRIAL_DAYS, tsh } from "../_components/pricing-data";
import { Icon, REGISTER_URL } from "../_components/ui";
import { PlanPicker } from "./plan-picker";

export const metadata: Metadata = {
  title: "Bei ya app ya mikataba ya pikipiki na bajaji",
  description: `Jaribu Simamia Chombo bure kwa siku ${TRIAL_DAYS}, kisha ${tsh(MONTH_PRICE)} kwa mwezi. Vifurushi vya siku, wiki, mwezi, miezi 3, miezi 6 na mwaka.`,
  alternates: { canonical: "/bei" },
};

export default function PricingPage() {
  return (
    <PageShell>
      <PageHero
        title={`Siku ${TRIAL_DAYS} bure. Kisha chagua muda wako.`}
        lead="Kifurushi kimoja chenye kila kitu. Hakijiongezi chenyewe: unalipia tu ukitaka kuendelea."
        actions={<Cta href={REGISTER_URL}>Jaribu Bure Siku {TRIAL_DAYS} <Icon.Arrow /></Cta>}
        visual={<PlanPicker />}
      />
      <Pricing />
      <FinalCta />
    </PageShell>
  );
}
