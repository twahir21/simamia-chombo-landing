import { getT } from "../_i18n/server";
import Link from "../_i18n/link";
import { Cta } from "./motion-ui";
import { MONTH_PRICE, TRIAL_DAYS, tsh } from "./pricing-data";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL, FEATURE_LINKS, Icon, LOGIN_URL, MORE_LINKS, NAV_LINKS, REGISTER_URL, WHATSAPP_URL } from "./ui";
import { LogoLink } from "./logo-link";

export async function FinalCta() {
  const t = await getT();
  return (
    <section aria-labelledby="anza" className="bg-canvas-2 px-3 py-6 sm:px-5 sm:py-10">
      <div data-reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-night px-6 py-16 text-center text-white sm:px-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-40 left-1/2 h-[30rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(15_157_138/0.45),transparent)]" />
          <div className="bg-grid absolute inset-0 opacity-40 invert" />
        </div>
        <div className="relative">
          <h2 id="anza" className="mx-auto max-w-3xl font-display text-[2.1rem] leading-[1.06] text-balance sm:text-5xl">
            {t("Weka daftari pembeni. Simamia vyombo vyako leo.")}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-white/70">
            {t("Tumia siku {days} bure, kisha {price} kwa mwezi ukitaka kuendelea.", { days: TRIAL_DAYS, price: tsh(MONTH_PRICE) })}
          </p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Cta href={REGISTER_URL} variant="light">
              {t("Jaribu Bure Siku {days}", { days: TRIAL_DAYS })} <Icon.Arrow />
            </Cta>
            <Cta href={WHATSAPP_URL} variant="ghost-light">
              <Icon.Chat /> {t("Uliza kwa WhatsApp")}
            </Cta>
          </div>
          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-white/65">
            <span className="flex items-center gap-1.5"><Icon.Globe className="size-4" /> {t("Kivinjari cha simu au kompyuta")}</span>
            <span className="flex items-center gap-1.5"><Icon.Android className="size-4" /> {t("Android: inakuja hivi karibuni")}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export async function Footer() {
  const t = await getT();
  return (
    <footer className="bg-canvas-2">
      <div className="mx-auto grid grid-cols-1 max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <LogoLink />
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
            {t("App ya kusimamia pikipiki, bajaji na guta zinazotolewa kwa mikataba ya malipo ya awamu.")}
          </p>
        </div>
        <nav aria-label={t("Huduma")}>
          <p className="text-sm font-semibold">{t("Huduma")}</p>
          <ul className="mt-3 space-y-2 text-[15px] text-muted">
            {FEATURE_LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-brand-dark">{t(l.label)}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t("Kurasa")}>
          <p className="text-sm font-semibold">{t("Kurasa")}</p>
          <ul className="mt-3 space-y-2 text-[15px] text-muted">
            {[...NAV_LINKS, ...MORE_LINKS].map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-brand-dark">{t(l.label)}</Link></li>
            ))}
            <li><Link href="/msaada" className="hover:text-brand-dark">{t("Kituo cha msaada")}</Link></li>
            <li><Link href="/mawasiliano" className="hover:text-brand-dark">{t("Wasiliana nasi")}</Link></li>
          </ul>
        </nav>
        <nav aria-label={t("Akaunti")}>
          <p className="text-sm font-semibold">{t("Akaunti")}</p>
          <ul className="mt-3 space-y-2 text-[15px] text-muted">
            <li><a href={REGISTER_URL} className="hover:text-brand-dark">{t("Fungua akaunti")}</a></li>
            <li><a href={LOGIN_URL} className="hover:text-brand-dark">{t("Ingia")}</a></li>
            <li><Link href="/futa-akaunti" className="hover:text-brand-dark">{t("Futa akaunti")}</Link></li>
          </ul>
        </nav>
        <nav aria-label={t("Bei na sera")}>
          <p className="text-sm font-semibold">{t("Bei na sera")}</p>
          <ul className="mt-3 space-y-2 text-[15px] text-muted">
            <li><Link href="/bei" className="hover:text-brand-dark">{t("Bei")}</Link></li>
            <li><Link href="/masharti" className="hover:text-brand-dark">{t("Masharti ya Huduma")}</Link></li>
            <li><Link href="/faragha" className="hover:text-brand-dark">{t("Sera ya Faragha")}</Link></li>
            <li><Link href="/kurudishiwa-pesa" className="hover:text-brand-dark">{t("Sera ya Kurudishiwa Pesa")}</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-6 text-sm text-muted">
          <p>{t("© 2026 Simamia. Haki zote zimehifadhiwa.")}</p>
          <p>
            {t("Imetengenezwa na")}{" "}
            <a href="https://tech.simamia.co.tz" className="font-medium underline underline-offset-2 hover:text-brand-dark">
              Simamia Tech Solution
            </a>
          </p>
          <p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-brand-dark">{CONTACT_EMAIL}</a>
            {" · "}
            <a href={`tel:${CONTACT_PHONE_TEL}`} className="hover:text-brand-dark">{CONTACT_PHONE}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
