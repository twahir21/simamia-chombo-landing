import Link from "../../_i18n/link";
import { LangLink } from "../../_components/lang-switch";
import { getLang, pageMeta } from "../../_i18n/server";
import { CONTACT_PHONE, ContactCard, LegalPage, PRICING_PATH, PRIVACY_PATH, REFUND_PATH, Section, TERMS_PATH, WHATSAPP_URL } from "../../_components/legal";
import { FROM_PRICE, REFUND_DAYS, REFUND_PAYOUT_DAYS, REFUND_REPLY_DAYS, TRIAL_DAYS, tsh } from "../../_components/pricing-data";

export const generateMetadata = () => pageMeta("/kurudishiwa-pesa", "Sera ya Kurudishiwa Pesa", "Malipo ya kwanza yanarudishwa ndani ya siku {days}, na makosa yetu yanarudishwa daima. Jinsi ya kuomba kurudishiwa pesa ya Simamia Chombo.", { days: REFUND_DAYS });

export default async function RefundPage() {
  return (await getLang()) === "en" ? <English /> : <Swahili />;
}

function Swahili() {
  return (
    <LegalPage
      path={REFUND_PATH}
      title="Sera ya Kurudishiwa Pesa"
      updated="Ilisasishwa: 25 Desemba 2026"
      intro={
        <>
          <p>
            Sera hii inahusu malipo ya vifurushi vya <strong>Simamia Chombo</strong> ambayo boss analipa kwa Simamia.
            Haihusu malipo ya mkataba kati ya boss na mteja wake: hayo hayapiti kwetu.
          </p>
          <p id="english" className="mt-3 scroll-mt-24">
            <LangLink lang="en">Read the English summary</LangLink>
          </p>
        </>
      }
    >
      <Section title="1. Jinsi malipo yanavyofanya kazi">
        <ul>
          <li>Kila biashara mpya inaanza na siku {TRIAL_DAYS} bure, bila kulipa chochote.</li>
          <li>
            Baada ya hapo unalipia kabla ya kutumia. Bei ni kuanzia {tsh(FROM_PRICE)} kwa mwezi, kulingana na idadi ya vyombo
            vilivyo kwa wateja. Bei zote ziko kwenye{" "}
            <Link href={PRICING_PATH}>ukurasa wa bei</Link>.
          </li>
          <li>Kifurushi hakijiongezi chenyewe. Hakuna makato bila wewe kulipa.</li>
        </ul>
      </Section>

      <Section title={`2. Malipo ya kwanza: siku ${REFUND_DAYS} za kuridhika`}>
        <p>
          Kama ni mara ya kwanza biashara yako kulipia Simamia Chombo na hukuridhika, omba ndani ya siku {REFUND_DAYS} tangu
          ulipolipa. Tunakurudishia <strong>pesa yote</strong>, hata kama ulitumia app katika siku hizo.
        </p>
        <p>Pesa ikirudishwa, kifurushi kinasimamishwa. Tutauliza sababu ili tuboreshe huduma, lakini si sharti.</p>
      </Section>

      <Section title="3. Malipo yanayofuata">
        <p>
          Malipo ya kuongeza muda, na malipo ya kwanza baada ya siku {REFUND_DAYS} kupita, <strong>hayarudishwi</strong>,
          pamoja na siku ambazo hujatumia. Unaweza kuacha wakati wowote na kuendelea kutumia mpaka mwisho wa muda uliolipia.
        </p>
      </Section>

      <Section title="4. Makosa yetu: unarudishiwa daima">
        <p>Bila kujali tarehe, tunakurudishia pesa, au tunakuongezea muda ukipenda, kama:</p>
        <ul>
          <li>umelipa mara mbili kwa kifurushi kimoja;</li>
          <li>umetozwa zaidi ya bei ya kifurushi ulichochagua;</li>
          <li>ulilipa lakini kifurushi hakikuwashwa;</li>
          <li>hitilafu kubwa ya Simamia ilizuia app kufanya kazi kwa muda mrefu (tunarudisha sehemu ya muda uliopotea).</li>
        </ul>
      </Section>

      <Section title="5. Token za AI (zitakapoanza)">
        <p>
          Token za AI bado haziuzwi kwenye Simamia Chombo. Zitakapoanza, token za ziada ambazo <strong>hazijatumika</strong>{" "}
          ndizo zitakazorudishwa. Zilizotumika hazitarudishwa.
        </p>
      </Section>

      <Section title="6. Jinsi ya kuomba">
        <ol className="ml-5 list-decimal space-y-1.5 [&_li]:!ml-0 [&_li]:!list-decimal">
          <li>
            Tuandikie <a href={WHATSAPP_URL}>WhatsApp</a> au tupigie {CONTACT_PHONE}, kutoka namba ya boss iliyosajiliwa.
          </li>
          <li>Tuma jina la biashara, kifurushi, namba ya muamala na namba uliyolipia.</li>
          <li>
            Tunakujibu ndani ya siku {REFUND_REPLY_DAYS} za kazi. Ombi likikubaliwa, pesa inatumwa ndani ya siku{" "}
            {REFUND_PAYOUT_DAYS} za kazi.
          </li>
        </ol>
        <p>
          Kwa usalama wako, pesa inarudi kwenye <strong>namba ile ile uliyolipia</strong> tu. Ada ya kutuma tunalipa sisi.
        </p>
      </Section>

      <Section title="7. Mabadiliko ya sera">
        <p>
          Tukibadilisha sera hii tutasasisha tarehe iliyo juu. Malipo uliyokwisha kufanya yanafuata sera iliyokuwepo siku
          ulipolipa.
        </p>
      </Section>

      <Section title="8. Wasiliana nasi">
        <ContactCard />
        <p>
          Soma pia <Link href={TERMS_PATH}>Masharti ya Huduma</Link> na <Link href={PRIVACY_PATH}>Sera ya Faragha</Link>.
        </p>
      </Section>
    </LegalPage>
  );
}

