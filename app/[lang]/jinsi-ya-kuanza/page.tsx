import { getT, pageMeta } from "../../_i18n/server";
import { FinalCta } from "../../_components/closing";
import { Cta } from "../../_components/motion-ui";
import { PageHero } from "../../_components/page-hero";
import { PageShell } from "../../_components/page-shell";
import { Icon, REGISTER_URL } from "../../_components/ui";
import { Walkthrough } from "./walkthrough";

export const generateMetadata = () => pageMeta("/jinsi-ya-kuanza", "Jinsi ya kuanza", "Hatua tano: fungua akaunti, weka namba za malipo, sajili vyombo na wateja, funga mkataba na pokea malipo ya kwanza.");

export default async function StartPage() {
  const t = await getT();
  return (
    <PageShell>
      <PageHero
        title={t("Kutoka akaunti mpya hadi malipo ya kwanza")}
        lead={t("Hatua tano. Hakuna mafunzo marefu: ukiweza kutumia simu janja, unaweza kutumia Simamia Chombo.")}
        actions={
          <>
            <Cta href={REGISTER_URL}>{t("Fungua akaunti")} <Icon.Arrow /></Cta>
            <Cta href="/onyesho" variant="secondary">{t("Jaribu demo kwanza")}</Cta>
          </>
        }
      />
      <section aria-label={t("Hatua")} className="bg-white py-12 lg:py-0"><Walkthrough /></section>
      <FinalCta />
    </PageShell>
  );
}
