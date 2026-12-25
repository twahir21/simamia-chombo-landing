import Link from "../../_i18n/link";
import { LangLink } from "../../_components/lang-switch";
import { getLang, pageMeta } from "../../_i18n/server";
import { ContactCard, DELETION_PATH, LegalPage, PRIVACY_PATH, Section } from "../../_components/legal";

export const generateMetadata = () => pageMeta("/faragha", "Sera ya Faragha", "Jinsi Simamia Chombo inavyokusanya, kutumia, kuhifadhi na kufuta taarifa.");

export default async function PrivacyPage() {
  return (await getLang()) === "en" ? <English /> : <Swahili />;
}

function Swahili() {
  return (
    <LegalPage
      path={PRIVACY_PATH}
      title="Sera ya Faragha"
      updated="Ilisasishwa: 25 Desemba 2026"
      intro={
        <>
          <p>
            Sera hii inaeleza jinsi app ya <strong>Simamia Chombo</strong> (Android, wavuti na API yake) inavyokusanya,
            kutumia, kuhifadhi na kufuta taarifa. Simamia Chombo inatolewa na Simamia, Tanzania. Kwa kutumia app,
            unakubali sera hii.
          </p>
          <p id="english" className="mt-3 scroll-mt-24">
            <LangLink lang="en">Read this page in English</LangLink>
          </p>
        </>
      }
    >
      <Section title="1. Taarifa tunazokusanya">
        <p>Tunakusanya tu taarifa ambazo wewe au biashara yako mnaziingiza kwenye app:</p>
        <ul>
          <li>
            <strong>Akaunti yako (boss au mfanyakazi):</strong> jina kamili, namba ya simu, barua pepe (si lazima), nenosiri kama
            unalitumia (huhifadhiwa kama hash, kamwe si maandishi ya wazi), jina la biashara na nafasi yako (boss au mfanyakazi).
          </li>
          <li>
            <strong>Kuingia kwa code:</strong> namba ya simu au barua pepe tunayotuma code, na namba ya kifaa
            inayotengenezwa na app yenyewe bila mpangilio. Namba hiyo ya kifaa inahakikisha code inafanya kazi kwenye simu
            iliyoiomba tu. Si IMEI wala namba ya matangazo.
          </li>
          <li>
            <strong>Mfanyakazi unayemwalika:</strong> ukiweka namba yake, tunaitumia kumtumia code kwa SMS tu. Hatuihifadhi
            kwenye akaunti yako.
          </li>
          <li>
            <strong>Wateja / madereva:</strong> jina kamili na namba ya simu ya mteja, jina na namba ya simu ya mdhamini,
            mahali anapopatikana mdhamini (si lazima) na maelezo.
          </li>
          <li>
            <strong>Vyombo:</strong> aina (pikipiki, bajaji, guta), aina/modeli, namba ya usajili na namba ya chasisi.
            Ukipenda: bei uliyonunulia (boss pekee anaiona), tarehe za kuisha kwa bima, LATRA na nyaraka nyingine, na
            kumbukumbu za service, matengenezo na ajali pamoja na gharama zake.
          </li>
          <li>
            <strong>Mikataba na malipo:</strong> kiasi, ratiba ya malipo, tarehe, njia ya malipo, namba ya muamala,
            jina la aliyepokea, na nani aliyerekodi.
          </li>
          <li>
            <strong>Njia za kupokea malipo:</strong> mtoa huduma (M-Pesa, Airtel Money, benki n.k.), namba ya akaunti na
            jina la akaunti ya biashara.
          </li>
          <li>
            <strong>Kumbukumbu za mabadiliko (audit log):</strong> nani alifanya nini na lini ndani ya biashara, kwa ajili ya
            usalama na uwajibikaji.
          </li>
          <li>
            <strong>Maoni yako kuhusu app:</strong> ukitoa maoni, tunahifadhi nyota, maandishi yako, toleo la app na aina ya
            simu au kivinjari, pamoja na jina lako na biashara yako.
          </li>
          <li>
            <strong>Malipo ya kifurushi chako:</strong> ukilipia Simamia Chombo, tunapokea jina la biashara, kifurushi, kiasi,
            tarehe, namba ya muamala na namba ya simu uliyolipia.
          </li>
        </ul>
        <p>
          <strong>Hatukusanyi:</strong> mahali ulipo (GPS), anwani zako za simu (contacts), picha, SMS zilizo kwenye simu yako, matangazo wala
          takwimu za kufuatilia (analytics/ads trackers). Hatuchakati malipo ya fedha ndani ya app; tunarekodi tu
          malipo yaliyofanyika nje ya app.
        </p>
        <p>
          Ukiweka picha za vitambulisho kwenye PDF ya mkataba, zinatumika kwenye simu yako tu kutengeneza PDF hiyo.
          Hazitumwi kwetu wala hazihifadhiwi kwenye app.
        </p>
      </Section>

      <Section title="2. Jinsi tunavyotumia taarifa">
        <ul>
          <li>Kukutumia code za kuingia, kukuwezesha kuingia na kulinda akaunti yako.</li>
          <li>Kuonyesha mikataba, malipo, madeni na hali ya kila mteja kwa boss na wafanyakazi wa biashara husika tu.</li>
          <li>Kukuwezesha kumpigia simu mteja au mdhamini moja kwa moja kutoka kwenye app.</li>
          <li>Kuhifadhi nakala rudufu (backup) ili taarifa zisipotee.</li>
          <li>Kuthibitisha malipo ya kifurushi chako na kushughulikia maombi ya kurudishiwa pesa.</li>
          <li>Kujibu maombi yako ya msaada.</li>
          <li>
            Kurekebisha matatizo unayotueleza kwenye maoni, na kuwasiliana nawe kuhusu maoni hayo. Tunaonyesha maoni yako, jina
            lako na jina la biashara kwenye tovuti ukiruhusu tu. Unaweza kuondoa ruhusa wakati wowote kwa kuwasiliana nasi.
          </li>
        </ul>
        <p>Hatuuzi, hatukodishi wala hatutoi taarifa zako kwa ajili ya matangazo.</p>
        <p>
          <strong>AI:</strong> kwa sasa hatutumi taarifa zako kwenye huduma yoyote ya AI. Kabla ya kuanzisha msaidizi wa AI,
          tutasasisha sera hii na kueleza ni taarifa gani zinatumwa na kwa nani.
        </p>
      </Section>

      <Section title="3. Nani anaona taarifa">
        <p>
          Kila biashara imetengwa: boss na wafanyakazi wa biashara moja hawaoni taarifa za biashara nyingine. Ndani ya
          biashara, boss na wafanyakazi aliowaalika wanaona taarifa za biashara hiyo.
        </p>
        <p>Tunashirikisha taarifa na watoa huduma wa miundombinu pekee wanaotusaidia kuendesha app:</p>
        <ul>
          <li>Neon (hifadhidata ya PostgreSQL).</li>
          <li>Vercel (seva ya API na tovuti).</li>
          <li>GitHub (nakala rudufu za kila siku zilizosimbwa kwa AES-256).</li>
          <li>Briq (kutuma SMS: inapokea namba ya simu na ujumbe).</li>
          <li>Resend (kutuma barua pepe: inapokea barua pepe na ujumbe).</li>
          <li>Upstash (hifadhi ya muda ya code zilizofichwa na idadi ya majaribio ya kuingia).</li>
        </ul>
        <p>Taarifa zinaweza kuhifadhiwa kwenye seva nje ya Tanzania. Pia tunaweza kutoa taarifa pale sheria inapotulazimu.</p>
      </Section>

      <Section title="4. Wajibu wa boss kuhusu taarifa za wateja na wadhamini">
        <p>
          Boss ndiye anayeamua taarifa gani za wateja na wadhamini ziingizwe. Boss anawajibika kuwajulisha wateja na
          wadhamini kwamba taarifa zao zinahifadhiwa kwenye Simamia Chombo na kupata ridhaa yao inapohitajika kisheria,
          ikiwemo Sheria ya Ulinzi wa Taarifa Binafsi ya Tanzania, 2022.
        </p>
      </Section>

      <Section title="5. Usalama">
        <ul>
          <li>Mawasiliano yote kati ya app na seva yanatumia HTTPS (yamesimbwa).</li>
          <li>Manenosiri na code za kuingia zinahifadhiwa kama hash. Code inaisha baada ya dakika 5.</li>
          <li>Tokeni ya kuingia inahifadhiwa kwenye hifadhi salama ya simu (secure storage) na inaisha usipotumia app kwa siku 90.</li>
          <li>Nakala rudufu zinasimbwa kabla ya kuhifadhiwa.</li>
        </ul>
      </Section>

      <Section title="6. Muda wa kuhifadhi">
        <p>
          Tunahifadhi taarifa muda wote akaunti ya biashara ipo. Ukiomba kufuta, tunafuta taarifa ndani ya siku 30.
          Nakala rudufu hujifuta zenyewe ndani ya siku 30 baada ya hapo.
        </p>
      </Section>

      <Section id="kufuta" title="7. Kufuta akaunti na taarifa">
        <p>
          Unaweza kuomba kufuta akaunti yako na taarifa zote zinazohusiana nayo wakati wowote. Fuata hatua kwenye ukurasa
          wa <Link href={DELETION_PATH}>Futa akaunti</Link>.
        </p>
      </Section>

      <Section title="8. Haki zako">
        <p>
          Una haki ya kuomba kuona, kusahihisha au kufuta taarifa zako. Kama wewe ni mteja au mdhamini, wasiliana kwanza
          na boss aliyekusajili; au wasiliana nasi moja kwa moja.
        </p>
        <p>Kama hukuridhika na majibu yetu, unaweza kulalamika kwa Tume ya Ulinzi wa Taarifa Binafsi (PDPC).</p>
      </Section>

      <Section title="9. Watoto">
        <p>App hii ni ya biashara na haikusudiwi kwa watu chini ya miaka 18.</p>
      </Section>

      <Section title="10. Mabadiliko ya sera">
        <p>Tukibadilisha sera hii, tutasasisha tarehe iliyo juu ya ukurasa huu.</p>
      </Section>

      <Section title="11. Wasiliana nasi">
        <ContactCard />
      </Section>
    </LegalPage>
  );
}

