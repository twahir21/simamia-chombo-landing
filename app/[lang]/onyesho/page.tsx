import { getT, pageMeta } from "../../_i18n/server";
import { FinalCta } from "../../_components/closing";
import { PageHero } from "../../_components/page-hero";
import { PageShell } from "../../_components/page-shell";
import { Playground } from "./playground";

export const generateMetadata = () => pageMeta("/onyesho", "Jaribu demo ya app", "Tumia Simamia Chombo kwenye kivinjari chako bila kujisajili. Rekodi malipo, tuma ukumbusho na uone madeni yakibadilika.");

export default async function DemoPage() {
  const t = await getT();
  return (
    <PageShell>
      <PageHero title={t("Shika app. Gusa popote.")} lead={t("Hii ni Simamia Chombo yenye wateja sita wa mfano. Kila kitufe kinafanya kazi, na kila hesabu ni ya kweli.")} />
      <section aria-label="Demo" className="bg-brand-light pb-24 sm:pb-32">
        <Playground />
      </section>
      <FinalCta />
    </PageShell>
  );
}
