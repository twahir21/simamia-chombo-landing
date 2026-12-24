import { getT, pageMeta } from "../../_i18n/server";
import { FinalCta } from "../../_components/closing";
import { Faq } from "../../_components/faq";
import { PageHero } from "../../_components/page-hero";
import { PageShell } from "../../_components/page-shell";

export const generateMetadata = () => pageMeta("/maswali", "Maswali kuhusu bei, malipo na usalama", "Majibu kuhusu bei, malipo, wafanyakazi, usalama wa data na matumizi ya Simamia Chombo bila intaneti.");

export default async function FaqPage() {
  const t = await getT();
  return (
    <PageShell>
      <PageHero title={t("Maswali kabla ya kuanza")} lead={t("Majibu yanaeleza app ilivyo leo, pamoja na vitu ambavyo bado haifanyi.")} />
      <Faq />
      <FinalCta />
    </PageShell>
  );
}
