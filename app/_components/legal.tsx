import type { ReactNode } from "react";
import Link from "../_i18n/link";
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
export const LEGAL_PATH = "/sera-na-sheria";

/** The documents under "Sera na Sheria". Each keeps its own address: Play Console and installed apps open /faragha. */
export const LEGAL_DOCS = [
  { href: TERMS_PATH, label: "Masharti ya Huduma", about: "Sheria za kutumia app: akaunti, malipo na mikataba yako." },
  { href: PRIVACY_PATH, label: "Sera ya Faragha", about: "Taarifa tunazohifadhi, tunavyozitumia na jinsi ya kuzifuta." },
  { href: REFUND_PATH, label: "Sera ya Kurudishiwa Pesa", about: "Malipo ya kwanza yanarudishwa ukiomba ndani ya siku {days}." },
] as const;

/** Moves between the documents without going back to the list. */
async function LegalNav({ current }: { current: string }) {
  const t = await getT();
  return (
    <nav aria-label={t("Sera na Sheria")} className="mb-10">
      <Link href={LEGAL_PATH} className="font-semibold text-brand-dark hover:underline">{t("Sera na Sheria")}</Link>
      <ul className="mt-3 flex flex-wrap gap-2">
        {LEGAL_DOCS.map((d) => (
          <li key={d.href}>
            <Link
              href={d.href}
              aria-current={d.href === current ? "page" : undefined}
              className="flex min-h-11 items-center rounded-full border border-line px-4 text-[15px] font-medium hover:border-brand-dark aria-[current=page]:border-brand-dark aria-[current=page]:bg-brand-light aria-[current=page]:text-brand-dark"
            >
              {t(d.label)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Shared shell for the legal pages: the same opening as other inner pages, then the text. */
export function LegalPage({
  path,
  title,
  updated,
  intro,
  children,
}: {
  /** Set on the documents in LEGAL_DOCS to show the links between them. */
  path?: string;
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
        {path && <LegalNav current={path} />}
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
