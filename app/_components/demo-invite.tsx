import { getT } from "../_i18n/server";
import { StaticPhone } from "./demo/static-phone";
import type { DemoStart } from "./demo/state";
import { Cta } from "./motion-ui";
import { Icon } from "./ui";

const PHONES: { start: DemoStart; drift: string; className: string }[] = [
  { start: { tab: "vehicles" }, drift: "70", className: "hidden sm:block sm:mt-24" },
  { start: { tab: "home" }, drift: "20", className: "" },
  { start: { view: { name: "debts" } }, drift: "110", className: "hidden lg:block lg:mt-40" },
];

/** Leads to /onyesho, where the visitor runs the app with sample data. */
export async function DemoInvite() {
  const t = await getT();
  return (
    <section aria-labelledby="demo" className="overflow-clip bg-brand-dark text-white">
      <div className="mx-auto grid grid-cols-1 max-w-6xl gap-12 px-5 pt-20 sm:pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:gap-14">
        <div className="lg:pb-28">
          <h2 id="demo" data-split className="font-display text-[2.1rem] leading-[1.1] text-balance sm:text-5xl">
            {t("Ijaribu kabla ya kujisajili")}
          </h2>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-white/85">
            {t("Demo yetu si video. Rekodi malipo, tuma ukumbusho, maliza deni la mteja, na uone namba zikibadilika. Hakuna akaunti inayohitajika.")}
          </p>
          <Cta href="/onyesho" variant="light" className="mt-8">
            {t("Fungua demo")} <Icon.Arrow />
          </Cta>
        </div>
        <div className="flex h-[430px] justify-center gap-6 lg:h-[560px] lg:justify-start">
          {PHONES.map((p) => (
            <div key={p.drift} data-parallax={p.drift} className={p.className}>
              <StaticPhone start={p.start} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
