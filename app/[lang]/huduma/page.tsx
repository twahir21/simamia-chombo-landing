import { getT, pageMeta } from "../../_i18n/server";
import { FinalCta } from "../../_components/closing";
import { FeatureStack } from "../../_components/feature-stack";
import { PageHero } from "../../_components/page-hero";
import { PageShell } from "../../_components/page-shell";

export const generateMetadata = () => pageMeta("/huduma", "Huduma za kusimamia pikipiki, bajaji na guta", "Vyombo, wateja na wadhamini, mikataba, malipo, madeni na ukumbusho wa SMS: huduma zote za Simamia Chombo.");

export default async function FeaturesPage() {
  const t = await getT();
  return (
    <PageShell>
      <PageHero
        field="plain"
        title={t("Kila kitu cha biashara yako ya mikataba")}
        lead={t("Kutoka kusajili chombo hadi siku mteja anamaliza deni. Kila hatua inarekodiwa, kila hesabu inafanywa na mfumo.")}
      />
      <FeatureStack />
      <FinalCta />
    </PageShell>
  );
}
