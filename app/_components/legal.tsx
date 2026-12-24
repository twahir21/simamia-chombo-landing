import type { ReactNode } from "react";
import { PageShell } from "./page-shell";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL, WHATSAPP_URL } from "./ui";

export { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL, WHATSAPP_URL };

export const PRIVACY_PATH = "/faragha";
export const DELETION_PATH = "/futa-akaunti";
export const TERMS_PATH = "/masharti";
export const REFUND_PATH = "/kurudishiwa-pesa";
export const PRICING_PATH = "/bei";

/** Shared shell for the legal pages. */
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
        <article className="mx-auto max-w-3xl px-5 pb-16 pt-28 text-[16px] leading-relaxed sm:pt-32">
          <h1 className="font-display text-3xl sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-muted">{updated}</p>
          <div className="mt-6 text-muted">{intro}</div>
          <div className="mt-10 space-y-10">{children}</div>
        </article>
    </PageShell>
  );
}

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-6">
      <h2 className="font-display text-xl sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 [&_a]:font-semibold [&_a]:text-brand-dark [&_a:hover]:underline [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
        {children}
      </div>
    </section>
  );
}

export function ContactCard() {
  return (
    <ul className="!ml-0 space-y-1.5 rounded-2xl border border-line bg-canvas-2 p-5 [&_li]:!ml-0 [&_li]:!list-none">
      <li>
        Barua pepe / Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </li>
      <li>
        Simu / Phone: <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a>
      </li>
      <li>
        WhatsApp: <a href={WHATSAPP_URL}>{CONTACT_PHONE}</a>
      </li>
    </ul>
  );
}
