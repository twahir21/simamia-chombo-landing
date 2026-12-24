import type { ReactNode } from "react";
import { getT } from "../_i18n/server";
import { PageHero } from "./page-hero";
import { PageShell } from "./page-shell";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL, WHATSAPP_URL } from "./ui";

export { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL, WHATSAPP_URL };

export const PRIVACY_PATH = "/faragha";
export const DELETION_PATH = "/futa-akaunti";
export const TERMS_PATH = "/masharti";
export const REFUND_PATH = "/kurudishiwa-pesa";
export const PRICING_PATH = "/bei";

/** Shared shell for the legal pages: the same opening as other inner pages, then the text. */
export function LegalPage({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  updated: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <PageShell>
      <PageHero
        title={title}
        lead={
          <>
            {intro}
            <p className="mt-6 text-sm">{updated}</p>
          </>
        }
      />
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <article className="max-w-3xl space-y-10 text-[16px] leading-relaxed">{children}</article>
      </div>
    </PageShell>
  );
}

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="font-display text-xl sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 [&_a]:font-semibold [&_a]:text-brand-dark [&_a:hover]:underline [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
        {children}
      </div>
    </section>
  );
}

export async function ContactCard() {
  const t = await getT();
  return (
    <ul className="!ml-0 space-y-1.5 rounded-2xl border border-line bg-canvas-2 p-5 [&_li]:!ml-0 [&_li]:!list-none">
      <li>
        {t("Barua pepe")}: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </li>
      <li>
        {t("Simu")}: <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a>
      </li>
      <li>
        WhatsApp: <a href={WHATSAPP_URL}>{CONTACT_PHONE}</a>
      </li>
    </ul>
  );
}
