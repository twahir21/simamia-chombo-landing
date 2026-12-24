import type { Metadata } from "next";
import { CONTACT_EMAIL, ContactCard, LegalPage, PRIVACY_PATH, Section, WHATSAPP_URL } from "../_components/legal";

export const metadata: Metadata = {
  title: "Futa akaunti | Delete account",
  description:
    "Omba kufuta akaunti yako ya Simamia Chombo na taarifa zake. Request deletion of your Simamia Chombo account and data.",
  alternates: { canonical: "/futa-akaunti" },
};

const SUBJECT = "Ombi la kufuta akaunti - Simamia Chombo";
const BODY = [
  "Naomba kufuta akaunti yangu ya Simamia Chombo.",
  "",
  "Jina kamili:",
  "Barua pepe ya akaunti:",
  "Namba ya simu ya akaunti:",
  "Jina la biashara:",
  "Nafasi (boss / mfanyakazi):",
  "Futa: akaunti yote / taarifa fulani tu (eleza):",
].join("\n");

const MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`;
const WHATSAPP = `${WHATSAPP_URL}?text=${encodeURIComponent(`${SUBJECT}\n\n${BODY}`)}`;

export default function DeleteAccountPage() {
  return (
    <LegalPage
      title="Futa akaunti ya Simamia Chombo"
      updated="Ilisasishwa / Last updated: 23 Novemba 2026"
      intro={
        <>
          <p>
            Ukurasa huu unaeleza jinsi ya kuomba kufuta akaunti yako ya <strong>Simamia Chombo</strong> na taarifa
            zinazohusiana nayo. Huhitaji kuwa na app kwenye simu ili kuomba.
          </p>
          <p className="mt-3">
            <a href="#english" className="font-semibold text-brand-dark hover:underline">
              English version below
            </a>
          </p>
        </>
      }
    >
      <Section title="Hatua za kuomba">
        <ol className="ml-5 list-decimal space-y-1.5">
          <li>
            Tuma ombi kwa barua pepe au WhatsApp kutoka kwenye barua pepe au namba ya simu uliyosajili nayo akaunti.
          </li>
          <li>Andika jina lako, barua pepe ya akaunti, namba ya simu, jina la biashara na nafasi yako.</li>
          <li>Tutathibitisha kuwa wewe ndiye mwenye akaunti, kisha tutakujibu ndani ya siku 7.</li>
          <li>Tutafuta taarifa ndani ya siku 30 baada ya kuthibitisha.</li>
        </ol>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={MAILTO}
            className="rounded-full bg-brand-dark px-5 py-2.5 font-semibold !text-white hover:!no-underline hover:bg-brand-deeper"
          >
            Tuma ombi kwa barua pepe
          </a>
          <a
            href={WHATSAPP}
            className="rounded-full border border-brand-dark px-5 py-2.5 font-semibold hover:!no-underline hover:bg-brand-light"
          >
            Tuma ombi kwa WhatsApp
          </a>
        </div>
      </Section>

      <Section title="Kinachofutwa">
        <ul>
          <li>
            <strong>Boss:</strong> akaunti ya boss, biashara, akaunti za wafanyakazi wote, wateja, wadhamini, vyombo,
            mikataba, malipo, njia za kupokea malipo na kumbukumbu za mabadiliko. Kila kitu cha biashara hiyo kinafutwa.
          </li>
          <li>
            <strong>Mfanyakazi:</strong> akaunti yako (jina, barua pepe, simu, nenosiri) inafutwa. Rekodi za biashara
            ulizoingiza (mfano malipo) zinabaki kwa boss kwa sababu ni kumbukumbu za biashara, ila hazitaonyesha tena
            taarifa zako binafsi.
          </li>
          <li>
            <strong>Mteja au mdhamini:</strong> omba boss aliyekusajili akufute, au wasiliana nasi moja kwa moja.
            Tutawasiliana na biashara husika.
          </li>
        </ul>
      </Section>

      <Section title="Kinachobaki na kwa muda gani">
        <p>
          Nakala rudufu zilizosimbwa hujifuta zenyewe ndani ya siku 30 baada ya kufuta. Tunaweza kubaki na taarifa
          chache tu pale sheria inapotulazimu.
        </p>
        <p>
          Unaweza pia kuomba kufuta baadhi ya taarifa tu (mfano mteja mmoja) bila kufuta akaunti yote. Boss anaweza
          kufuta mteja au chombo ambacho hakina mkataba moja kwa moja kwenye app.
        </p>
      </Section>

      <Section title="Mawasiliano">
        <ContactCard />
        <p>
          Soma pia <a href={PRIVACY_PATH}>Sera ya Faragha</a>.
        </p>
      </Section>

      <hr className="border-line" />

      <div id="english" className="scroll-mt-24 space-y-10">
        <h2 className="font-display text-3xl">Delete your account (English)</h2>

        <Section title="How to request deletion">
          <ol className="ml-5 list-decimal space-y-1.5">
            <li>Send a request by email or WhatsApp from the email or phone number registered on the account.</li>
            <li>Include your full name, account email, phone number, business name and role (boss or staff).</li>
            <li>We verify that you own the account and reply within 7 days.</li>
            <li>We delete the data within 30 days of verification.</li>
          </ol>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={MAILTO}
              className="rounded-full bg-brand-dark px-5 py-2.5 font-semibold !text-white hover:!no-underline hover:bg-brand-deeper"
            >
              Request by email
            </a>
            <a
              href={WHATSAPP}
              className="rounded-full border border-brand-dark px-5 py-2.5 font-semibold hover:!no-underline hover:bg-brand-light"
            >
              Request by WhatsApp
            </a>
          </div>
        </Section>

        <Section title="What is deleted">
          <ul>
            <li>
              <strong>Boss:</strong> the boss account, the business, all staff accounts, customers, guarantors, vehicles,
              contracts, payments, payment accounts and audit log. Everything for that business is deleted.
            </li>
            <li>
              <strong>Staff:</strong> your account (name, email, phone, password) is deleted. Business records you entered
              (for example payments) stay with the boss as business records, without your personal details.
            </li>
            <li>
              <strong>Customer or guarantor:</strong> ask the boss who registered you, or contact us directly and we will
              contact the business.
            </li>
          </ul>
        </Section>

        <Section title="What is kept and for how long">
          <p>
            Encrypted backups expire on their own within 30 days after deletion. We may keep limited data only where the
            law requires it.
          </p>
          <p>
            You can also ask us to delete only some data (for example one customer) without deleting the whole account.
            A boss can delete a customer or vehicle that has no contract directly in the app.
          </p>
        </Section>

        <Section title="Contact">
          <ContactCard />
          <p>
            See also the <a href={PRIVACY_PATH}>Privacy Policy</a>.
          </p>
        </Section>
      </div>
    </LegalPage>
  );
}
