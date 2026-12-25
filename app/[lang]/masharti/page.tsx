import Link from "../../_i18n/link";
import { LangLink } from "../../_components/lang-switch";
import { getLang, pageMeta } from "../../_i18n/server";
import { ContactCard, DELETION_PATH, LegalPage, PRICING_PATH, PRIVACY_PATH, REFUND_PATH, Section, TERMS_PATH } from "../../_components/legal";
import { FROM_PRICE, REFUND_DAYS, TRIAL_DAYS, tsh } from "../../_components/pricing-data";

export const generateMetadata = () => pageMeta("/masharti", "Masharti ya Huduma", "Masharti ya kutumia Simamia Chombo: akaunti, wafanyakazi, majaribio na malipo, mikataba na wateja, data zako na kusitisha akaunti.");

/** Liability cap: what the business paid Simamia in this many months before the claim. */
const LIABILITY_MONTHS = 3;

export default async function TermsPage() {
  return (await getLang()) === "en" ? <English /> : <Swahili />;
}

function Swahili() {
  return (
    <LegalPage
      path={TERMS_PATH}
      title="Masharti ya Huduma"
      updated="Ilisasishwa: 25 Desemba 2026"
      intro={
        <>
          <p>
            Masharti haya yanahusu app ya <strong>Simamia Chombo</strong> na tovuti yake. Kwa kufungua akaunti au kutumia
            Simamia Chombo, unakubali masharti haya, <Link href={PRIVACY_PATH} className="font-semibold text-brand-dark hover:underline">Sera ya Faragha</Link> na{" "}
            <Link href={REFUND_PATH} className="font-semibold text-brand-dark hover:underline">Sera ya Kurudishiwa Pesa</Link>.
          </p>
          <p id="english" className="mt-3 scroll-mt-24">
            <LangLink lang="en">Read the English summary</LangLink>
          </p>
        </>
      }
    >
      <Section title="1. Nani anaweza kutumia">
        <ul>
          <li>Uwe na umri wa miaka 18 au zaidi, na utumie Simamia Chombo kwa biashara halali.</li>
          <li>Ukifungua akaunti kwa niaba ya biashara, unathibitisha una ruhusa ya kufanya hivyo.</li>
          <li>Wafanyakazi wanatumia Simamia Chombo ndani ya biashara ya boss aliyewaalika.</li>
        </ul>
      </Section>

      <Section title="2. Akaunti na usalama">
        <ul>
          <li>Toa taarifa sahihi, na utujulishe zikibadilika.</li>
          <li>Usimpe mtu mwingine code ya kuingia wala nenosiri lako. Sisi hatutakuomba kamwe.</li>
          <li>Unawajibika kwa kinachofanyika kwenye akaunti yako. Ukishuku mtu ameingia bila ruhusa, tujulishe mara moja.</li>
        </ul>
      </Section>

      <Section title="3. Boss na wafanyakazi">
        <ul>
          <li>Boss anamwalika mfanyakazi kwa code inayotumika mara moja, na anawajibika kwa wafanyakazi aliowaalika.</li>
          <li>
            Mfanyakazi anaweza kurekodi malipo na kuunda mikataba. Kubadilisha au kufuta malipo na mikataba, na kuchukua chombo,
            ni kwa boss pekee.
          </li>
        </ul>
      </Section>

      <Section title="4. Majaribio na malipo">
        <ul>
          <li>Kila biashara mpya inapata siku {TRIAL_DAYS} za majaribio bure.</li>
          <li>
            Baada ya hapo unalipia kifurushi kabla ya kutumia. Bei ni kuanzia {tsh(FROM_PRICE)} kwa mwezi, kulingana na idadi ya
            vyombo vilivyo kwa wateja siku unapolipia. Bei zote ziko kwenye{" "}
            <Link href={PRICING_PATH}>ukurasa wa bei</Link>.
          </li>
          <li>Kifurushi hakijiongezi chenyewe. Kinaanza timu yetu ikithibitisha malipo yako.</li>
          <li>Tukibadilisha bei, bei mpya inahusu malipo yajayo tu.</li>
          <li>Muda ukiisha bila kulipia, matumizi yanaweza kusimamishwa mpaka ulipie. Hatufuti taarifa zako kwa sababu hiyo.</li>
          <li>
            Malipo ya kwanza yanarudishwa ukiomba ndani ya siku {REFUND_DAYS}, na makosa yetu yanarudishwa daima. Soma{" "}
            <Link href={REFUND_PATH}>Sera ya Kurudishiwa Pesa</Link>.
          </li>
          <li>Token za AI bado haziuzwi. Zitakapoanza, tutasasisha masharti haya kwanza.</li>
        </ul>
      </Section>

      <Section title="5. Mikataba kati ya boss na mteja">
        <ul>
          <li>
            Simamia Chombo ni chombo cha kutunza kumbukumbu. Mkataba ni <strong>makubaliano kati ya boss na mteja wake</strong>.
            Simamia si sehemu ya mkataba huo.
          </li>
          <li>Hatupokei, hatushikilii wala hatutumi pesa za mteja. Mteja analipa moja kwa moja kwa boss.</li>
          <li>
            Hali kama &quot;Hatari&quot; ni taarifa ya kukusaidia, si amri ya kuchukua chombo. Uamuzi ni wa boss, na ni lazima
            ufuate mkataba na sheria za Tanzania.
          </li>
          <li>Mfumo unahesabu kwa taarifa mnazoingiza. Kagua kiasi na tarehe kabla ya kufanya uamuzi.</li>
        </ul>
      </Section>

      <Section title="6. Taarifa zako na za wateja wako">
        <ul>
          <li>
            Taarifa za biashara ni zako. Tunazihifadhi na kuzichakata ili kukupa huduma tu, kama ilivyoelezwa kwenye{" "}
            <Link href={PRIVACY_PATH}>Sera ya Faragha</Link>.
          </li>
          <li>Hakikisha una haki ya kuingiza taarifa za wateja na wadhamini, na uwajulishe kwamba zimehifadhiwa.</li>
          <li>Ukumbusho wa SMS unatumwa kutoka kwenye simu yako. Tumia lugha ya heshima, na usitumie kutisha au kusumbua.</li>
        </ul>
      </Section>

      <Section title="7. Matumizi yasiyoruhusiwa">
        <ul>
          <li>Udanganyifu, kwa mfano kurekodi malipo ya uongo au vyombo vya wizi.</li>
          <li>Kujaribu kuingia kwenye akaunti au taarifa ambazo si zako.</li>
          <li>Kushambulia mfumo au kuunakili ili kuunda huduma shindani.</li>
        </ul>
        <p>Tunaweza kusimamisha au kufunga akaunti inayofanya haya. Pale inapowezekana, tutakujulisha kwanza.</p>
      </Section>

      <Section title="8. Upatikanaji wa huduma">
        <p>
          Simamia Chombo inahitaji intaneti. Tunajitahidi ifanye kazi muda wote, lakini kunaweza kuwa na matengenezo au hitilafu
          za muda. Tunaweza kuongeza, kubadilisha au kuondoa vipengele.
        </p>
      </Section>

      <Section title="9. Ukomo wa dhima">
        <ul>
          <li>Huduma inatolewa kama ilivyo. Hatuwezi kuahidi kwamba haitakuwa na kosa lolote.</li>
          <li>
            Kwa kiwango kinachoruhusiwa na sheria, hatuwajibiki kwa mteja asiyelipa, chombo kilichopotea au kuharibika,
            migogoro kati ya boss na mteja, au faida iliyopotea.
          </li>
          <li>Jumla ya dhima yetu haizidi kiasi ambacho biashara yako ilitulipa katika miezi {LIABILITY_MONTHS} kabla ya tukio.</li>
          <li>Hakuna kitu hapa kinachoondoa haki ambazo sheria ya Tanzania hairuhusu kuondolewa.</li>
        </ul>
      </Section>

      <Section title="10. Kusitisha au kufuta akaunti">
        <p>
          Unaweza kuacha wakati wowote. Kufuta akaunti na taarifa zake, fuata ukurasa wa{" "}
          <Link href={DELETION_PATH}>Futa akaunti</Link>.
        </p>
      </Section>

      <Section title="11. Mabadiliko ya masharti">
        <p>
          Tukibadilisha masharti haya tutasasisha tarehe iliyo juu. Ukiendelea kutumia Simamia Chombo baada ya hapo, unakubali
          masharti mapya.
        </p>
      </Section>

      <Section title="12. Sheria na migogoro">
        <p>
          Masharti haya yanaongozwa na sheria za Tanzania. Ukiwa na tatizo, wasiliana nasi kwanza. Lisipotatuliwa ndani ya siku
          30, linaweza kupelekwa kwenye mahakama yenye mamlaka nchini Tanzania.
        </p>
      </Section>

      <Section title="13. Wasiliana nasi">
        <ContactCard />
      </Section>
    </LegalPage>
  );
}

