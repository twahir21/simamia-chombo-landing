import { getT, pageMeta } from "../../_i18n/server";
import { FinalCta } from "../../_components/closing";
import { Cta } from "../../_components/motion-ui";
import { PageHero } from "../../_components/page-hero";
import { PageShell } from "../../_components/page-shell";
import { Icon, REGISTER_URL, SectionHeading } from "../../_components/ui";
import type { Msg } from "../../_i18n/translate";
import { Walkthrough } from "./walkthrough";

export const generateMetadata = () => pageMeta("/jinsi-ya-kuanza", "Jinsi ya kuanza", "Hatua tano: fungua akaunti, weka namba za malipo, sajili vyombo na wateja, funga mkataba na pokea malipo ya kwanza.");

// Moving a contract from the notebook: one payment dated on the start day carries the old total,
// so it does not count in this week's collections.
const NOTEBOOK_STEPS: { title: Msg; body: Msg }[] = [
  { title: "Weka tarehe ya zamani", body: "Unapofunga mkataba, weka jumla yote ya mkataba na tarehe ulipoanza kweli, si ya leo." },
  { title: "Jumlisha alicholipa", body: "Jumlisha kwenye daftari pesa zote ambazo mteja ameshalipa hadi leo." },
  { title: "Rekodi malipo moja", body: "Fungua mkataba, bonyeza Rekodi malipo, weka jumla hiyo, na uchague tarehe mkataba ulipoanza." },
];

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
      <section aria-label={t("Mikataba ya zamani")} className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            title={t("Una mikataba ya zamani kwenye daftari?")}
            lead={t("Huhitaji kuandika kila malipo ya nyuma. Malipo moja yanatosha kwa kila mkataba.")}
          />
          <ol className="mt-10 grid gap-8 sm:grid-cols-3">
            {NOTEBOOK_STEPS.map((s, i) => (
              <li key={s.title} className="border-t-2 border-brand-dark pt-4">
                <h3 className="text-lg font-semibold">{i + 1}. {t(s.title)}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-muted">{t(s.body)}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-2xl text-[17px] leading-relaxed">
            {t("Mfano: mkataba wa TSh 1,940,000 ulianza miezi mitatu iliyopita na Neema ameshalipa TSh 1,200,000. Rekodi TSh 1,200,000 kwa tarehe ya kuanza. Deni litabaki TSh 740,000, na makusanyo ya wiki hii hayabadiliki.")}
          </p>
        </div>
      </section>
      <section aria-label={t("Data ya majaribio")} className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            title={t("Umejaribu kwa majina ya mfano?")}
            lead={t("Boss anaweza kufuta data yote ya majaribio na kuanza na wateja halisi. Fungua Zaidi, kisha Futa data ya majaribio.")}
          />
          <p className="mt-8 max-w-2xl text-[17px] leading-relaxed">
            {t("Wateja, vyombo, mikataba na malipo yote yanafutwa, na hayarudi. Akaunti yako, wafanyakazi na namba za malipo zinabaki. Unaweza kufanya hivi ndani ya siku 30 tangu uandike mkataba wa kwanza.")}
          </p>
        </div>
      </section>
      <FinalCta />
    </PageShell>
  );
}
