import type { Metadata } from "next";
import { FinalCta } from "../../_components/closing";
import { DemoPhone } from "../../_components/demo/phone";
import { SMS_SCRIPT, SMS_START } from "../../_components/demo/scripts";
import { Cta } from "../../_components/motion-ui";
import { NextFeature } from "../../_components/next-feature";
import { FeatureBreadcrumbs } from "../../_components/json-ld";
import { PageHero } from "../../_components/page-hero";
import { PageShell } from "../../_components/page-shell";
import { Icon, REGISTER_URL } from "../../_components/ui";
import { Compose } from "./compose";

export const metadata: Metadata = {
  title: "SMS za kukumbusha wateja kulipa deni",
  description: "Tuma SMS ya ukumbusho yenye jina, kiasi kilichochelewa na namba ya kulipia, moja kwa moja kutoka kwenye simu yako.",
  alternates: { canonical: "/huduma/ukumbusho" },
};

export default function RemindersPage() {
  return (
    <PageShell>
      <FeatureBreadcrumbs href="/huduma/ukumbusho" />
      <PageHero
        title="Kumbusha bila kuandika neno"
        lead="Gusa Tuma SMS. App inafungua ujumbe ulio tayari kwenye simu yako, wewe unabonyeza kutuma."
        actions={<Cta href={REGISTER_URL}>Jaribu ukumbusho <Icon.Arrow /></Cta>}
        visual={<DemoPhone script={SMS_SCRIPT} start={SMS_START} />}
      />
      <Compose />
      <section aria-labelledby="kweli" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="kweli" data-split className="max-w-3xl font-display text-[2rem] leading-[1.1] text-balance sm:text-5xl">Inatoka kwenye namba anayoijua</h2>
          <div className="mt-8 grid grid-cols-1 gap-x-16 gap-y-6 text-[17px] leading-relaxed text-muted lg:grid-cols-2">
            <p className="max-w-prose">Mteja anapokea ujumbe kutoka kwenye simu yako, si kutoka kwa jina asilolifahamu. Gharama ya SMS ni ile ya kawaida ya mtandao wako.</p>
            <p className="max-w-prose">Kutuma kwa wateja wote kwa pamoja na ukumbusho unaojituma wenyewe bado havijaanza. Vitakuja hivi karibuni.</p>
          </div>
        </div>
      </section>
      <NextFeature after="/huduma/ukumbusho" />
      <FinalCta />
    </PageShell>
  );
}