function English() {
  return (
    <LegalPage
      path={TERMS_PATH}
      title="Terms of Service"
      updated="Last updated: 25 December 2026"
      intro={
        <>
          <p>
            These terms cover the <strong>Simamia Chombo</strong> app and its website. By creating an account or using Simamia
            Chombo, you accept these terms, the <Link href={PRIVACY_PATH} className="font-semibold text-brand-dark hover:underline">Privacy Policy</Link> and the{" "}
            <Link href={REFUND_PATH} className="font-semibold text-brand-dark hover:underline">Refund Policy</Link>.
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
            <strong>Who:</strong> you must be 18 or older and use Simamia Chombo for lawful business. Staff use it inside the
            business of the boss who invited them.
          </li>
          <li>
            <strong>Account:</strong> give correct details and keep your sign-in codes and password secret. We never ask for them. You are
            responsible for activity on your account and for the staff you invite.
          </li>
          <li>
            <strong>Trial and payment:</strong> {TRIAL_DAYS} free days, then prepaid months from {tsh(FROM_PRICE)}, priced by
            how many vehicles are with customers on the day you pay. They never renew by themselves. A package starts once our team confirms your payment. New prices apply to future
            payments only. If you do not pay, use may be paused until you do; we do not delete your data for that reason.
          </li>
          <li>
            <strong>Refunds:</strong> first payment within {REFUND_DAYS} days, and our mistakes always. See the{" "}
            <Link href={REFUND_PATH}>refund policy</Link>. AI tokens are not on sale yet.
          </li>
          <li>
            <strong>Contracts</strong> are between the boss and the customer. Simamia is not a party and never receives, holds or
            sends customer money. Statuses such as &quot;Hatari&quot; are information only. Repossession is the boss&apos;s
            decision and must follow the contract and Tanzanian law.
          </li>
          <li>
            <strong>Data</strong> belongs to your business. You must have the right to enter customer and guarantor details.
            Reminders must be respectful.
          </li>
          <li>
            <strong>Not allowed:</strong> fraud, stolen vehicles, accessing others&apos; data, attacking or copying the system. We
            may suspend accounts, with notice where possible.
          </li>
          <li>
            <strong>Availability and liability:</strong> internet is required and the service is provided as is. As far as the law
            allows, we are not liable for unpaid debts, lost or damaged vehicles, disputes with customers or lost profit. Our
            total liability is capped at what your business paid us in the {LIABILITY_MONTHS} months before the event.
          </li>
          <li>
            <strong>Ending and law:</strong> stop any time, or <Link href={DELETION_PATH}>delete your account</Link>. Tanzanian law
            applies. Talk to us first; after 30 days a dispute may go to a competent Tanzanian court.
          </li>
        </ul>
      </Section>

      <Section title="Contact">
        <ContactCard />
      </Section>
    </LegalPage>
  );
}
