"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useT } from "../../_i18n/client";
import { DemoPhone } from "../../_components/demo/phone";
import type { DemoStart, Role } from "../../_components/demo/state";

const START: Record<Role, DemoStart> = {
  boss: { role: "boss", tab: "more" },
  staff: { role: "staff", tab: "more" },
};

/** The same phone, signed in as the boss or as a worker. */
export function RoleSwitch() {
  const t = useT();
  const [role, setRole] = useState<Role>("boss");
  return (
    <div className="flex flex-col items-center gap-5">
      <div role="group" aria-label={t("Ona app kama")} className="flex rounded-full bg-white p-1 shadow-(--shadow-card)">
        {(["boss", "staff"] as Role[]).map((r) => (
          <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)} className={`relative min-h-11 rounded-full px-6 font-semibold transition-colors ${role === r ? "text-white" : "text-ink/75"}`}>
            {role === r && <motion.span layoutId="ruhusa" transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0 rounded-full bg-brand-dark" />}
            <span className="relative">{t(r === "boss" ? "Boss" : "Mfanyakazi")}</span>
          </button>
        ))}
      </div>
      <motion.div key={role} initial={{ rotateY: role === "staff" ? 40 : -40, opacity: 0.3 }} animate={{ rotateY: 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
        <DemoPhone start={START[role]} />
      </motion.div>
    </div>
  );
}
