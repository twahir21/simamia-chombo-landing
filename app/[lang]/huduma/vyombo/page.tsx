import { getT, pageMeta } from "../../../_i18n/server";
import type { Msg } from "../../../_i18n/translate";
import { FinalCta } from "../../../_components/closing";
import { DemoPhone } from "../../../_components/demo/phone";
import { VEHICLE_SCRIPT, VEHICLE_START } from "../../../_components/demo/scripts";
import { Cta } from "../../../_components/motion-ui";
import { NextFeature } from "../../../_components/next-feature";
import { FeatureBreadcrumbs } from "../../../_components/json-ld";
import { PageHero } from "../../../_components/page-hero";
import { PageShell } from "../../../_components/page-shell";
import { Icon, REGISTER_URL } from "../../../_components/ui";
import { VehicleArt } from "../../../_components/vehicle-art";
import { Garage } from "./garage";

export const generateMetadata = () => pageMeta("/huduma/vyombo", "Vyombo: pikipiki, bajaji na guta", "Sajili pikipiki, bajaji na guta kwa chassis na namba ya usajili. Jua kipi kinapatikana, kipi kiko kwa mteja na kipi kimekuwa cha mteja.");

const STATES: { label: Msg; body: Msg; tone: string; art: string; line: boolean }[] = [
  { label: "Kinapatikana", body: "Chombo kipo kwako. Kinaweza kuwekwa kwenye mkataba mpya.", tone: "bg-brand-light", art: "text-ink/70", line: true },
  { label: "Kiko kwa mteja", body: "Kina mkataba unaoendelea. App haikubali kukiweka kwenye mkataba mwingine.", tone: "bg-late-bg [--va-body:#d68a1c]", art: "", line: false },
  { label: "Kimekuwa cha mteja", body: "Deni limeisha. Chombo kinahama umiliki chenyewe.", tone: "bg-ok-bg [--va-body:var(--color-ok)]", art: "", line: false },
];

export default async function VehiclesPage() {
  const t = await getT();
  return (
    <PageShell>
      <FeatureBreadcrumbs href="/huduma/vyombo" />
      <PageHero
        title={t("Jua kila chombo kiko wapi kwenye mkataba")}
        lead={t("Sajili kila pikipiki, bajaji na guta mara moja. Baada ya hapo, app inafuatilia kiko kwa nani na kama kinapatikana.")}
        actions={<Cta href={REGISTER_URL}>{t("Sajili chombo cha kwanza")} <Icon.Arrow /></Cta>}
        visual={<DemoPhone script={VEHICLE_SCRIPT} start={VEHICLE_START} />}
      />
      <Garage />

      <section aria-labelledby="hali-chombo" className="bg-canvas-2 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="hali-chombo" data-split className="max-w-3xl font-display text-[2rem] leading-[1.1] text-balance sm:text-5xl">
            {t("Hali inabadilika yenyewe, mkataba unavyoendelea")}
          </h2>
          <ol className="mt-12 grid grid-cols-1 overflow-hidden rounded-[2rem] lg:grid-cols-3" data-reveal>
            {STATES.map((s) => (
              <li key={s.label} className={`flex flex-col p-7 sm:p-9 ${s.tone}`}>
                <VehicleArt kind="Bajaji" line={s.line} className={`max-w-56 ${s.art}`} />
                <h3 className="mt-8 font-display text-2xl">{t(s.label)}</h3>
                <p className="mt-2 leading-relaxed text-ink/80">{t(s.body)}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-prose text-[17px] leading-relaxed text-muted">
            {t("Mteja akishindwa kulipa, boss anaweza kuchukua chombo. Kinarudi kwenye Kinapatikana, na historia ya mkataba na deni inabaki. Ufuatiliaji wa GPS bado haujaanza. Unakuja hivi karibuni.")}
          </p>
        </div>
      </section>
      <NextFeature after="/huduma/vyombo" />
      <FinalCta />
    </PageShell>
  );
}
