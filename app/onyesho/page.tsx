import type { Metadata } from "next";
import { FinalCta } from "../_components/closing";
import { PageHero } from "../_components/page-hero";
import { PageShell } from "../_components/page-shell";
import { Playground } from "./playground";

export const metadata: Metadata = {
  title: "Jaribu demo ya app",
  description: "Tumia Simamia Chombo kwenye kivinjari chako bila kujisajili. Rekodi malipo, tuma ukumbusho na uone madeni yakibadilika.",
  alternates: { canonical: "/onyesho" },
};

export default function DemoPage() {
  return (
    <PageShell>
      <PageHero title="Shika app. Gusa popote." lead="Hii ni Simamia Chombo yenye wateja sita wa mfano. Kila kitufe kinafanya kazi, na kila hesabu ni ya kweli." />
      <section aria-label="Demo" className="bg-brand-light pb-24 sm:pb-32">
        <Playground />
      </section>
      <FinalCta />
    </PageShell>
  );
}
