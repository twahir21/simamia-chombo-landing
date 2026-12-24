import type { CSSProperties } from "react";
import { Cta } from "../_components/motion-ui";
import { PageShell } from "../_components/page-shell";
import { TRIAL_DAYS } from "../_components/pricing-data";
import { Icon, WHATSAPP_URL } from "../_components/ui";
import { VehicleArt } from "../_components/vehicle-art";
import Link from "../_i18n/link";
import { getT } from "../_i18n/server";
import type { Msg } from "../_i18n/translate";

const ROADS: { href: string; label: Msg; body: Msg }[] = [
  { href: "/onyesho", label: "Jaribu demo", body: "Tumia app nzima ukiwa na wateja wa mfano. Huhitaji akaunti." },
  { href: "/huduma", label: "Huduma zote", body: "Vyombo, wateja, mikataba, malipo, madeni na ukumbusho wa SMS." },
  { href: "/bei", label: "Bei", body: "Gharama ya kila mwezi baada ya siku {days} za bure." },
  { href: "/maswali", label: "Maswali", body: "Majibu kuhusu bei, malipo na usalama." },
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Road sign standing where the asphalt stops. */
function Sign({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden="true">
      <path d="M70 120V300M230 120V300" className="stroke-ink" strokeWidth="10" />
      <rect x="5" y="5" width="290" height="150" rx="18" className="fill-white stroke-ink" strokeWidth="10" />
      <text x="150" y="116" textAnchor="middle" fontSize="104" className="fill-brand-dark font-display">404</text>
      <clipPath id="ubao">
        <rect x="20" y="192" width="260" height="38" rx="6" />
      </clipPath>
      <g clipPath="url(#ubao)">
        <path d="M20 192H280V230H20Z" className="fill-white" />
        <path d="M2 230L40 192H72L34 230ZM66 230L104 192H136L98 230ZM130 230L168 192H200L162 230ZM194 230L232 192H264L226 230ZM258 230L296 192H328L290 230Z" className="fill-brand" />
      </g>
      <rect x="20" y="192" width="260" height="38" rx="6" className="fill-none stroke-ink" strokeWidth="6" />
    </svg>
  );
}

export default async function NotFound() {
  const t = await getT();
  return (
    <PageShell>
      <section className="relative isolate overflow-clip bg-brand-light pt-28 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-xl">
            <h1 className="hero-rise font-display text-[2.6rem] leading-[1.06] text-balance sm:text-6xl">{t("Barabara hii imeishia hapa")}</h1>
            <p className="hero-rise mt-6 max-w-md text-[17px] leading-relaxed text-ink/75 text-pretty sm:text-lg" style={delay(90)}>
              {t("Ukurasa unaoutafuta haupo au umehamishwa.")}
            </p>
            <div className="hero-rise mt-8 flex flex-wrap gap-3" style={delay(180)}>
              <Cta href="/">{t("Rudi mwanzo")}</Cta>
              <Cta href="/mawasiliano" variant="secondary">{t("Wasiliana nasi")}</Cta>
            </div>
          </div>
        </div>

        {/* The asphalt breaks off under the sign; past it the road is only a dashed plan. */}
        <div className="relative mx-auto mt-10 h-44 max-w-6xl sm:mt-12 sm:h-60" aria-hidden="true">
          <div className="absolute bottom-0 right-[40%] h-9 w-screen bg-[#223d38] [clip-path:polygon(0_0,100%_0,calc(100%-9px)_24%,calc(100%-3px)_42%,calc(100%-20px)_63%,calc(100%-12px)_80%,calc(100%-28px)_100%,0_100%)] sm:right-[31%] sm:h-11 lg:right-[34%]">
            <div className="absolute left-0 right-12 top-1/2 h-1 -translate-y-1/2 bg-[repeating-linear-gradient(270deg,rgb(255_255_255/0.5)_0_40px,transparent_40px_80px)]" />
          </div>
          <div className="absolute bottom-0 left-[62%] h-9 w-screen border-t-2 border-dashed border-brand-dark/40 sm:left-[71%] sm:h-11 lg:left-[67.5%]" />
          <Sign className="hero-rise absolute bottom-9 right-5 w-32 sm:bottom-11 sm:w-52 lg:w-[21rem]" />
          <div className="hero-drive absolute bottom-[1.6rem] left-5 w-36 sm:bottom-7 sm:left-[24%] sm:w-64 lg:left-[30%] lg:w-80" style={delay(250)}>
            <VehicleArt kind="Bajaji" />
          </div>
        </div>
      </section>

      <section aria-labelledby="njia" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="njia" className="font-display text-[2rem] leading-[1.1] text-balance sm:text-[2.6rem]">{t("Njia hizi zinafika")}</h2>
          <ul data-rows className="mt-8 grid grid-cols-1 border-t border-line lg:grid-cols-2 lg:gap-x-16">
            {ROADS.map((r) => (
              <li key={r.href} className="border-b border-line">
                <Link href={r.href} className="group flex h-full items-center justify-between gap-6 py-5">
                  <span>
                    <span className="block font-display text-2xl transition-colors group-hover:text-brand-dark">{t(r.label)}</span>
                    <span className="mt-1.5 block max-w-md leading-relaxed text-muted">{t(r.body, { days: TRIAL_DAYS })}</span>
                  </span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-brand-dark group-hover:bg-brand-dark group-hover:text-white">
                    <Icon.Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 text-[17px]">
            {t("Bado hukipati unachotafuta?")}
            <a href={WHATSAPP_URL} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-dark hover:underline">
              <Icon.Chat /> {t("Uliza kwa WhatsApp")}
            </a>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
