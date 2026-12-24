import { getT, pageMeta } from "../../_i18n/server";
import { FinalCta } from "../../_components/closing";
import { PageHero } from "../../_components/page-hero";
import { PageShell } from "../../_components/page-shell";
import { Roles } from "../../_components/roles";
import { InviteCode } from "./invite-code";
import { RoleSwitch } from "./role-switch";

export const generateMetadata = () => pageMeta("/wafanyakazi", "Ruhusa za boss na wafanyakazi", "Alika wafanyakazi kwa code ya mara moja. Wanarekodi malipo na kutuma ukumbusho, lakini vitendo nyeti vinabaki kwa boss.");

export default async function StaffPage() {
  const t = await getT();
  return (
    <PageShell>
      <PageHero
        title={t("Wape kazi, si funguo zote")}
        lead={t("Badilisha kati ya Boss na Mfanyakazi uone app hiyo hiyo kwa macho mawili. Fungua mkataba wowote utafute kitufe cha Chukua chombo.")}
        visual={<RoleSwitch />}
      />
      <section aria-labelledby="code" className="overflow-clip bg-brand-dark py-20 text-white sm:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="code" data-split className="max-w-3xl font-display text-[2rem] leading-[1.1] text-balance sm:text-5xl">{t("Code moja, mtu mmoja, mara moja")}</h2>
          <div className="mt-12"><InviteCode /></div>
          <p className="mt-10 max-w-xl text-[17px] leading-relaxed text-white/90 sm:text-lg">
            {t("Unatengeneza code na kumtumia mfanyakazi. Akijisajili nayo, anaunganishwa na biashara yako, na code hiyo haifanyi kazi tena.")}
          </p>
        </div>
      </section>
      <Roles />
      <FinalCta />
    </PageShell>
  );
}
