import Link from "../../_i18n/link";
import { getT, pageMeta } from "../../_i18n/server";
import { LEGAL_DOCS, LEGAL_PATH } from "../../_components/legal";
import { PageHero } from "../../_components/page-hero";
import { PageShell } from "../../_components/page-shell";
import { REFUND_DAYS } from "../../_components/pricing-data";
import { Icon } from "../../_components/ui";

export const generateMetadata = () => pageMeta(LEGAL_PATH, "Sera na Sheria", "Masharti ya Huduma, Sera ya Faragha na Sera ya Kurudishiwa Pesa za Simamia Chombo, mahali pamoja.");

export default async function LegalIndexPage() {
  const t = await getT();
  return (
    <PageShell>
      <PageHero title={t("Sera na Sheria")} lead={t("Haki zako, taarifa zako na pesa yako. Chagua unachotaka kusoma.")} />
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <ul className="max-w-3xl divide-y divide-line border-y border-line">
          {LEGAL_DOCS.map((d) => (
            <li key={d.href}>
              <Link href={d.href} className="group flex items-center justify-between gap-5 py-6">
                <span>
                  <span className="block font-display text-xl group-hover:text-brand-dark sm:text-2xl">{t(d.label)}</span>
                  <span className="mt-1.5 block text-[16px] leading-relaxed text-muted">{t(d.about, { days: REFUND_DAYS })}</span>
                </span>
                <Icon.Arrow className="size-5 shrink-0 text-brand-dark" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}
