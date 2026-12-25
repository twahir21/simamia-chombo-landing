import type { CSSProperties } from "react";
import { getT } from "../_i18n/server";
import { DemoPhone } from "./demo/phone";
import { HERO_SCRIPT } from "./demo/scripts";
import { Cta } from "./motion-ui";
import { FROM_PRICE, TRIAL_DAYS, tsh } from "./pricing-data";
import { Icon, REGISTER_URL } from "./ui";
import { VehicleArt } from "./vehicle-art";

// Delay for the CSS intro (see globals.css). The hero never waits for scripts.
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export async function Hero() {
  const t = await getT();
  return (
    <section className="relative isolate overflow-clip bg-brand-light pb-20 pt-24 sm:pt-28 lg:flex lg:min-h-svh lg:items-center lg:pb-8 lg:pt-24">
      <div className="bg-road absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto grid w-full grid-cols-1 max-w-6xl gap-14 px-5 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-10">
        <div>
          <h1 className="hero-rise font-display text-[2.9rem] leading-[1.02] text-balance sm:text-7xl">
            {t.lang === "en" ? (
              <>Know who has <span className="text-brand-dark">paid</span>, and who is late.</>
            ) : (
              <>Jua nani <span className="text-brand-dark">{t("amelipa")}</span>, nani amechelewa.</>
            )}
          </h1>
          <p className="hero-rise mt-6 max-w-xl text-[17px] leading-relaxed text-ink/75 text-pretty sm:text-lg" style={delay(90)}>
            {t("Kwa mabosi wanaotoa pikipiki, bajaji na guta kwa mkataba. Rekodi malipo ya awamu, na mfumo unakuonyesha deni lililobaki la kila mteja.")}
          </p>
          <div className="hero-rise mt-8 flex flex-col gap-3 sm:flex-row" style={delay(180)}>
            <Cta href={REGISTER_URL}>
              {t("Jaribu Bure Siku {days}", { days: TRIAL_DAYS })} <Icon.Arrow />
            </Cta>
            <Cta href="/onyesho" variant="secondary">
              {t("Gusa demo ya app")}
            </Cta>
          </div>
          <p className="hero-rise mt-4 text-[15px] font-medium" style={delay(240)}>
            {t("Kisha kuanzia {price} kwa mwezi. Unalipia ukitaka kuendelea.", { price: tsh(FROM_PRICE) })}
          </p>
          <div className="mt-12 hidden items-end gap-8 lg:flex" aria-hidden="true">
            {(["Pikipiki", "Bajaji", "Guta"] as const).map((k, i) => (
              <div key={k} className="hero-drive w-36" style={delay(500 + (2 - i) * 140)}>
                <VehicleArt kind={k} />
              </div>
            ))}
          </div>
        </div>

        <div className="hero-device flex justify-center lg:justify-end" style={delay(140)}>
          {/* The CSS intro and the scroll drift both use transform, so each has its own element. */}
          <div>
            <div data-parallax="24">
              <DemoPhone script={HERO_SCRIPT} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
