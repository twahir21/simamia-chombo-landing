import type { Metadata } from "next";
import { FinalCta } from "../_components/closing";
import { FeatureStack } from "../_components/feature-stack";
import { PageHero } from "../_components/page-hero";
import { PageShell } from "../_components/page-shell";

export const metadata: Metadata = {
  title: "Huduma za kusimamia pikipiki, bajaji na guta",
  description: "Vyombo, wateja na wadhamini, mikataba, malipo, madeni na ukumbusho wa SMS: huduma zote za Simamia Chombo.",
  alternates: { canonical: "/huduma" },
};

export default function FeaturesPage() {
  return (
    <PageShell>
      <PageHero
        field="plain"
        title="Kila kitu cha biashara yako ya mikataba"
        lead="Kutoka kusajili chombo hadi siku mteja anamaliza deni. Kila hatua inarekodiwa, kila hesabu inafanywa na mfumo."
      />
      <FeatureStack />
      <FinalCta />
    </PageShell>
  );
}
