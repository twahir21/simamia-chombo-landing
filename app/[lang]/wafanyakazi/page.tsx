import type { Metadata } from "next";
import { FinalCta } from "../_components/closing";
import { PageHero } from "../_components/page-hero";
import { PageShell } from "../_components/page-shell";
import { Roles } from "../_components/roles";
import { InviteCode } from "./invite-code";
import { RoleSwitch } from "./role-switch";

export const metadata: Metadata = {
  title: "Ruhusa za boss na wafanyakazi",
  description: "Alika wafanyakazi kwa code ya mara moja. Wanarekodi malipo na kutuma ukumbusho, lakini vitendo nyeti vinabaki kwa boss.",
  alternates: { canonical: "/wafanyakazi" },
};

export default function StaffPage() {
  return (
    <PageShell>
      <PageHero
        title="Wape kazi, si funguo zote"
        lead="Badilisha kati ya Boss na Mfanyakazi uone app hiyo hiyo kwa macho mawili. Fungua mkataba wowote utafute kitufe cha Chukua chombo."
        visual={<RoleSwitch />}
      />
      <section aria-labelledby="code" className="overflow-clip bg-brand-dark py-20 text-white sm:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="code" data-split className="max-w-3xl font-display text-[2rem] leading-[1.1] text-balance sm:text-5xl">Code moja, mtu mmoja, mara moja</h2>
          <div className="mt-12"><InviteCode /></div>
          <p className="mt-10 max-w-xl text-[17px] leading-relaxed text-white/90 sm:text-lg">
            Unatengeneza code na kumtumia mfanyakazi. Akijisajili nayo, anaunganishwa na biashara yako, na code hiyo haifanyi kazi tena.
          </p>
        </div>
      </section>
      <Roles />
      <FinalCta />
    </PageShell>
  );
}