function English() {
  return (
    <LegalPage
      path={REFUND_PATH}
      title="Refund Policy"
      updated="Last updated: 25 December 2026"
      intro={
        <>
          <p>
            This policy covers <strong>Simamia Chombo</strong> packages that a boss pays to Simamia.
          </p>
          <p className="mt-3">
            The <LangLink lang="sw">Swahili version</LangLink> is the main version. This page is a summary in English.
          </p>
        </>
      }
    >
      <Section title="Summary">
        <ul>
          <li>
            This policy covers Simamia Chombo packages paid to Simamia. It does not cover contract payments between a boss and
            their customer, which never pass through us.
          </li>
          <li>Every new business starts with {TRIAL_DAYS} free days. Packages are prepaid and never renew by themselves.</li>
          <li>
            <strong>First payment:</strong> refunded in full if you ask within {REFUND_DAYS} days of paying.
          </li>
          <li>
            <strong>Later payments</strong>, or a first payment after {REFUND_DAYS} days, are not refunded, including unused time.
          </li>
          <li>
            <strong>Our mistakes are always refunded:</strong> double or wrong charges, a package that was not activated, or a
            serious fault that stopped the app for a long time (we refund the time lost).
          </li>
          <li>
            <strong>AI tokens</strong> are not on sale yet. When they launch, only unused extra tokens will be refunded.
          </li>
          <li>
            <strong>How to ask:</strong> WhatsApp or call {CONTACT_PHONE} with the business name, package, transaction number and
            the number you paid from. We reply within {REFUND_REPLY_DAYS} working days. Approved refunds go to the same number
            within {REFUND_PAYOUT_DAYS} working days, and we pay the sending fee.
          </li>
        </ul>
      </Section>

      <Section title="Contact">
        <ContactCard />
      </Section>
    </LegalPage>
  );
}
