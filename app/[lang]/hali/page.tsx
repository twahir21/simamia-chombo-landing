import { getT, pageMeta } from "../../_i18n/server";
import { FinalCta } from "../../_components/closing";
import { PageHero } from "../../_components/page-hero";
import { PageShell } from "../../_components/page-shell";
import { Statuses } from "../../_components/statuses";
import { Simulator } from "./simulator";

export const generateMetadata = () => pageMeta("/hali", "Hali za wateja: nani amelipa, nani amechelewa", "Analipa kwa wakati, amechelewa, hajalipa kabisa, hatari au amemaliza deni. Ona jinsi Simamia Chombo inavyoamua hali ya kila mteja.");

export default async function StatusPage() {
  const t = await getT();
  return (
    <PageShell>
      <PageHero
        field="plain"
        title={t("Mfumo unaamuaje hali ya mteja?")}
        lead={t("Kwa malipo yake halisi, si kwa kumbukumbu. Badilisha vipindi hapa chini uone hali ikibadilika.")}
      />
      <section aria-label={t("Jaribu hali za wateja")} className="bg-canvas-2 px-3 pb-20 sm:px-5 sm:pb-28">
        <div className="mx-auto max-w-6xl"><Simulator /></div>
      </section>
      <Statuses />
      <FinalCta />
    </PageShell>
  );
}
