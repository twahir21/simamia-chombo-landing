import type { Metadata } from "next";
import { FinalCta } from "../_components/closing";
import { Cta } from "../_components/motion-ui";
import { PageHero } from "../_components/page-hero";
import { PageShell } from "../_components/page-shell";
import { Icon, REGISTER_URL } from "../_components/ui";
import { Walkthrough } from "./walkthrough";

export const metadata: Metadata = {
  title: "Jinsi ya kuanza",
  description: "Hatua tano: fungua akaunti, weka namba za malipo, sajili vyombo na wateja, funga mkataba na pokea malipo ya kwanza.",
  alternates: { canonical: "/jinsi-ya-kuanza" },
};

export default function StartPage() {
  return (
    <PageShell>
      <PageHero
        title="Kutoka akaunti mpya hadi malipo ya kwanza"
        lead="Hatua tano. Hakuna mafunzo marefu: ukiweza kutumia simu janja, unaweza kutumia Simamia Chombo."
        actions={
          <>
            <Cta href={REGISTER_URL}>Fungua akaunti <Icon.Arrow /></Cta>
            <Cta href="/onyesho" variant="secondary">Jaribu demo kwanza</Cta>
          </>
        }
      />
      <section aria-label="Hatua" className="bg-white py-12 lg:py-0"><Walkthrough /></section>
      <FinalCta />
    </PageShell>
  );
}