function English() {
  return (
    <LegalPage
      path={PRIVACY_PATH}
      title="Privacy Policy"
      updated="Last updated: 25 December 2026"
      intro={
        <>
          <p>
            This policy explains how the <strong>Simamia Chombo</strong> app (Android, web and its API) collects, uses, stores
            and deletes data. Simamia Chombo is provided by Simamia, Tanzania. By using the app, you accept this policy.
          </p>
        </>
      }
    >
      <Section title="1. Data we collect">
        <p>We collect only the data that you or your business enter into the app:</p>
        <ul>
          <li>
            <strong>Your account (boss or staff):</strong> full name, phone number, email (optional), password if you use
            one (stored as a hash, never in plain text), business name and your role.
          </li>
          <li>
            <strong>Signing in with a code:</strong> the phone number or email we send the code to, and a random device ID made by
            the app itself. The device ID makes a code work only on the phone that asked for it. It is not an IMEI or an
            advertising ID.
          </li>
          <li>
            <strong>Staff you invite:</strong> if you enter their number, we use it only to send them the code by SMS. We do not
            store it in your account.
          </li>
          <li>
            <strong>Customers / drivers:</strong> customer full name and phone number, guarantor name and phone number,
            guarantor location (optional) and notes.
          </li>
          <li>
            <strong>Vehicles:</strong> type, make/model, plate number and chassis number. If you choose: the purchase
            price (only the boss sees it), expiry dates of insurance, LATRA and other documents, and service, repair and
            accident records with their costs.
          </li>
          <li>
            <strong>Contracts and payments:</strong> amounts, payment schedule, dates, payment method, transaction
            reference, receiver name and who recorded it.
          </li>
          <li>
            <strong>Payment accounts:</strong> provider, account number and account name of the business.
          </li>
          <li>
            <strong>Audit log:</strong> who did what and when inside the business, for security and accountability.
          </li>
          <li>
            <strong>Your feedback about the app:</strong> when you send feedback, we keep the stars, your comment, the app
            version and the type of phone or browser, with your name and business.
          </li>
          <li>
            <strong>Your package payments:</strong> when you pay for Simamia Chombo we receive the business name, package,
            amount, date, transaction number and the phone number you paid from.
          </li>
        </ul>
        <p>
          <strong>We do not collect:</strong> location (GPS), phone contacts, photos, the SMS messages on your phone, advertising IDs or
          analytics/ad trackers. The app does not process money; it only records payments made outside the app.
        </p>
        <p>
          ID photos you add to a contract PDF are used only on your device to make that PDF. They are not sent to us or
          kept in the app.
        </p>
      </Section>

      <Section title="2. How we use data">
        <ul>
          <li>To send you sign-in codes, sign you in and protect your account.</li>
          <li>To show contracts, payments, debts and customer status to the boss and staff of that business only.</li>
          <li>To let you call a customer or guarantor directly from the app.</li>
          <li>To keep backups so data is not lost.</li>
          <li>To confirm your package payments and handle refund requests.</li>
          <li>To answer your support requests.</li>
          <li>
            To fix the problems you describe in feedback and to contact you about them. We show your comment, your name and your
            business name on the website only if you allow it. You can withdraw that permission at any time by contacting us.
          </li>
        </ul>
        <p>We do not sell or rent your data, and we do not use it for advertising.</p>
        <p>
          <strong>AI:</strong> we do not currently send your data to any AI service. Before we launch an AI assistant, we will
          update this policy to say what is sent and to whom.
        </p>
      </Section>

      <Section title="3. Who can see data">
        <p>
          Each business is isolated: one business cannot see another business&apos;s data. Inside a business, the boss and
          the staff they invited can see that business&apos;s data.
        </p>
        <p>We share data only with infrastructure providers that run the app:</p>
        <ul>
          <li>Neon (PostgreSQL database).</li>
          <li>Vercel (API server and website hosting).</li>
          <li>GitHub (daily backups encrypted with AES-256).</li>
          <li>Briq (sends SMS: receives the phone number and the message).</li>
          <li>Resend (sends email: receives the email address and the message).</li>
          <li>Upstash (short-term storage of hashed codes and counts of sign-in attempts).</li>
        </ul>
        <p>Data may be stored on servers outside Tanzania. We may also disclose data where the law requires it.</p>
      </Section>

      <Section title="4. Boss responsibility for customer and guarantor data">
        <p>
          The boss decides which customer and guarantor data is entered. The boss is responsible for telling customers
          and guarantors that their data is stored in Simamia Chombo and for getting their consent where the law requires
          it, including Tanzania&apos;s Personal Data Protection Act, 2022.
        </p>
      </Section>

      <Section title="5. Security">
        <ul>
          <li>All traffic between the app and our servers uses HTTPS (encrypted in transit).</li>
          <li>Passwords and sign-in codes are stored as hashes. A code expires after 5 minutes.</li>
          <li>The sign-in token is kept in the phone&apos;s secure storage and expires if you do not use the app for 90 days.</li>
          <li>Backups are encrypted before storage.</li>
        </ul>
      </Section>

      <Section title="6. Retention">
        <p>
          We keep data while the business account exists. When you request deletion, we delete the data within 30 days.
          Backups expire on their own within a further 30 days.
        </p>
      </Section>

      <Section title="7. Account and data deletion">
        <p>
          You can request deletion of your account and all related data at any time. Follow the steps on the{" "}
          <Link href={DELETION_PATH}>account deletion page</Link>.
        </p>
      </Section>

      <Section title="8. Your rights">
        <p>
          You may request access to, correction of, or deletion of your data. If you are a customer or guarantor, contact
          the boss who registered you first, or contact us directly.
        </p>
        <p>If you are not satisfied with our reply, you may complain to the Personal Data Protection Commission (PDPC).</p>
      </Section>

      <Section title="9. Children">
        <p>This is a business app and is not intended for anyone under 18.</p>
      </Section>

      <Section title="10. Changes">
        <p>If we change this policy, we will update the date at the top of this page.</p>
      </Section>

      <Section title="11. Contact">
        <ContactCard />
      </Section>
    </LegalPage>
  );
}
