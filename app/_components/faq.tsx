import { getT } from "../_i18n/server";
import type { Msg } from "../_i18n/translate";
import { FROM_PRICE, REFUND_DAYS, TRIAL_DAYS, tsh } from "./pricing-data";
import { Icon, SectionHeading, WHATSAPP_URL } from "./ui";

// Answers describe what the product does today. Update them when a feature ships
// (Android app, automatic mobile-money records, offline mode).
const faqs: { q: Msg; a: Msg }[] = [
  {
    q: "Ni bei gani baada ya siku za bure?",
    a: "Siku {days} za kwanza ni bure. Baada ya hapo ni kuanzia {price} kwa mwezi. Bei inategemea vyombo vingapi viko kwa wateja siku unapolipia. Malipo yako ya kwanza yanarudishwa yote ukiomba ndani ya siku {refund}.",
  },
  {
    q: "Naweza kutumia simu au nahitaji kompyuta?",
    a: "Vyote viwili. Fungua Simamia Chombo kwenye kivinjari cha simu au kompyuta yako. App ya Android inakuja hivi karibuni.",
  },
  {
    q: "App iko kwa lugha gani?",
    a: "App iko kwa Kiswahili kwa sasa. Tovuti hii iko kwa Kiswahili na Kiingereza.",
  },
  {
    q: "Je, malipo ya Airtel Money au NMB yanajirekodi yenyewe?",
    a: "Hapana, kwa sasa wewe au mfanyakazi wako mnarekodi kila malipo pamoja na namba ya muamala. Baada ya hapo mfumo unapunguza deni na kusasisha hali ya mteja.",
  },
  {
    q: "Mteja akilipa nusu au akikosa siku, nini kinatokea?",
    a: "Kiasi alicholipa kinapunguza deni, na kilichobaki kinaonekana kama kilichochelewa. Mfumo hauongezi faini.",
  },
  {
    q: "Mfanyakazi wangu anaweza kufuta au kubadilisha malipo?",
    a: "Hapana. Mfanyakazi anaweza kurekodi malipo, lakini boss pekee ndiye anayeweza kuyabadilisha au kuyafuta.",
  },
  {
    q: "Nimekosea kuandika mkataba. Naweza kuurekebisha?",
    a: "Ndiyo, boss anaweza. Fungua mkataba na ubonyeze Hariri mkataba, au Sitisha mkataba kama haukutakiwa kuwepo. Kama tayari una malipo, futa malipo hayo kwanza, rekebisha mkataba, kisha uyarekodi upya.",
  },
  {
    q: "Nitajuaje nani amebadilisha taarifa?",
    a: "Boss anafungua Zaidi, kisha Kumbukumbu ya mabadiliko. Anaona nani alibadilisha au kufuta, lini, na taarifa ilikuwaje kabla.",
  },
  {
    q: "Mfanyakazi akiacha kazi, nifanye nini?",
    a: "Fungua Zaidi, kisha Wafanyakazi, na ubonyeze Ondoa mfanyakazi. Hataona tena taarifa za biashara yako. Malipo na mikataba aliyorekodi inabaki.",
  },
  {
    q: "Mabosi wengine wanaweza kuona wateja wangu?",
    a: "Hapana. Kila biashara imetengwa, na wanaoona taarifa zako ni wewe na wafanyakazi uliowaalika.",
  },
  {
    q: "Naweza kujaribu kabla ya kujisajili?",
    a: "Ndiyo. Ukurasa wa demo una app nzima yenye wateja wa mfano. Hakuna akaunti inayohitajika.",
  },
  {
    q: "SMS za ukumbusho zinatumwaje?",
    a: "App inaandika ujumbe na kufungua programu ya SMS ya simu yako. Wewe unabonyeza kutuma, kwa gharama ya kawaida ya mtandao wako.",
  },
  {
    q: "Inafanya kazi bila intaneti?",
    a: "Kwa sehemu. Kama app iko wazi na intaneti ikikatika, unaendelea kuona madeni, wateja na mikataba kama ilivyokuwa mara ya mwisho, pamoja na saa yake. Kuifungua upya kwenye kivinjari, kurekodi malipo na kubadilisha taarifa kunahitaji intaneti.",
  },
];

export async function Faq() {
  const t = await getT();
  return (
    <section id="maswali" aria-label={t("Maswali")} className="scroll-mt-16 bg-canvas-2 py-20 sm:py-28">
      <div className="mx-auto grid grid-cols-1 max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="max-lg:order-2 lg:sticky lg:top-32 lg:self-start">
          <SectionHeading title={t("Hujapata jibu lako?")} lead={t("Tuandikie, tutakusaidia.")} />
          <a
            href={WHATSAPP_URL}
            className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-dark underline-offset-4 hover:underline"
          >
            <Icon.Chat /> {t("Uliza kwa WhatsApp")}
          </a>
        </div>
        <div data-rows className="divide-y divide-line border-y border-line">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="faq group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold hover:text-brand-dark [&::-webkit-details-marker]:hidden">
                {t(f.q)}
                <svg
                  viewBox="0 0 24 24"
                  className="size-5 shrink-0 text-brand-dark transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <p className="max-w-prose pb-5 leading-relaxed text-muted">{t(f.a, { days: TRIAL_DAYS, price: tsh(FROM_PRICE), refund: REFUND_DAYS })}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
