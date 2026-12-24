import type { Metadata } from "next";
import { FinalCta } from "../_components/closing";
import { PageHero } from "../_components/page-hero";
import { PageShell } from "../_components/page-shell";
import { Statuses } from "../_components/statuses";
import { Simulator } from "./simulator";

export const metadata: Metadata = {
  title: "Hali za wateja: nani amelipa, nani amechelewa",
  description: "Analipa kwa wakati, amechelewa, hajalipa kabisa, hatari au amemaliza deni. Ona jinsi Simamia Chombo inavyoamua hali ya kila mteja.",
  alternates: { canonical: "/hali" },
};

export default function StatusPage() {
  return (
    <PageShell>
      <PageHero
        field="plain"
        title="Mfumo unaamuaje hali ya mteja?"
        lead="Kwa malipo yake halisi, si kwa kumbukumbu. Badilisha vipindi hapa chini uone hali ikibadilika."
      />
      <section aria-label="Jaribu hali za wateja" className="bg-canvas-2 px-3 pb-20 sm:px-5 sm:pb-28">
        <div className="mx-auto max-w-6xl"><Simulator /></div>
      </section>
      <Statuses />
      <FinalCta />
    </PageShell>
  );
}
